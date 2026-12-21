import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FakeDashboard, Card, G } from '../../_fixtures/Fixtures';

// shared-element-morph [transition]: a full-screen close-up panel shrinks, shifts and grows rounded corners,
// and flies into the card slot it belongs to in the dashboard grid with a perfect fit, settling with a 3% overshoot.
// The viewer feels it is the same object being sent back to its place by the camera (FLIP shared-element transition).
//
// Target slot = the cell in the second row of the middle column of FakeDashboard A (seed 5), computed exactly from the fixtures layout:
//   sidebar 220 + grid padding 36 -> column width (1920-220-72-56)/3 = 524
//   header 72 + padding 36        -> row height (1008-72-28)/2   = 454
//   middle column x = 220+36+524+28 = 808; second row y = 72+36+454+28 = 590
const SLOT = { x: 808, y: 590, w: 524, h: 454, r: 14, seed: 5 };
const FULL = { x: 0, y: 0, w: 1920, h: 1080, r: 0 };

// Beats: 0-35 full-screen close-up hold | 35-60 morph 25f (bezier 0.4,0,0.2,1 -> 1.03)
//       60-70 overshoot rebound and settle | 70-130 still ending
const MORPH_START = 35;
const MORPH_END = 60;
const SETTLE_END = 70;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const SharedElementMorph: React.FC = () => {
  const frame = useCurrentFrame();

  // position / size / corner radius share one progress curve: surges to 1.03 over 25f, then springs back to 1 over 10f
  const drive = interpolate(frame, [MORPH_START, MORPH_END], [0, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const settle = interpolate(frame, [MORPH_END, SETTLE_END], [1.03, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const p = frame <= MORPH_END ? drive : settle;

  const x = lerp(FULL.x, SLOT.x, p);
  const y = lerp(FULL.y, SLOT.y, p);
  const w = lerp(FULL.w, SLOT.w, p);
  const h = lerp(FULL.h, SLOT.h, p);
  const r = lerp(FULL.r, SLOT.r, p);

  // the content is the same card: rendered at the target size, scaled up uniformly to fill the screen (full screen = a close-up of this card),
  // the content shrinks with the container during the shrink, reinforcing the perception of "the same object"
  const contentScale = w / SLOT.w;

  // shadow shrinks with size: large and deep while floating, converging to the native shadow level of the fixtures card after settling
  const ps = Math.min(Math.max(p, 0), 1);
  const shadowY = lerp(36, 2, ps);
  const shadowBlur = lerp(110, 8, ps);
  const shadowAlpha = lerp(0.32, 0.06, ps);

  // the background dashboard waits at 0.9 opacity, rising to 1 the instant it settles
  const bgOpacity = interpolate(frame, [MORPH_END - 2, MORPH_END + 3], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      <div style={{ opacity: bgOpacity }}>
        <FakeDashboard variant="A" />
      </div>
      {/* shared element: full-screen close-up -> flies precisely into the slot */}
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: w,
          height: h,
          borderRadius: r,
          overflow: 'hidden',
          background: G.card,
          boxShadow: `0 ${shadowY}px ${shadowBlur}px rgba(0,0,0,${shadowAlpha})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            transform: `scale(${contentScale})`,
            transformOrigin: 'top left',
          }}
        >
          <Card
            w={SLOT.w}
            h={SLOT.h}
            seed={SLOT.seed}
            style={{ boxShadow: 'none', borderRadius: r / Math.max(contentScale, 0.0001) }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
