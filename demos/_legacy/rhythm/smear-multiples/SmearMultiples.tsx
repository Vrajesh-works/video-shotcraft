// Smear multiples (smear-multiples): smear frame with multiple afterimages.
// When the card moves sideways at high speed, 4 "countable" translucent full copies trail behind it (each takes the position at the current frame minus k*2 frames,
// evaluating the same interpolation function at a different frame number, so it is naturally frame-deterministic), which is
// different from the continuous smear of motion blur. The copies are visible only when the main body's speed is >25px/f (speed = position difference between adjacent frames).
// Keyframes: 0-25 hold in the left slot -> 25-37 move sideways 900px (inOut cubic, with a 3% overshoot) ->
// 35-38 the copies' delay shrinks to 0, merging into the main body + opacity to zero -> 37-43 overshoot rebound -> 43-130 fully still.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, Card, TitleBlock } from '../../_fixtures/Fixtures';

const X0 = 240; // left edge of the card in the left slot
const X1 = 1140; // left edge of the card in the right slot (moves 900px sideways)
const OVER = 27; // 3% overshoot
const Y = 380; // top edge of the card (vertically centered, 1080-320)

// main body position: 25-37 high-speed sideways move to the overshoot point, 37-43 rebound and settle, constant afterward -> frame-deterministic
const posAt = (f: number): number =>
  f < 37
    ? interpolate(f, [25, 37], [X0, X1 + OVER], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      })
    : interpolate(f, [37, 43], [X1 + OVER, X1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });

const Slot: React.FC<{ x: number }> = ({ x }) => (
  <div
    style={{
      position: 'absolute',
      left: x - 20,
      top: Y - 20,
      width: 520,
      height: 360,
      border: `3px dashed ${G.bar}`,
      borderRadius: 20,
      boxSizing: 'border-box',
    }}
  />
);

export const SmearMultiples: React.FC = () => {
  const frame = useCurrentFrame();
  const bodyX = posAt(frame);
  // main body speed = position difference between adjacent frames; copies are rendered only above 25px/f
  const speed = Math.abs(posAt(frame) - posAt(frame - 1));
  const speedGate = interpolate(speed, [25, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // merge on landing: within the 3 frames 35-38 the copies' delay shrinks to 0 (positions slide toward the main body) + opacity to zero
  const cv = interpolate(frame, [35, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const convergeFade = frame >= 35 ? 1 - cv : 0;

  const ghostOps = [0.45, 0.3, 0.18, 0.09];

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <TitleBlock text="SMEAR MULTIPLES" size={54} />
      </div>
      <Slot x={X0} />
      <Slot x={X1} />
      {/* 4 copies: the k-th takes the position at frame - k*2; during the merge the delay x(1-cv) shrinks to 0 */}
      {ghostOps.map((baseOp, i) => {
        const k = i + 1;
        const gx = posAt(frame - k * 2 * (1 - cv));
        const op = baseOp * Math.max(speedGate, convergeFade);
        if (op <= 0.001) return null;
        return (
          <div key={k} style={{ position: 'absolute', left: gx, top: Y, opacity: op }}>
            <Card w={480} h={320} seed={5} />
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: bodyX, top: Y }}>
        <Card w={480} h={320} seed={5} />
      </div>
    </div>
  );
};
