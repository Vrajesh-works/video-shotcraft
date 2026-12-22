// Design tokens for the locked Vmotion house style. The rules behind these
// values live in /STYLE.md; change them there first, then here.
import {Easing} from 'remotion';
import type {EpisodeStyle} from '../types';

export const DEFAULT_STYLE: EpisodeStyle = {
  page: '#07090D', // near-black stage
  paper: '#11151C', // raised surface: cards, diagram nodes, presenter panel
  ink: '#EEF2F8', // primary text and lines
  grey: '#8A93A3', // secondary text, lead-ins, notes
  rule: '#1C222C', // hairline grid and 1px rules
  signal: '#B7F34A', // ONE accent per frame, wipes
  onSignal: '#07090D', // text on top of a signal fill
};

// Stage lighting (STYLE.md section 2): a soft cool lift at the upper centre and
// a corner vignette over the flat page colour. Static, so frames stay
// independent of each other.
export const stageBackground = (page: string) =>
  `radial-gradient(ellipse 70% 55% at 50% 18%, rgba(120,150,200,0.10), rgba(120,150,200,0) 70%), ` +
  `radial-gradient(ellipse 120% 120% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%), ${page}`;

export const resolveStyle = (s?: Partial<EpisodeStyle>): EpisodeStyle => ({
  ...DEFAULT_STYLE,
  ...(s ?? {}),
});

// 1920x1080 stage grid: 12 columns, 96px margins, 24px gutters, 24px baseline.
export const STAGE = {w: 1920, h: 1080, margin: 96, gutter: 24, cols: 12, baseline: 24};
export const colX = (col: number) => {
  const colW = (STAGE.w - STAGE.margin * 2 - STAGE.gutter * (STAGE.cols - 1)) / STAGE.cols;
  return STAGE.margin + col * (colW + STAGE.gutter);
};

// Two curves only (STYLE.md section 5): precise snap and linear.
export const snapEase = Easing.bezier(0.7, 0, 0.2, 1);

// Wipe length in frames. Each colour-block wipe straddles the cut.
export const WIPE_FRAMES = 14;
