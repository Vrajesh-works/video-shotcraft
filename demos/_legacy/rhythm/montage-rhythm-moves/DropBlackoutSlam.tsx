// Drop blackout slam (drop-blackout-slam): a rhythm technique from EDM concert blackouts:
// frames 0-49: a fake panel "plays" normally (scale breathing 1.0<->1.02) + a beat dot at the bottom right flashes every 12f;
// frames 50-61: one frame cuts to pure black #0c0c0c, a full 12f of dead silence with nothing at all on screen (the buildup relies entirely on this beat of silence);
// frame 62: the big white title "DROP" slams from scale 1.35 to 1.0 (5f cubic out), and on the same frame the whole screen shakes
// 10px with exponential decay (tau~2.5f, settles in about 12f), the base color becomes G.ink and a bright ring bursts out from the center
// and quickly dissipates; from frame ~80 fully still until 130, with an ending truly still for at least 40f.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { FakeDashboard, G } from '../../_fixtures/Fixtures';

// frame-deterministic pseudo-random (hard rule: no Math.random)
const h = (n: number) => {
  const s = Math.sin(n * 127.3) * 43758.5453;
  return s - Math.floor(s);
};

const BLACK_IN = 50; // cut-to-black frame
const SLAM = 62; // slam-in frame

export const DropBlackoutSlam: React.FC = () => {
  const f = useCurrentFrame();

  // ===== Section 1: frames 0-49 normal playback =====
  if (f < BLACK_IN) {
    // scale breathing 1.0<->1.02, period 48f
    const breathe = 1.01 + 0.01 * Math.sin((f / 48) * Math.PI * 2);
    // beat dot: flashes every 12f (lit for 4f, decaying)
    const beatPhase = f % 12;
    const beatOn = interpolate(beatPhase, [0, 1, 5], [0.25, 1, 0.25], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const beatScale = interpolate(beatPhase, [0, 1, 5], [1, 1.5, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return (
      <div style={{ width: 1920, height: 1080, background: G.bg, overflow: 'hidden', position: 'relative' }}>
        <div style={{ width: 1920, height: 1080, transform: `scale(${breathe})`, transformOrigin: '50% 50%' }}>
          <FakeDashboard variant="B" />
        </div>
        {/* beat dot at the bottom right */}
        <div
          style={{
            position: 'absolute',
            right: 56,
            bottom: 48,
            width: 36,
            height: 36,
            borderRadius: 18,
            background: G.ink,
            opacity: beatOn,
            transform: `scale(${beatScale})`,
          }}
        />
      </div>
    );
  }

  // ===== Section 2: frames 50-61 pure black dead silence, nothing on screen =====
  if (f < SLAM) {
    return <div style={{ width: 1920, height: 1080, background: '#0c0c0c' }} />;
  }

  // ===== Section 3: slam in from frame 62 =====
  const t = f - SLAM;

  // title: scale 1.35 -> 1.0, 5f cubic out
  const slamScale = interpolate(t, [0, 5], [1.35, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // screen shake: 10px exponential decay, tau~2.5f, settles in ~12f; forced to zero from t>=14 to guarantee a truly still ending
  const amp = t >= 14 ? 0 : 10 * Math.exp(-t / 2.5);
  const shakeX = amp === 0 ? 0 : (h(f * 3.7 + 1) - 0.5) * 2 * amp;
  const shakeY = amp === 0 ? 0 : (h(f * 7.1 + 2) - 0.5) * 2 * amp;

  // bright ring: spreads quickly from the center and dissipates, done in ~16f (opacity=0 and no longer drawn from t>=16)
  const ringR = interpolate(t, [0, 16], [80, 900], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ringOpacity = interpolate(t, [0, 3, 16], [0.85, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ width: 1920, height: 1080, background: G.ink, overflow: 'hidden', position: 'relative' }}>
      <div
        style={{
          width: 1920,
          height: 1080,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* bright ring: fast spread and dissipation */}
        {t < 16 && (
          <div
            style={{
              position: 'absolute',
              left: 960 - ringR,
              top: 540 - ringR,
              width: ringR * 2,
              height: ringR * 2,
              borderRadius: '50%',
              border: '10px solid #ffffff',
              opacity: ringOpacity,
            }}
          />
        )}
        <div
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 800,
            fontSize: 340,
            color: '#ffffff',
            letterSpacing: -6,
            transform: `scale(${slamScale})`,
            lineHeight: 1,
          }}
        >
          DROP
        </div>
      </div>
    </div>
  );
};
