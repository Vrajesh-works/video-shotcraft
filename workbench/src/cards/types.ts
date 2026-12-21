import type React from "react";

/** Property panel control descriptors: a card uses these to declare which properties can be tuned */
export type PropField =
  | { type: "text"; key: string; label: string; default: string }
  | { type: "textarea"; key: string; label: string; default: string }
  | {
      type: "number";
      key: string;
      label: string;
      default: number;
      min?: number;
      max?: number;
      step?: number;
      /** display unit, such as "s" / "px" */
      unit?: string;
    }
  | {
      type: "slider";
      key: string;
      label: string;
      default: number;
      min: number;
      max: number;
      step: number;
      unit?: string;
    }
  | { type: "color"; key: string; label: string; default: string }
  | {
      type: "select";
      key: string;
      label: string;
      default: string;
      options: { value: string; label: string }[];
    }
  | { type: "boolean"; key: string; label: string; default: boolean };

export interface CardDef {
  themeKey?: string;
  id: string;
  /** Display name (plain English; project data stores this text as written) */
  name: string;
  category: string;
  /** "audio"/"video": media cards are not wrapped in TimeRemap (Freeze would kill native playback);
   *  trim and speed arrive through props and are implemented inside the card with trimBefore/playbackRate;
   *  video keeps the layer wrapper (opacity/scale/offset), audio has no visuals */
  kind?: "visual" | "audio" | "video";
  /** Original card length (frames at sourceFps): the default length of a new clip */
  durationInFrames: number;
  /** Card authoring frame rate: durationInFrames and the in-card timing both use it. Defaults to CARD_FPS (demo / native cards);
   *  film unit cards use the fps of the film manifest */
  sourceFps?: number;
  /** Timing semantics (default "frames"):
   *  - "frames": the component is authored frame by frame at sourceFps; when the project fps differs, the clip length is converted and the speed is inverted so playback speed does not change
   *  - "realtime": media (video / audio / still images) runs on the wall clock; durationInFrames is only the default length at 30fps,
   *    so the length is converted and the speed is untouched (inOffset / speed map straight to trimBefore / playbackRate) */
  timing?: "frames" | "realtime";
  /** Card design canvas (default 1920x1080; library and Studio previews build their composition from it) */
  width?: number;
  height?: number;
  component: React.ComponentType<Record<string, unknown>>;
  schema: PropField[];
  /** Library colour tag */
  accent?: string;
  /** Inject the clip source length (frames) into this prop. Film components that compute fade-outs from `duration`/`dur`
   *  then move the fade when a clip is stretched or trimmed, instead of freezing it at the original length */
  durationProp?: string;
  /** One-line description (library tooltip) */
  summary?: string;
}

/** The card library (demo / native cards) is authored at 30fps: durationInFrames and internal timing both follow it.
 *  When the project fps differs, store.addClip converts the clip length through clipDefaultsFor and inverts the speed so playback speed does not change */
export const CARD_FPS = 30;

/** Card authoring frame rate (defaults to CARD_FPS) */
export const cardFps = (card: CardDef) => card.sourceFps ?? CARD_FPS;

/** Source length of a card at the project fps (frames): a realtime card converts its 30fps default length to project frames;
 *  the source frames of a frames card are its own frames (speed expresses the change) */
export const sourceLength = (card: CardDef, projectFps: number) =>
  card.timing === "realtime"
    ? Math.max(2, Math.round((card.durationInFrames * projectFps) / cardFps(card)))
    : card.durationInFrames;

/** Frame rate that clip.inOffset is measured in: for frames cards the trim-in point is a **card source frame** (Freeze frame = inOffset + f*speed;
 *  dragging the timeline left edge or splitting also converts through speed into source frames); for realtime media cards it is trimBefore directly (project frames).
 *  Converting it to seconds in the property panel or timeline badge must divide by this rate, otherwise display and input are wrong whenever card fps differs from project fps */
export const inOffsetFps = (card: CardDef | undefined, projectFps: number) =>
  !card || card.timing === "realtime" ? projectFps : cardFps(card);

/** Default length / speed of a new clip: `sourceFrames` (default: the card original length) is counted at the card frame rate.
 *  frames card: length x (project fps / card fps), speed = card fps / project fps, so the wall-clock pace of in-card frame animation is unchanged
 *  (note that Freeze does not change useVideoConfig().fps; if a card times things in seconds with spring({fps}) or similar, the pace still drifts with the project fps,
 *  and the property panel warns about it); realtime card: length is converted, speed is always 1 */
export const clipDefaultsFor = (card: CardDef, projectFps: number, sourceFrames = card.durationInFrames) => {
  const scale = projectFps / cardFps(card);
  const realtime = card.timing === "realtime";
  return {
    duration: Math.max(2, Math.round(sourceFrames * scale)),
    speed: realtime || scale === 1 ? 1 : 1 / scale,
  };
};

export const defaultsOf = (card: CardDef): Record<string, unknown> =>
  Object.fromEntries(card.schema.map((f) => [f.key, f.default]));

export const cardSize = (card: CardDef) => ({
  width: card.width ?? 1920,
  height: card.height ?? 1080,
});
