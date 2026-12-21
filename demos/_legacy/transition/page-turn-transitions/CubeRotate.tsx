// Cube spatial flip (cube-rotate): a self-implemented cube transition.
// FakeDashboard A / B are each scaled 0.82 and centered, as two adjacent faces of a cube: perspective 1400px,
// face width W=1920*0.82, each face is rotateY(face angle) translateZ(W/2), and the scene as a whole first does
// translateZ(-W/2) then rotateY(theta) (pulling the front face back to z=0 so the hold has exactly 0.82 scale).
// The old face A rotates out of view with brightness 1->0.55 darkening, and the new face B rotates in from the +90 deg side lighting up 0.55->1;
// on each side of the seam a vertical gradient shadow deepens with the angle sin(p*pi) then disappears; mid-rotation blur(1.5px) is stacked on,
// and removed on landing (filter is conditionally mounted, guaranteeing identical frames in the ending).
// Keyframes: 0-30 still showing A -> 30-68 theta 0->-90 deg (inOut cubic) flip -> 68-140 B truly still for 72f.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard, TitleBlock } from '../../_fixtures/Fixtures';

const S = 0.82;
const W = 1920 * S; // face width = cube edge length
const H = 1080 * S;

// a single cube face: a full dashboard scaled 0.82 inside a WxH viewport
const Face: React.FC<{
  variant: 'A' | 'B';
  rot: number; // the face's own rotateY (A=0, B=90)
  brightness: number;
  seam: number; // seam shadow opacity 0-1
  seamSide: 'right' | 'left'; // which vertical edge the shadow hugs (the side of the shared edge)
}> = ({ variant, rot, brightness, seam, seamSide }) => (
  <div
    style={{
      position: 'absolute',
      width: W,
      height: H,
      overflow: 'hidden',
      backfaceVisibility: 'hidden',
      transform: `rotateY(${rot}deg) translateZ(${W / 2}px)`,
      filter: `brightness(${brightness})`,
      background: G.bg,
    }}
  >
    <div style={{ transform: `scale(${S})`, transformOrigin: '0 0' }}>
      <FakeDashboard variant={variant} />
    </div>
    {seam > 0.01 && (
      <div
        style={{
          position: 'absolute',
          top: 0,
          [seamSide]: 0,
          width: 150,
          height: H,
          opacity: seam,
          background:
            seamSide === 'right'
              ? 'linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,0.55))'
              : 'linear-gradient(to left, rgba(0,0,0,0), rgba(0,0,0,0.55))',
        }}
      />
    )}
  </div>
);

export const CubeRotate: React.FC = () => {
  const frame = useCurrentFrame();
  // flip progress: 30-68f, inOut cubic; both ends clamped so the hold sections are constant frame by frame
  const p = interpolate(frame, [30, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const theta = -90 * p;
  const brightA = 1 - 0.45 * p; // old face rotates out and darkens 1->0.55
  const brightB = 0.55 + 0.45 * p; // new face rotates in and lights up 0.55->1
  const mid = Math.sin(p * Math.PI); // 0->1->0, deepest at 45 deg
  const seam = mid * 0.9;
  const blur = mid * 1.5;

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      {/* wrap blur in an outer layer: the filter is mounted only when >0.02, so the ending frames are identical after landing */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: blur > 0.02 ? `blur(${blur}px)` : undefined,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: (1920 - W) / 2,
            top: (1080 - H) / 2,
            width: W,
            height: H,
            perspective: 1400,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transformStyle: 'preserve-3d',
              transform: `translateZ(${-W / 2}px) rotateY(${theta}deg)`,
            }}
          >
            {/* face A: leaves from the front, goes around to the left; the seam edge is on its right */}
            <Face variant="A" rot={0} brightness={brightA} seam={seam} seamSide="right" />
            {/* face B: rotates in from the +90 deg side; the seam edge is on its left */}
            <Face variant="B" rot={90} brightness={brightB} seam={seam} seamSide="left" />
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 120, top: 60 }}>
        <TitleBlock text="CUBE ROTATE" size={54} />
      </div>
    </div>
  );
};
