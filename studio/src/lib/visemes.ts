// Rhubarb Lip Sync mouth shapes -> avatar morph-target weights.
//
// Pure functions of (cues, time). No React, no three, no clock: the same frame
// always produces the same face, which is what makes the avatar safe to render
// with Remotion's useCurrentFrame() at any concurrency.
//
// Rhubarb shapes (https://github.com/DanielSWolf/rhubarb-lip-sync#mouth-shapes):
//   A  closed lips (P B M)          B  slightly open, teeth (K S T, most consonants)
//   C  open (EH AE)                 D  wide open (AA)
//   E  slightly rounded (AO ER)     F  puckered (UW OW W)
//   G  teeth on lower lip (F V)     H  tongue up (L)
//   X  idle / rest

import type {MouthCue} from '../types';

export type Weights = Record<string, number>;

// Oculus / Ready Player Me viseme blend shapes.
export const OCULUS: Record<string, Weights> = {
  A: {viseme_PP: 1},
  B: {viseme_kk: 0.7, viseme_SS: 0.3},
  C: {viseme_E: 0.7, viseme_I: 0.3},
  D: {viseme_aa: 1},
  E: {viseme_O: 0.8, viseme_RR: 0.2},
  F: {viseme_U: 1},
  G: {viseme_FF: 1},
  H: {viseme_TH: 0.4, viseme_nn: 0.6},
  X: {viseme_sil: 1},
};

// Apple ARKit 52 blend shapes (also exported by most Mixamo / VRM pipelines).
export const ARKIT: Record<string, Weights> = {
  A: {mouthClose: 0.5, mouthPressLeft: 0.4, mouthPressRight: 0.4},
  B: {jawOpen: 0.12, mouthStretchLeft: 0.25, mouthStretchRight: 0.25},
  C: {jawOpen: 0.32, mouthSmileLeft: 0.18, mouthSmileRight: 0.18},
  D: {jawOpen: 0.65, mouthLowerDownLeft: 0.3, mouthLowerDownRight: 0.3},
  E: {jawOpen: 0.28, mouthFunnel: 0.45},
  F: {jawOpen: 0.12, mouthPucker: 0.85},
  G: {mouthRollLower: 0.55, mouthUpperUpLeft: 0.25, mouthUpperUpRight: 0.25},
  H: {jawOpen: 0.22, tongueOut: 0.15},
  X: {},
};

// Abstract mouth parameters for the procedural fallback avatar.
export interface MouthParams {
  open: number; // 0..1 jaw
  wide: number; // 0..1 lip stretch
  round: number; // 0..1 pucker
}

export const PARAMS: Record<string, MouthParams> = {
  A: {open: 0.0, wide: 0.45, round: 0.0},
  B: {open: 0.15, wide: 0.7, round: 0.0},
  C: {open: 0.45, wide: 0.65, round: 0.0},
  D: {open: 0.9, wide: 0.6, round: 0.0},
  E: {open: 0.45, wide: 0.35, round: 0.5},
  F: {open: 0.2, wide: 0.15, round: 1.0},
  G: {open: 0.1, wide: 0.55, round: 0.0},
  H: {open: 0.35, wide: 0.5, round: 0.0},
  X: {open: 0.02, wide: 0.5, round: 0.0},
};

// Crossfade between consecutive shapes. ~2 frames at 30 fps reads as speech
// without the "snapping puppet" look and never smears closures (A, G).
export const BLEND_SECONDS = 0.06;

/** Index of the cue active at time t (binary search), or -1. */
export const cueIndexAt = (cues: MouthCue[], t: number): number => {
  let lo = 0;
  let hi = cues.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const c = cues[mid];
    if (t < c.start) hi = mid - 1;
    else if (t >= c.end) lo = mid + 1;
    else return mid;
  }
  return -1;
};

const mix = (a: Weights, b: Weights, k: number): Weights => {
  const out: Weights = {};
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const v = (a[key] ?? 0) * (1 - k) + (b[key] ?? 0) * k;
    if (v > 1e-4) out[key] = v;
  }
  return out;
};

/** Blend factor of the current cue against the previous one at time t. */
export const blendAt = (cues: MouthCue[], t: number) => {
  const i = cueIndexAt(cues, t);
  if (i < 0) return {cur: 'X', prev: 'X', k: 1};
  const cur = cues[i];
  const prev = i > 0 ? cues[i - 1].value : 'X';
  const k = Math.min(1, Math.max(0, (t - cur.start) / BLEND_SECONDS));
  return {cur: cur.value, prev, k};
};

/** Morph-target weights for a named table (OCULUS or ARKIT) at time t. */
export const weightsAt = (
  cues: MouthCue[],
  t: number,
  table: Record<string, Weights>,
): Weights => {
  const {cur, prev, k} = blendAt(cues, t);
  return mix(table[prev] ?? {}, table[cur] ?? {}, k);
};

/** Abstract mouth params at time t (procedural avatar). */
export const paramsAt = (cues: MouthCue[], t: number): MouthParams => {
  const {cur, prev, k} = blendAt(cues, t);
  const a = PARAMS[prev] ?? PARAMS.X;
  const b = PARAMS[cur] ?? PARAMS.X;
  return {
    open: a.open + (b.open - a.open) * k,
    wide: a.wide + (b.wide - a.wide) * k,
    round: a.round + (b.round - a.round) * k,
  };
};

// Deterministic integer hash -> [0,1). Used for blinks and idle motion.
export const hash01 = (n: number): number => {
  let x = (n | 0) ^ 0x9e3779b9;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
};

/**
 * Eyelid closure 0..1 at time t. Blinks every 2.4 to 5.4 s on a seeded
 * schedule, each lasting 0.18 s (close fast, open slower).
 */
export const blinkAt = (t: number, seed = 7): number => {
  let at = 0.8 + hash01(seed) * 1.5;
  let n = 1;
  while (at + 0.18 < t) {
    at += 2.4 + hash01(seed + n * 31) * 3.0;
    n++;
    if (n > 100000) break;
  }
  const d = t - at;
  if (d < 0 || d > 0.18) return 0;
  return d < 0.06 ? d / 0.06 : 1 - (d - 0.06) / 0.12;
};

/** Loudness 0..1 at time t from a sampled envelope. */
export const energyAt = (env: number[] | undefined, hz: number, t: number): number => {
  if (!env || env.length === 0) return 0;
  const x = t * hz;
  const i = Math.floor(x);
  if (i < 0) return env[0];
  if (i >= env.length - 1) return env[env.length - 1];
  const f = x - i;
  return env[i] * (1 - f) + env[i + 1] * f;
};
