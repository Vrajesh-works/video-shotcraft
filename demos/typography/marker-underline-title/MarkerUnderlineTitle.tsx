// marker-underline-title: after a white-ground big headline settles, a marker underline is drawn from left to right under the italic "new"
// (varying thickness / rounded ends / slight tilt / rough edges).
// Benchmarked against notion-ai.mp4 2.3-3.6s. It collides with the library's draw-svg-trace, so this version goes for the marker texture.
// Texture layer (revision): added export duration 75f (still for 33f >= 1s after the stroke finishes at f42); the two headline lines enter with a staggered blur-slide
// (snappy, the second line 4f later); the stroke gets a deterministic dry-brush texture: feTurbulence displacement for rough edges + fine skipped-ink cutouts,
// the ink color is a warm-toned near black multiplied into the paper; paper = warm white low-contrast ground + key light + grain;
// the second line = the vmotion brand line (viewfinder logo + lowercase brand name); a very slow push-in 1->1.015 across the whole shot.
import React, { useId } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Backdrop, EASE, FONT, ramp } from '../../_fixtures/Polish';
import { BRAND, VmotionMark } from '../../_fixtures/Brand';

export const MARKER_UNDERLINE_TITLE_DURATION = 75; // headline settles at 22f -> f32-42 underline -> still for 33f

const mulberry32 = (a: number) => () => {
  let t = (a += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Marker stroke: a path with a slightly tilted center axis + a variable-width outline, generated as a polygon in one go
const buildStroke = (len: number, seed: number) => {
  const rand = mulberry32(seed);
  const N = 40;
  const top: string[] = [];
  const bot: string[] = [];
  // Pre-generated slight tilt offsets (low frequency) and roughness (high frequency)
  const wob = Array.from({ length: N + 1 }, () => rand() - 0.5);
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = t * len;
    // Center axis: follows the italic's slight upward slant (low left, high right, matching the screenshot) + a gentle wave
    const mid = 19 - t * 9 + Math.sin(t * Math.PI * 1.6 + 0.4) * 2.6 + wob[i] * 1.6;
    // Width: slightly thin at the start -> full in the middle -> tapering at the end, plus high-frequency roughness
    const wBase = 14 + Math.sin(t * Math.PI) * 6 - Math.max(0, t - 0.86) * 46 - Math.max(0, 0.06 - t) * 70; // start thinned a bit more, no longer a flat head
    const w = Math.max(2.2, wBase + wob[i] * 3);
    top.push(`${x.toFixed(1)},${(mid - w / 2).toFixed(1)}`);
    bot.push(`${x.toFixed(1)},${(mid + w / 2).toFixed(1)}`);
  }
  return `M${top.join('L')}L${bot.reverse().join('L')}Z`;
};

const LEN = 252;
const PATH = buildStroke(LEN, 77);
const MARKER_INK = '#1b1916'; // warm-toned near black (marker ink, not pure black)

export const MarkerUnderlineTitle: React.FC = () => {
  const frame = useCurrentFrame();
  // SVG ids are generated per instance so multiple instances in one scene do not cross-reference (the ":" from useId is invalid in url() and must be sanitized)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const revealId = `reveal-${uid}`;
  const dryId = `dry-${uid}`;

  // The two headline lines settle staggered: the same snappy progress drives y / blur / opacity
  const line = (delay: number): React.CSSProperties => {
    const e = ramp(frame, delay, 22, EASE.snappy);
    return {
      opacity: Math.min(1, e * 1.4),
      transform: `translateY(${(1 - e) * 36}px)`,
      filter: e < 0.999 ? `blur(${((1 - e) * 8).toFixed(2)}px)` : undefined,
    };
  };

  // Underline: drawn after the headline settles and holds a beat, 10 frames left to right (a notch faster), ease-out
  const draw = interpolate(frame, [32, 42], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const drawE = 1 - Math.pow(1 - draw, 2.2);
  // Whole shot very slow push-in (smooth, zero speed at start and end)
  const push = 1 + 0.015 * ramp(frame, 0, 74, EASE.smooth);

  return (
    <AbsoluteFill>
      <Backdrop tone="light" light={{ x: 0.42, y: 0.3 }} vignette={0.12} grain={0.05} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `scale(${push})` }}>
        <div style={{
          fontFamily: FONT.sans,
          fontWeight: 700, fontSize: 118, color: '#17181c',
          textAlign: 'center', lineHeight: 1.12, letterSpacing: '-0.028em',
        }}>
          <div style={line(0)}>
            Meet the{' '}
            <span style={{ fontStyle: 'italic', position: 'relative', display: 'inline-block' }}>
              new
              {/* Marker underline: clip reveals from left to right, keeping the stroke's own thickness variation */}
              <svg
                width={LEN} height={44} viewBox={`0 0 ${LEN} 44`}
                style={{ position: 'absolute', left: -12, bottom: -20, overflow: 'visible', mixBlendMode: 'multiply' }}
              >
                <defs>
                  <clipPath id={revealId}>
                    <rect x={0} y={-20} width={drawE * (LEN + 6)} height={60} />
                  </clipPath>
                  {/* Dry-brush texture: low-frequency displacement -> rough edges; high-frequency noise threshold -> fine skipped ink (fixed seed, deterministic) */}
                  <filter id={dryId} x="-5%" y="-40%" width="110%" height="180%" colorInterpolationFilters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency="0.09 0.5" numOctaves={2} seed={7} result="warp" />
                    <feDisplacementMap in="SourceGraphic" in2="warp" scale={1.8} xChannelSelector="R" yChannelSelector="G" result="rough" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.035 0.9" numOctaves={2} seed={19} result="grain" />
                    <feColorMatrix in="grain" type="matrix"
                      values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -16 11.4" result="holes" />
                    <feComposite in="rough" in2="holes" operator="in" />
                  </filter>
                </defs>
                {draw > 0 && (
                  <g clipPath={`url(#${revealId})`}>
                    <path d={PATH} fill={MARKER_INK} fillOpacity={0.94} filter={`url(#${dryId})`} />
                  </g>
                )}
              </svg>
            </span>
          </div>
          <div style={{ ...line(4), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
            <VmotionMark size={112} tone="light" />
            <span>{BRAND.name}</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
