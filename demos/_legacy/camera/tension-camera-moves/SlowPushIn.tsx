// slow-push-in: a slow push-in for oppressive tension (studiobinder camera movements).
// Scene A (frames 0-120): dark base + a big white number "10x", scale goes from 1.00 to 1.14 with Easing.in(Easing.quad)
// uniform acceleration. Nearly imperceptible for the first 2 seconds, clearly felt in the later part; at the same time the four-corner radial
// vignette opacity deepens 0->0.5 in sync, forming the second source of the oppressive feeling.
// At frame 120 it hard cuts with no transition to scene B: a bright full-screen FakeDashboard(A) truly still for 30f.
// The big dark -> bright contrast makes the beat of the "cut" ring out.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard } from '../../_fixtures/Fixtures';

const CUT = 120; // hard cut frame

export const SlowPushIn: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Scene B: from frame 120, a bright full-screen panel, completely still ----
  if (frame >= CUT) {
    return <FakeDashboard variant="A" />;
  }

  // ---- Scene A: 0-120f slow push ----
  // uniform acceleration push-in: Easing.in(quad), nearly imperceptible early on, felt later
  const scale = interpolate(frame, [0, CUT], [1.0, 1.14], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // vignette deepens in sync: the second source of the oppressive feeling
  const vignette = interpolate(frame, [0, CUT], [0, 0.5], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.side,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Helvetica, Arial, sans-serif',
      }}
    >
      {/* content layer being pushed in: scale as a whole */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${scale})`,
          transformOrigin: '50% 50%',
        }}
      >
        <div
          style={{
            fontSize: 300,
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: -6,
            lineHeight: 1,
          }}
        >
          10x
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 40,
            fontWeight: 500,
            color: '#b8b8b6',
            letterSpacing: 6,
          }}
        >
          FASTER THAN BASELINE
        </div>
      </div>

      {/* vignette layer: four-corner radial gradient, deepening in sync with the push-in */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: vignette,
          background:
            'radial-gradient(ellipse 62% 55% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
