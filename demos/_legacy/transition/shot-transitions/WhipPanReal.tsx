// E-style basic whip-pan: a real whole-page frozen texture (demos/_textures/).
// World: the top section of projects-full (scene A) and the bottom section of the same page (scene B) side by side horizontally
// (simulating a "handoff between feature sections"), the camera whips 2880px in 8f (peak ~540px/f),
// blur wraps only the whip section. Beats: 0-35 A hold -> 35-43 whip (blur) -> 43-120 B hold (truly still).
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';

export const WHIPPAN_DUR = 120;

const SWING = 2880; // 1.5 screens
// the viewing windows both target the cards grid area (from y~247 in page space), viewport top at y=180
const VIEW_Y = -180;

const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const dx = interpolate(frame, [35, 43], [0, SWING], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.6, 0, 0.4, 1),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: '#f9f6f1', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', transform: `translateX(${-dx}px)` }}>
        {/* scene A: the full project board */}
        <Img
          src={staticFile('legacy-textures/projects-full.png')}
          style={{ position: 'absolute', left: 0, top: VIEW_Y, width: 1920 }}
        />
        {/* gap: an empty paper-colored stretch of 960px, flashes by mid-whip, fully blurred */}
        {/* scene B: the bottom section of the same page (PERCEPTION & SENSING area), the scene change is recognizable and the content is full */}
        <Img
          src={staticFile('legacy-textures/projects-full.png')}
          style={{ position: 'absolute', left: SWING, top: -666, width: 1920 }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const WhipPanReal: React.FC = () => (
  // peak ~540px/f: samples are matched to "echo spacing <= glyph height", 20 samples give a continuous smear
  <CameraMotionBlur shutterAngle={200} samples={20}>
    <Scene />
  </CameraMotionBlur>
);
