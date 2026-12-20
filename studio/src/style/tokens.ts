// Design tokens for the locked Vmotion house style. The rules behind these
// values live in /STYLE.md; change them there first, then here.
import {Easing} from 'remotion';
import type {EpisodeStyle} from '../types';

export const DEFAULT_STYLE: EpisodeStyle = {
  page: '#EAE9E5', // background of every motion scene
  paper: '#FFFFFF', // cards, diagram nodes
  ink: '#111111', // all type and lines
  grey: '#8A8984', // secondary voice, lead-ins, notes
  rule: '#C9C7C1', // grid and 1px rules
  signal: '#E30613', // ONE protagonist per frame, wipes
};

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
