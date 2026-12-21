// Strobe black frames (strobe-black-frames): rhythm editing, VJ strobe / CapCut black flash.
// FakeDashboard A slowly pushes in throughout to build tension (scale 1.0->1.05, Easing.in(quad),
// faster toward the end). In the 40-80f strobe window: full-screen pure black #0c0c0c flashes on a hardcoded frame table,
// each lasting 2f, with the gap shrinking from 8f to 3f, suffocation closing in. The last flash covers 79-80,
// and when frame 81 uncovers it the composition has hard cut to scale 1.35 aimed at the middle card of row 2 (one frame with zero tween),
// with a 2f brightness 0.88 darkening pulse stacked on as the hammer drop.
// Keyframes: 0-78 push in 1.0->~1.05 -> black flashes [40,48,55,61,66,70,73,76,79] (2f each) ->
// 79-80 full black -> frame 81 hard cut to scale 1.35 (81-82 darkening pulse) -> 83-134 fully still (52f >= 50f).
// Photosensitivity warning: in practice, use it with music that builds.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard, TitleBlock } from '../../_fixtures/Fixtures';

// punch-in landing point: center of the middle card in row 2 of the 3x2 grid (same geometry as JumpCutPunchIn)
// sidebar 220 + padding 36; card width (1920-220-72-56)/3 ~ 524.67, card height (1080-72-72-28)/2 = 454
const CARD_L = 220 + 36 + 524.67 + 28; // ≈808.67
const CARD_T = 72 + 36 + 454 + 28; // 590
const CARD_W = 524.67;
const CARD_H = 454;
const ORIGIN_X = CARD_L + CARD_W / 2; // ≈1071
const ORIGIN_Y = CARD_T + CARD_H / 2; // 817

// black flash frame table (hardcoded): gaps 8->7->6->5->4->3->3->3, each lasting 2f (f0 and f0+1)
const FLASHES = [40, 48, 55, 61, 66, 70, 73, 76, 79];

const isBlack = (f: number): boolean =>
  FLASHES.some((f0) => f >= f0 && f <= f0 + 1);

// slow push-in before frame 81 (Easing.in builds up), from 81 a zero-tween hard cut holds at 1.35
const scaleAt = (f: number): number =>
  f < 81
    ? interpolate(f, [0, 80], [1.0, 1.05], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.in(Easing.quad),
      })
    : 1.35;

// hammer drop: whole-frame darkening pulse on the two frames 81-82
const pulseAt = (f: number): number => (f >= 81 && f <= 82 ? 0.88 : 1);

export const StrobeBlackFrames: React.FC = () => {
  const frame = useCurrentFrame();
  const s = scaleAt(frame);
  const b = pulseAt(frame);
  const black = isBlack(frame);

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        position: 'relative',
        overflow: 'hidden',
        filter: `brightness(${b})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${s})`,
          transformOrigin: `${ORIGIN_X}px ${ORIGIN_Y}px`,
        }}
      >
        <FakeDashboard variant="A" />
        {/* landing card marker: scales with the composition, hints at the core card the hard cut is aimed at */}
        <div
          style={{
            position: 'absolute',
            left: CARD_L - 10,
            top: CARD_T - 10,
            width: CARD_W + 20,
            height: CARD_H + 20,
            border: `3px dashed ${G.mid}`,
            borderRadius: 20,
            boxSizing: 'border-box',
          }}
        />
      </div>
      {/* the label does not scale, fixed at the top bar position */}
      <div style={{ position: 'absolute', left: 260, top: 20 }}>
        <TitleBlock text="STROBE BLACK FRAMES" size={54} />
      </div>
      {/* full-screen black flash layer: covers everything (including the label), 2f each time */}
      {black && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#0c0c0c',
            zIndex: 10,
          }}
        />
      )}
    </div>
  );
};
