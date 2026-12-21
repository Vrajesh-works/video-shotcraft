import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import type { ProjectData } from "../types";
import { CARDS, isVisualClip } from "../cards/registry";
import { cutPaintAtFrame, cutPhases } from "../cutTransitions";
import type { ClipCutPhase } from "../cutTransitions";
import { MANIFEST } from '../cards/projectCards';
import { themedProps, themedBackground } from '../theme';

/** Time remap: clip-local frame -> card source frame (inOffset + f * speed).
 *  Every card is a pure function of frame (tweens are all clamped), so speed changes, trimming and holding past the end are all safe.
 *  With no speed change and no trim it passes straight through without Freeze, because cards containing Audio/Video need native playback (Freeze would cut the sound). */
const TimeRemap: React.FC<{
  inOffset: number;
  speed: number;
  children: React.ReactNode;
}> = ({ inOffset, speed, children }) => {
  const frame = useCurrentFrame();
  if (speed === 1 && inOffset === 0) return <>{children}</>;
  return <Freeze frame={Math.max(0, inOffset + frame * speed)}>{children}</Freeze>;
};

const ClipWithCut: React.FC<{
  phases: readonly ClipCutPhase[];
  style: React.CSSProperties;
  children: React.ReactNode;
}> = ({ phases, style, children }) => {
  const frame = useCurrentFrame();
  const filterId = React.useId();
  const paint = cutPaintAtFrame(phases, frame);
  const wipe = paint?.wipe;
  return (
    <>
      {wipe && (
        <svg aria-hidden width={0} height={0} style={{ position: "absolute" }}>
          <defs>
            <filter id={filterId} x={-0.5} y={-0.5} width={2} height={2}
              primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
              {/* Split the clip into disjoint regions; replace RGB with black in the wipe
                  region but keep SourceAlpha. Adding the regions restores the original alpha. */}
              <feFlood y={-0.5} height={2} floodColor="#000" result="region"
                x={wipe.entering ? wipe.edge : -0.5}
                width={wipe.entering ? 1.5 - wipe.edge : wipe.edge + 0.5} />
              <feComposite in="SourceGraphic" in2="region" operator="out" result="outside" />
              <feComposite in="region" in2="SourceAlpha" operator="in" result="inside" />
              <feComposite in="outside" in2="inside" operator="arithmetic" k2={1} k3={1} />
            </filter>
          </defs>
        </svg>
      )}
      <AbsoluteFill style={{ ...style, filter: wipe ? `url("#${filterId}")` : paint?.filter }}>
        {children}
      </AbsoluteFill>
    </>
  );
};

export const MainComposition: React.FC<{ project: ProjectData }> = ({ project }) => {
  // In the UI tracks[0] is the top track, so it renders last (on top)
  const ordered = [...project.tracks].reverse().filter((track) => !track.hidden);
  return (
    <AbsoluteFill style={{ background: themedBackground(project, MANIFEST) ?? "#0e0e10" }}>
      {ordered.flatMap((track) => {
        const phases = cutPhases(track, isVisualClip);
        return track.clips.map((clip) => {
          const card = CARDS[clip.cardId];
          if (!card) return null;
          const Comp = card.component;
          const duration = Math.max(1, Math.round(clip.duration));
          const props: Record<string, unknown> = themedProps(MANIFEST, card, project.themeId, clip.props, project.themeColors);
          // Film components compute their fade-out from `duration`/`dur`: inject the clip source length so the fade moves when the clip is stretched or trimmed
          if (card.durationProp)
            props[card.durationProp] = Math.max(1, Math.round(clip.inOffset + duration * clip.speed));
          // Audio card: trim and speed are handled inside the card by <Audio trimBefore playbackRate>,
          // it cannot be wrapped in Freeze (that kills native playback) and needs no layer wrapper
          if (card.kind === "audio") {
            return (
              <Sequence key={clip.id} from={clip.start} durationInFrames={duration}>
                <Comp {...props} inOffset={clip.inOffset} speed={clip.speed} />
              </Sequence>
            );
          }
          const style = {
            opacity: clip.opacity,
            transform: `translate(${clip.x}px, ${clip.y}px) scale(${clip.scale})`,
          };
          const content = card.kind === "video" ? (
            // Video card: like the audio card it uses the native playback path, and keeps the layer wrapper
            <Comp {...props} inOffset={clip.inOffset} speed={clip.speed} />
          ) : (
            <TimeRemap inOffset={clip.inOffset} speed={clip.speed}>
              <Comp {...props} />
            </TimeRemap>
          );
          const clipPhases = phases.get(clip.id);
          return (
            <Sequence key={clip.id} from={clip.start} durationInFrames={duration}>
              {clipPhases ? (
                <ClipWithCut style={style} phases={clipPhases}>{content}</ClipWithCut>
              ) : (
                <AbsoluteFill style={style}>{content}</AbsoluteFill>
              )}
            </Sequence>
          );
        });
      })}
    </AbsoluteFill>
  );
};
