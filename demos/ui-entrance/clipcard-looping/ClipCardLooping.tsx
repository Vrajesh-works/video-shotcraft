// clipcard-looping: ClipCard crossfade-loop regression card
// Covers the three edge scenarios called out in the maintainer review:
//   1) Unmuted (muted=false) crossfade loop: the outgoing and incoming layers fade their volume in complement,
//      so two full-volume audio tracks are not stacked in the overlap;
//   2) startFrom>0 combined with loop: effective loop stride = loopDurationInFrames - startFrom,
//      otherwise each layer starts at startFrom but steps by the full length and freezes at the tail of the footage;
//   3) A short Sequence nested in a long Composition: the layer count is computed from the shot duration (durationInFrames prop),
//      not the total Composition duration, so no layers are generated that will never be seen.
//
// Footage: ClipCard's src is a real mp4 under public/. Before rendering this demo, put a
// short video at the project's public/clips/clipcard-demo.mp4 (30fps, square recommended).
// All three scenarios share the same footage but are driven by different parameters, to make side-by-side playback easy.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { ClipCard } from '../../../assets/lib/ClipCard';

export const CLIPCARD_LOOPING_DURATION = 120; // 4s @30fps
const CLIP = 'clips/clipcard-demo.mp4';

export const ClipCardLooping: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: '#0b0b0f',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 36,
      }}
    >
      {/* Scenario 1: muted=false + loop: volumes fade in complement, no doubled audio layers */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <ClipCard
          src={CLIP}
          muted={false}
          loopDurationInFrames={60}
          loopCrossfadeInFrames={10}
          durationInFrames={120}
          size={200}
          caption="muted=false · loop"
          captionSize={11}
        />
        {/* Scenario 2: startFrom=12 + loop: effective stride 60-12=48 */}
        <ClipCard
          src={CLIP}
          muted
          startFrom={12}
          loopDurationInFrames={60}
          loopCrossfadeInFrames={10}
          durationInFrames={120}
          size={200}
          caption="startFrom=12 · loop"
          captionSize={11}
        />
      </div>

      {/* Scenario 3: short Sequence (120f) nested in a long Composition (durationInFrames not passed,
          layer count would be computed from the composition duration in useVideoConfig -> durationInFrames must be passed explicitly;
          here a Sequence wrapper simulates the "short shot in a long project" structure) */}
      <Sequence name="short-shot" from={0} durationInFrames={120} layout="none">
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <ClipCard
            src={CLIP}
            muted
            loopDurationInFrames={45}
            loopCrossfadeInFrames={8}
            durationInFrames={120}
            size={200}
            caption="45f clip · 120f shot"
            captionSize={11}
          />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
