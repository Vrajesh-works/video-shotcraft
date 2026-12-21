// clock-wipe: clock sweep wipe
// FakeDashboard A -> B. Over 30-90f an invisible radar hand sweeps one clockwise turn from the 12 o'clock direction,
// page B on the upper layer opens frame by frame with a large sector clip-path polygon; the sweep edge carries a bright line (white core + dark outline + soft glow).
// The bright line fades out over 90-96f, and from 96f the mask is removed (B is directly full screen, no clip-path, bright line unmounted),
// 96-150f truly still for 54f >= 40f. Frame-deterministic, no randomness.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { FakeDashboard } from '../../_fixtures/Fixtures';

const CX = 960;
const CY = 540;
const R = 1400; // larger than the center-to-corner distance ~1101, so the sector fully covers the corners
const SEGS = 72; // vertex count is fixed and dense enough to avoid jagged jumps

// 12 o'clock is 0 deg, clockwise (screen coordinates, y points down)
const polar = (deg: number, r: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * Math.sin(a), CY - r * Math.cos(a)];
};

const fanClip = (theta: number): string => {
  const pts: string[] = [`${CX}px ${CY}px`];
  for (let i = 0; i <= SEGS; i++) {
    const [x, y] = polar((theta * i) / SEGS, R);
    pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
  }
  return `polygon(${pts.join(', ')})`;
};

export const ClockWipe: React.FC = () => {
  const frame = useCurrentFrame();

  // 30-90f hand 0->360 deg, linear (the clock sweep needs constant speed to look like radar)
  const theta = interpolate(frame, [30, 90], [0, 360], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const wipeDone = frame >= 90;

  // bright line: always lit during the sweep, linear fade out over 90-96f, conditionally unmounted from 96f (mask-removal precedent)
  const lineOpacity = interpolate(frame, [90, 96], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineMounted = frame >= 30 && frame < 96;

  const [x2, y2] = polar(theta, R);

  return (
    <AbsoluteFill style={{ background: '#ececea' }}>
      {/* bottom layer: page A. Unmounted after the wipe is done (upper layer B is already full screen) */}
      {!wipeDone && (
        <AbsoluteFill>
          <FakeDashboard variant="A" />
        </AbsoluteFill>
      )}

      {/* upper layer: page B. During the sweep the sector clip-path is attached; after the wipe the mask is removed and it renders directly */}
      {frame >= 30 && (
        <AbsoluteFill style={wipeDone ? undefined : { clipPath: fanClip(theta) }}>
          <FakeDashboard variant="B" />
        </AbsoluteFill>
      )}

      {/* sweep bright line: soft glow + dark outline + white core, from screen center toward the current angle */}
      {lineMounted && (
        <svg
          width={1920}
          height={1080}
          style={{ position: 'absolute', inset: 0, opacity: lineOpacity, pointerEvents: 'none' }}
        >
          {/* soft glow band (boosted 1.5x after QA: if it is hard to see on white, darken and widen it) */}
          <line x1={CX} y1={CY} x2={x2} y2={y2} stroke="rgba(255,255,255,0.35)" strokeWidth={26} strokeLinecap="round" />
          <line x1={CX} y1={CY} x2={x2} y2={y2} stroke="rgba(255,255,255,0.60)" strokeWidth={13} strokeLinecap="round" />
          {/* dark outline: "brightening" is invisible on white, so darken it to make sure the hand reads in light areas too */}
          <line x1={CX} y1={CY} x2={x2} y2={y2} stroke="rgba(0,0,0,0.55)" strokeWidth={9} strokeLinecap="round" />
          {/* white core */}
          <line x1={CX} y1={CY} x2={x2} y2={y2} stroke="rgba(255,255,255,0.95)" strokeWidth={4} strokeLinecap="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};
