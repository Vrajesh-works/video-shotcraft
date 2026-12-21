import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FakeDashboard, Card, G } from '../../_fixtures/Fixtures';

// dutch-roll-to-level: while presenting the pain point the whole frame hangs at a -10 deg dutch angle (with a very slow sine drift on top
// so it does not read as a static crooked picture); on frame 70, the beat of the solution, the whole frame rolls back to level with a single overshoot
// (-10 deg -> +1.2 deg -> 0), while the warning bar fades out and a clean card emerges: "the world is set right" lands on the beat.
// Frames 0-70 tilted drift / 70-84 roll to level overshooting / 84-94 settle back to 0 / 94-140 truly still.

const ROLL = 70; // roll-to-level starts on this beat
const LEVEL = 94; // frame when fully back in place

export const DutchRollToLevel: React.FC = () => {
  const f = useCurrentFrame();

  // -- Slow drift during the tilted period (before frame 70): +-0.8 deg long-period sine + 2px vertical drift --
  const driftT = Math.min(f, ROLL);
  const driftRot = Math.sin(driftT * 0.035) * 0.8;
  const driftY = Math.sin(driftT * 0.05) * 2;
  // drift fades out with progress during the roll-to-level
  const driftFade = interpolate(f, [ROLL, ROLL + 6], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // -- Roll to level: -10 deg takes 14f to overshoot past 0 to +1.2 deg, then 10f back to 0 (a single overshoot, no oscillation) --
  const baseRot =
    f < ROLL
      ? -10
      : f < ROLL + 14
        ? interpolate(f, [ROLL, ROLL + 14], [-10, 1.2], {
            easing: Easing.out(Easing.cubic),
          })
        : interpolate(f, [ROLL + 14, LEVEL], [1.2, 0], {
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.quad),
          });

  const rot = baseRot + driftRot * driftFade;
  const y = driftY * driftFade;

  // scale 1.15 (prevents edges showing when rotated) -> eases to 1.08 in sync with the roll to level
  const scale = interpolate(f, [ROLL, LEVEL], [1.15, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // -- Warning bar (pain point): hangs above during the tilted period, fades out on the roll-to-level beat; the clean card fades in the opposite way --
  const alertOpacity = interpolate(f, [ROLL, ROLL + 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cleanOpacity = interpolate(f, [ROLL + 8, ROLL + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(${y}px) rotate(${rot}deg) scale(${scale})`,
          transformOrigin: '50% 50%',
        }}
      >
        <FakeDashboard variant="B" />

        {/* pain point warning bar: a dark banner pressed onto the top of the page (looks more crooked when tilted) */}
        <div
          style={{
            position: 'absolute',
            left: 560,
            top: 120,
            width: 800,
            height: 88,
            background: G.ink,
            borderRadius: 14,
            opacity: alertOpacity * 0.92,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            padding: '0 28px',
            boxSizing: 'border-box',
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          }}
        >
          {/* warning triangle */}
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: '18px solid transparent',
              borderRight: '18px solid transparent',
              borderBottom: '32px solid #f7f7f6',
            }}
          />
          <div style={{ height: 16, width: 420, background: G.mid, borderRadius: 8 }} />
        </div>

        {/* solution: the clean card emerges at the same position as the roll to level */}
        <div style={{ position: 'absolute', left: 560, top: 96, opacity: cleanOpacity }}>
          <Card w={800} h={140} seed={2} style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.12)' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
