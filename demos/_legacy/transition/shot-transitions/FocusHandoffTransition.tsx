// C-style focus relay (focus-handoff): the foreground slides out of the focal plane (blur deepens) while the background refocuses
// in the opposite direction, with focus acting as the edit point. A segment transition for block -> block within one page / touring a long document page.
// Reference implementation (real textures): A and B both come from **the same** projects-full long page: scene A targets
// the upper grid area (cards, from y~180), scene B targets **the lower half of the same page** (the
// Perception & Sensing / Research Infra blocks, from y~900), simulating "touring one long page, blocks relaying".
// Beats: 0-24 A hold -> 24-40 A fades out + blur 0->8px and pushes out, while 26-42 B goes from 8px->0
// refocusing + fading in + sliding in the opposite direction (start 2f apart: starting on the same frame reads as the whole screen going blurry); within the crossover
// window the two scenes trade focus -> 42-120 B hold (truly still). Establish the shallow depth-of-field language first, then use it.
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';

export const FOCUSHANDOFF_DUR = 120;

const PAGE_H = 1746; // CSS height of projects-full (layout.projects.pageH)
// scene A viewing window: targets the upper grid area (viewport top at page y=180)
const A_VIEW_Y = -180;
// scene B viewing window: the lower half of the same page (viewport top at page y=900, showing
// the Perception & Sensing / Research Infra blocks), viewport bottom does not exceed the page bottom
const B_VIEW_Y = -900;

const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  // scene A: 24->40 fades out + blur deepens + slight push out (the foreground slides out of the focal plane)
  const aOut = interpolate(frame, [24, 40], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.45, 0, 0.3, 1),
  });
  const aBlur = aOut * 8;
  const aDrift = aOut * 60; // slight leftward shift, reads as "sliding out" and not fading in place

  // scene B: 26->42 refocus entrance (start 2f apart), 8px->0 + fade in + slide in the opposite direction
  const bIn = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1),
  });
  const bBlur = (1 - bIn) * 8;
  const bDrift = (1 - bIn) * -50; // opposite direction (slides in from the right)

  return (
    <AbsoluteFill style={{ backgroundColor: '#faf7f2', overflow: 'hidden' }}>
      {/* scene A: the upper half of the same page (grid area) */}
      <div style={{ position: 'absolute', opacity: 1 - aOut, filter: `blur(${aBlur}px)`, transform: `translateX(${-aDrift}px)` }}>
        <Img
          src={staticFile('legacy-textures/projects-full.png')}
          style={{ position: 'absolute', left: 0, top: A_VIEW_Y, width: 1920, height: PAGE_H }}
        />
      </div>

      {/* scene B (upper layer): the lower half of the same page (sections area), refocusing within the crossover window */}
      <div style={{ position: 'absolute', opacity: bIn, filter: `blur(${bBlur}px)`, transform: `translateX(${bDrift}px)` }}>
        <Img
          src={staticFile('legacy-textures/projects-full.png')}
          style={{ position: 'absolute', left: 0, top: B_VIEW_Y, width: 1920, height: PAGE_H }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const FocusHandoffTransition: React.FC = () => (
  <Scene />
);
