// page-waterfall-wall: page waterfall wall. Slices of real page screenshots are arranged in 3 columns and scroll endlessly in opposite directions at different speeds on a wall tilted back,
// while the outer camera pushes in slowly, giving an overview of "so much content it never stops flowing".
// Texture layer (revision):
// - Footage uses only card-level slices (card1-10, no reuse between columns); the full-page blank screenshot projects-empty that was previously mixed in and
//   the thin 2032x88 search-bar slice read as blank cards / stray strips on the wall, and have been removed
// - 3 columns at 420px column width, with the whole wall kept inside the frame (the original 560 column width x 1.2 had the side columns cut in half by the frame, and the left/right column text was badly skewed by perspective)
// - Wall magnification and slow push now use CSS zoom (layout-level scaling), so slice text is rasterized at display size (Q2) and no longer goes soft from upscaling
// - The solid #101014 + solid-color gradient mask is replaced by: a cool-toned dark-field soft-light ground (a faint indigo afterglow behind the wall) + top/bottom feathering
//   (gradients take the actual colors of the ground's top and bottom edges) + slight darkening of the far top (aerial perspective) + vignette + grain
// - Slice cards get a hairline and a top-lit edge, and the shadow becomes two layers (contact shadow + ambient shadow)
// Footage paths are read uniformly from textures/live/ (consistent with the workbench / template public folder).
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Backdrop, Grain } from '../../_fixtures/Polish';
import { VerticalTicker, TickerColumn } from './VerticalTicker';

export const PAGE_WATERFALL_WALL_DURATION = 150; // 5s (endless loop body, trim per section as needed)

const BG = '#0d0e13';
const ZOOM = 1.2; // base value that compensates for perspective shrink (recipe scale 1.2)
const PUSH = 0.06; // camera slow push 1->1.06

const shot = (file: string) => (
  <div
    style={{
      position: 'relative',
      borderRadius: 20,
      overflow: 'hidden',
      background: '#fefcf9',
      boxShadow: '0 2px 4px rgba(0,0,0,0.35), 0 22px 48px -12px rgba(0,0,0,0.6)',
    }}
  >
    <Img src={staticFile(`textures/live/${file}`)} style={{ width: '100%', display: 'block' }} />
    {/* Hairline + top-lit edge (clipped inside the rounded corners) */}
    <div
      style={{
        position: 'absolute', inset: 0, borderRadius: 20, pointerEvents: 'none',
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.10), inset 0 1px 0 rgba(255,255,255,0.9)',
      }}
    />
  </div>
);

// 3 columns in opposite directions at different speeds (recipe card parameters: loop 12/9/14s, middle column reversed); 10 card slices distributed 4/3/3, no reuse between columns
export const buildColumns = (loops: [number, number, number]): TickerColumn[] => [
  {
    items: ['card1.png', 'card2.png', 'card3.png', 'card10.png'].map(shot),
    durationInSeconds: loops[0],
    direction: -1,
  },
  {
    items: ['card4.png', 'card5.png', 'card6.png'].map(shot),
    durationInSeconds: loops[1],
    direction: 1,
  },
  {
    items: ['card7.png', 'card8.png', 'card9.png'].map(shot),
    durationInSeconds: loops[2],
    direction: -1,
  },
];

// Top/bottom feathering: gradient colors take the actual colors of the dark-field ground at the top / bottom edges (longer feather at the far top), rows ease in and out softly
const FADE_TOP = 'linear-gradient(to bottom, #111319 0%, rgba(17,19,25,0.85) 10%, rgba(17,19,25,0) 30%)';
const FADE_BOTTOM = 'linear-gradient(to top, #08090c 0%, rgba(8,9,12,0.8) 8%, rgba(8,9,12,0) 22%)';

const Wall: React.FC<{ loops: [number, number, number]; zoom: number }> = ({ loops, zoom }) => (
  <AbsoluteFill>
    {/* zoom lays out and rasterizes the wall at display size; inside, a css canvas 1920/zoom wide centers the 3 columns */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920 / zoom, height: 1080 / zoom, zoom }}>
      <VerticalTicker columns={buildColumns(loops)} backgroundColor="transparent" maskHeight={0} scale={1} columnWidth={420} gap={26} />
    </div>
    {/* Aerial perspective: the far end of the wall (upper part of the frame) is slightly darkened */}
    <AbsoluteFill style={{ background: 'linear-gradient(to bottom, rgba(13,14,19,0.5) 0%, rgba(13,14,19,0) 50%)', pointerEvents: 'none' }} />
    <AbsoluteFill style={{ background: FADE_TOP, pointerEvents: 'none' }} />
    <AbsoluteFill style={{ background: FADE_BOTTOM, pointerEvents: 'none' }} />
  </AbsoluteFill>
);

export const PageWaterfallWall: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // The camera slow push rides on the outer layer: the wall itself loops, the camera moves one way (linear across the whole shot, as the recipe defines)
  const push = interpolate(frame, [0, durationInFrames], [1, 1 + PUSH], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Backdrop tone="dark" light={{ x: 0.5, y: 0.42 }} accent="#5b63d3" grain={0} vignette={0} />
      <Wall loops={[12, 9, 14]} zoom={ZOOM * push} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 70% at 50% 50%, rgba(5,6,10,0) 55%, rgba(5,6,10,0.55) 100%)', pointerEvents: 'none' }} />
      <Grain opacity={0.08} blend="soft-light" />
    </AbsoluteFill>
  );
};

// For seam self-check: short loop (3s = 90f), no camera push, f0 and f90 should be pixel-identical
export const SeamTest: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BG }}>
    <Wall loops={[3, 3, 3]} zoom={ZOOM} />
  </AbsoluteFill>
);
