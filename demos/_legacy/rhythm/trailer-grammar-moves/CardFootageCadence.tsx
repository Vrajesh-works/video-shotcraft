// card-footage-cadence: title cards interleaved with footage
// UI shots <-> black-background title cards, like a conversation passing back and forth: 0-14f UI A slow push -> hard cut 8f title card SHIP ->
// hard cut 12f UI B 1.6x crop with slow drift -> 8f title card FASTER -> 10f UI A 2x crop ->
// 10f title card TODAY (underlined) -> 62f hard cut to the ending full view, frozen.
// All UI segments carry slight motion (push/drift); title card segments are completely still apart from the landing shrink (1.05->1, out-cubic).
// The motion <-> stillness contrast is the technique itself. Every switch has zero transition (conditional mount, no crossfade).
// Ending: 62-105f a gentle push finishes, 105-150f fully still for 45f >= 40f. Frame-deterministic, no randomness.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { FakeDashboard } from '../../_fixtures/Fixtures';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// white-on-black title card: landing shrink 1.05->1 (out-cubic, done within the first 5f of the segment), everything else fully still
const TitleCard: React.FC<{ text: string; local: number; underline?: boolean }> = ({
  text,
  local,
  underline = false,
}) => {
  const scale = interpolate(local, [0, 5], [1.05, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill
      style={{ background: '#0d0d0d', alignItems: 'center', justifyContent: 'center' }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 26,
        }}
      >
        <div
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 800,
            fontSize: 170,
            color: '#ffffff',
            letterSpacing: 2,
            lineHeight: 1,
          }}
        >
          {text}
        </div>
        {underline && (
          <div style={{ width: 560, height: 14, background: '#ffffff', borderRadius: 7 }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

// UI shot: wrapped in a transform for the slow push/drift, hard cuts guaranteed by the outer conditional mount
const UiShot: React.FC<{
  variant: 'A' | 'B';
  transform: string;
  origin?: string;
}> = ({ variant, transform, origin = '50% 50%' }) => (
  <AbsoluteFill style={{ overflow: 'hidden', background: '#ececea' }}>
    <div style={{ width: 1920, height: 1080, transform, transformOrigin: origin }}>
      <FakeDashboard variant={variant} />
    </div>
  </AbsoluteFill>
);

export const CardFootageCadence: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Segments: cut points 14 / 22 / 34 / 42 / 52 / 62, total length 150 ----

  // Segment 1, 0-14f: UI A full view slow push 1.0->1.08
  if (frame < 14) {
    const s = interpolate(frame, [0, 14], [1, 1.08], CLAMP);
    return <UiShot variant="A" transform={`scale(${s})`} />;
  }

  // Segment 2, 14-22f: title card SHIP
  if (frame < 22) {
    return <TitleCard text="SHIP" local={frame - 14} />;
  }

  // Segment 3, 22-34f: UI B 1.6x crop + slow horizontal drift (120px content shift, ~192px on screen).
  // origin shifted left so the list row icons enter frame and it reads as UI (tuned after QA: 50%->35%)
  if (frame < 34) {
    const tx = interpolate(frame - 22, [0, 12], [60, -60], CLAMP);
    return (
      <UiShot variant="B" transform={`scale(1.6) translateX(${tx}px)`} origin="35% 50%" />
    );
  }

  // Segment 4, 34-42f: title card FASTER
  if (frame < 42) {
    return <TitleCard text="FASTER" local={frame - 34} />;
  }

  // Segment 5, 42-52f: UI A, another 2x crop (top-left card area) + continued slow push 2.0->2.14
  if (frame < 52) {
    const s = interpolate(frame - 42, [0, 10], [2, 2.14], CLAMP);
    return <UiShot variant="A" transform={`scale(${s})`} origin="32% 30%" />;
  }

  // Segment 6, 52-62f: title card TODAY + underline
  if (frame < 62) {
    return <TitleCard text="TODAY" local={frame - 52} underline />;
  }

  // Segment 7, 62-150f: ending full-view UI frozen. 62-105f a very slow push finishes (out-cubic),
  // after 105f the transform value is constant at 1.02, 105-150f fully still for 45f.
  const s = interpolate(frame, [62, 105], [1, 1.02], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  return <UiShot variant="B" transform={`scale(${s})`} />;
};
