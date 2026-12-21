// Vmotion brand pieces. Whenever a demo shows a logo, brand name or tagline, use this file:
// the mark <VmotionMark> (a "V" plus a signal-red triangle in its counter, same paths as assets/brand/logo-mark.svg),
// the wordmark <VmotionWordmark>, the brand colors BRAND and the pitch copy library PITCH. Rules are in assets/brand/BRAND.md:
// the wordmark is all lowercase; the mark is never rotated, skewed, glowed, gradient-filled, stroked or shadowed, and signal red is the only accent.
// Pure props functions, depends only on react. When copying a demo, bring this file along and fix the import path.
import React from 'react';

export const BRAND = {
  name: 'vmotion', // official name: all lowercase
  short: 'Vmotion', // short form in sentences / when space is tight
  repo: 'github.com/Vrajesh-works/vmotion-studio',
  amber: '#E30613', // legacy key name: the signal red used for the accent in the mark
  ink: '#111111', // mark color on light backgrounds
  paper: '#EAE9E5', // mark color on dark backgrounds (reversed version) / light background
  slate: '#8A8984', // secondary text
  font: 'Inter, "Helvetica Neue", Arial, sans-serif', // wordmark font
} as const;

// The mark's two paths (viewBox 0 0 128 128): frame = the V, cut = the triangle in its counter.
// Exported separately so they can be animated in stages (V draws first, the triangle wipes in afterwards).
export const MARK_PATHS = {
  frame: 'M14 20h27l23 62 23-62h27L77 108H51L14 20Z',
  cut: 'M49 27h30L64 54Z',
} as const;

// The mark. tone='dark' is for dark backgrounds (V reversed to paper), 'light' for light backgrounds; frameColor / cutColor can override.
// cutProgress 0→1: the triangle wipes in from left to right (default 1 = complete); frameProgress likewise clips by how much of the V is drawn.
export const VmotionMark: React.FC<{
  size?: number; tone?: 'dark' | 'light'; frameColor?: string; cutColor?: string;
  frameProgress?: number; cutProgress?: number; style?: React.CSSProperties;
}> = ({ size = 96, tone = 'dark', frameColor, cutColor, frameProgress = 1, cutProgress = 1, style }) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const fp = Math.max(0, Math.min(1, frameProgress));
  const cp = Math.max(0, Math.min(1, cutProgress));
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" style={{ display: 'block', overflow: 'visible', ...style }}>
      <defs>
        {/* V: revealed from left to right */}
        <clipPath id={`f${id}`}><rect x={14} y={0} width={100 * fp} height={128} /></clipPath>
        {/* triangle: wipes in from left to right */}
        <clipPath id={`c${id}`}><rect x={49} y={0} width={30 * cp} height={128} /></clipPath>
      </defs>
      {fp > 0 && <path d={MARK_PATHS.frame} fill={frameColor ?? (tone === 'dark' ? BRAND.paper : BRAND.ink)} clipPath={fp < 1 ? `url(#f${id})` : undefined} />}
      {cp > 0 && <path d={MARK_PATHS.cut} fill={cutColor ?? BRAND.amber} clipPath={cp < 1 ? `url(#c${id})` : undefined} />}
    </svg>
  );
};

// Wordmark: mark + vmotion set horizontally (mark height is about 2.1x the font size, weight 700, +0.03em tracking).
// size = font size (px); pass mark={false} when you want the text without the mark.
export const VmotionWordmark: React.FC<{
  size?: number; tone?: 'dark' | 'light'; color?: string; mark?: boolean;
  markScale?: number; gap?: number; weight?: number; fontFamily?: string; style?: React.CSSProperties;
}> = ({ size = 48, tone = 'dark', color, mark = true, markScale = 2.1, gap, weight, fontFamily, style }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: gap ?? size * 0.5, ...style }}>
    {mark && <VmotionMark size={size * markScale} tone={tone} />}
    <span style={{
      fontFamily: fontFamily ?? BRAND.font,
      fontSize: size, fontWeight: weight ?? 700, lineHeight: 1, letterSpacing: '0.03em', whiteSpace: 'nowrap',
      color: color ?? (tone === 'dark' ? BRAND.paper : BRAND.ink),
    }}>{BRAND.name}</span>
  </div>
);

// Pitch copy library. When you need a slogan / headline / subtitle / testimonial, pick from here or rewrite in the same tone, and do not invent numbers that contradict the facts
// (changing numbers like card count, star count or user count should never go on screen).
export const PITCH = {
  en: {
    motto: 'Draw the idea. Cut to the point.', // brand tagline (BRAND.md)
    taglines: [
      'Explainers drawn entirely in code.',
      'Your voice. Your ideas. Every frame rendered.',
      'From script to 16:9 and 9:16 in one push.',
      'Diagrams, math and a presenter, in sync.',
      'Script. Storyboard. Record. Render.',
      'Make the video from your phone.',
      'No AI video. Just code and your voice.',
      'One episode, two aspect ratios.',
    ],
    features: [
      'Storyboard-driven scenes', 'Grid-locked house style', 'Manim math scenes', 'Beat-aware music ducking',
      '3D presenter cut-ins', 'Rhubarb lip sync', 'Remotion render', 'Zero API keys',
    ],
    praise: [
      'Feels like a launch film from a real studio.',
      'The first agent skill that actually understands pacing.',
      'Our promo shipped the same afternoon.',
      'Camera moves I would have keyframed for a week.',
      'Motion design without the motion designer bill.',
    ],
    works: 'A cloud video studio for Claude Code · Built on Remotion',
  },
} as const;
