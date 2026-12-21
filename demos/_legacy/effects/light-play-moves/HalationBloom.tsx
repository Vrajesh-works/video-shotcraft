// halation-bloom: highlight halation glow
// Big white "10x" on a dark gray background enters with a crash-zoom hard stop (2.4->1, 7f in-quad + 2f rebound).
// From the impact frame: a duplicate text layer underneath (a blurred, brightened white halo) surges outward (scale 1->1.3, 6f out-cubic spread),
// then falls linearly over 20f to 0.35 as a lingering soft glow (precedent for decoupling spread and fade), then eases over 15f to a 0.22 steady state.
// White text on a dark background: precedent that brightening is invisible on a white background. Ending fully still for at least 40f.
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

const BG = '#2a2a28';
const WHITE = '#f7f7f5';
const MID = '#8f8f8d';

// -- Timeline (30fps) --
const ZOOM_START = 8; // entrance start
const IMPACT = 15; // impact frame (7f rapid zoom-in)
const REBOUND_END = 17; // 2f rebound
const POP_END = IMPACT + 6; // halo surges for 6f -> f21
const FALL_END = POP_END + 20; // 20f linear fall -> f41
const SETTLE_END = FALL_END + 15; // 15f ease-in settle -> f56, fully still after that
// Total length 145f -> 89f still, at least 40f

const TextBlock: React.FC<{ color: string }> = ({ color }) => (
  <div
    style={{
      fontFamily: 'Helvetica, Arial, sans-serif',
      fontSize: 260,
      fontWeight: 800,
      color,
      letterSpacing: '-0.02em',
      lineHeight: 1,
      whiteSpace: 'nowrap',
    }}
  >
    10x
  </div>
);

export const HalationBloom: React.FC = () => {
  const frame = useCurrentFrame();

  // -- crash-zoom entrance: scale 2.4 -> 0.94 (7f in-quad accelerating into the stop) -> 1 (2f rebound) --
  const zoomIn = interpolate(frame, [ZOOM_START, IMPACT], [2.4, 0.94], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rebound = interpolate(frame, [IMPACT, REBOUND_END], [0.94, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textScale = frame < IMPACT ? zoomIn : rebound;
  const textOpacity = interpolate(frame, [ZOOM_START, ZOOM_START + 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // -- Halo layer: conditionally mounted from the impact frame --
  // spread (scale): out-cubic, surges 1 -> 1.3 over 6f
  const bloomScale = interpolate(frame, [IMPACT, POP_END], [1, 1.3], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // fade (opacity): decoupled from the spread: stays at full brightness during the surge, then falls linearly to 0.35 over 20f
  const bloomFall = interpolate(frame, [POP_END, FALL_END], [1, 0.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // lingering halo eases to a 0.22 steady state over 15f
  const bloomSettle = interpolate(frame, [FALL_END, SETTLE_END], [0.35, 0.22], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bloomOpacity = frame < FALL_END ? bloomFall : bloomSettle;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: BG,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* small label, static throughout */}
      <div
        style={{
          position: 'absolute',
          top: 110,
          width: '100%',
          textAlign: 'center',
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: '0.35em',
          color: MID,
        }}
      >
        HALATION BLOOM
      </div>

      {/* halo layer: a copy of the text underneath, blur + brighten, conditionally mounted from the impact frame */}
      {frame >= IMPACT && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${bloomScale})`,
            opacity: bloomOpacity,
            filter: 'blur(22px) brightness(1.8)',
          }}
        >
          <TextBlock color={WHITE} />
        </div>
      )}

      {/* main text: crash-zoom hard stop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${textScale})`,
          opacity: textOpacity,
        }}
      >
        <TextBlock color={WHITE} />
      </div>
    </div>
  );
};
