// B-style fly-through in the dark (dark-tunnel): the camera pushes the foreground out along the direction of motion -> glides through pure dark for a few frames ->
// the background grows toward the camera from depth, one take with no cut. The main transition for high-energy -> high-energy scene jumps.
// Reference implementation (real textures): scene A = the full projects-full project board (the ending section of the previous shot),
// in the 10f push-out the camera moves right (the foreground slides out of frame to the left in screen space); the dark section keeps faint gradients and dust specks so
// "still moving" is perceptible, not a pure-black dead stretch; scene B = the wbr-full weekly report page starting from scale ~0.6 + blur,
// 10f of scaling up and refocusing to enter. Exit and entry go the same way (camera pushes right -> scene B comes in from the right edge,
// also to the left in screen space), so the speed curve is continuous.
// Beats: 0-26 A hold -> 26-36 push-out (foreground moves left out of frame, the dark fades in from 32f to cover the tail,
// leaving no pure-black dead frames) -> 40-42 dark full -> 42-52 B scales up in -> 52-120 B hold (truly still).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';

export const DARKTUNNEL_DUR = 120;

// both scenes use the cards grid area as the viewing window; scene A top at y=180, scene B (wbr) top at y=0
const A_VIEW_Y = -180;
const A_W = 1920;

const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  // scene A push-out: 26->36, camera pushes right = foreground translates left out of frame in screen space.
  // The screen-space direction must match scene B (both go left): it was previously written as 0->+1920 (content going right),
  // which collided with scene B's +960->0 (going left) and read as two clips stuck together.
  const pushX = interpolate(frame, [26, 36], [0, -A_W], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.2, 1),
  });

  // dark: 32->40 goes 0->1 (entering the dark), 42->50 goes 1->0 (so scene B's arrival is visible).
  // The fade-in must cover the tail of A's push-out (by f34-35 scene A is mostly out of frame): starting only from f36
  // would first leak 2f of pure-black dead frames; not pure black: keep a faint gradient + dust specks so "still moving" is perceptible
  const tunnelVis = interpolate(frame, [32, 40, 42, 50], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.4, 0, 0.6, 1),
  });

  // scene B scales up toward the camera: 42->52, starting from scale 0.6 + blur and refocusing, while at the same time moving along
  // the same motion axis as A (X to the right): exit and entry go the same way, with continuous speed,
  // reading as "flying straight through the dark" and not as two scenes each moving on their own.
  const bIn = interpolate(frame, [42, 52], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1),
  });
  const bScale = 0.6 + 0.4 * bIn;
  const bBlur = (1 - bIn) * 12;
  // slides in from the right edge (+960->0), going left in screen space: the same direction as A's foreground leaving to the left,
  // so the camera is one take heading steadily right.
  const bShiftX = (1 - bIn) * 960;

  // dust specks: derived from deterministic indices (renders must be reproducible). The camera heads right all along,
  // world-fixed dust specks sweep past leftward in screen space: the drift direction must match both scenes
  const DUST = Array.from({ length: 4 }, (_, i) => ({
    x: 780 + i * 320,
    y: 300 + ((i * 137) % 480),
    drift: 6 + (i % 3) * 4, // px/frame, slow drift conveys "still moving"
  }));

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d0d10', overflow: 'hidden' }}>
      {/* scene A (push-out section) */}
      {frame < 42 ? (
        <div style={{ position: 'absolute', transform: `translateX(${pushX}px)` }}>
          <Img
            src={staticFile('legacy-textures/projects-full.png')}
            style={{ position: 'absolute', left: 0, top: A_VIEW_Y, width: A_W }}
          />
        </div>
      ) : null}

      {/* dark: faint gradient + dust specks, not a pure-black dead stretch */}
      {frame >= 32 && frame < 50 ? (
        <AbsoluteFill style={{ opacity: tunnelVis, pointerEvents: 'none' }}>
          <div
            style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(900px 500px at 50% 45%, rgba(40,42,50,0.9), rgba(12,12,16,1) 70%)',
            }}
          />
          {DUST.map((d, i) => (
            <div
              key={i}
              style={{
                position: 'absolute', left: d.x - frame * d.drift, top: d.y,
                width: 2, height: 2, borderRadius: '50%',
                background: 'rgba(120,125,140,0.35)',
              }}
            />
          ))}
        </AbsoluteFill>
      ) : null}

      {/* scene B: keeps sliding in rightward along A's motion axis (from the left edge) + scaling up toward the camera + refocusing */}
      {frame >= 42 ? (
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: 1920, height: 1080,
            transform: `translateX(${bShiftX}px) scale(${bScale})`, filter: `blur(${bBlur}px)`,
            transformOrigin: '50% 45%',
          }}
        >
          <Img
            src={staticFile('legacy-textures/wbr-full.png')}
            style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 }}
          />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const DarkTunnelTransition: React.FC = () => (
  <Scene />
);
