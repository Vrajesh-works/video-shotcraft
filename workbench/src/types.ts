/** Project data model: Project -> Track -> Clip. All time values are in timeline frames (default 30fps). */

export const CUT_TRANSITION_KINDS = ["fade-black", "fade-white", "wipe-black"] as const;
export type CutTransitionKind = (typeof CUT_TRANSITION_KINDS)[number];

export interface CutTransition {
  fromClipId: string;
  kind: CutTransitionKind;
  /** Desired total frames across both sides of the seam; short clips limit the length that actually applies. */
  duration: number;
}

export interface ClipData {
  id: string;
  cardId: string;
  /** Start on the timeline (frames) */
  start: number;
  /** Length occupied on the timeline (frames); may be shorter or longer than the card original length (trim / freeze extension) */
  duration: number;
  /** Trim-in point: which frame of the card material to start playing from (source frames), controlling when the motion enters */
  inOffset: number;
  /** Speed ratio: for every timeline frame, source time advances by speed frames */
  speed: number;
  /** Layer opacity 0 to 1 */
  opacity: number;
  /** Whole-layer scale */
  scale: number;
  /** Layer offset (px, composition coordinates) */
  x: number;
  y: number;
  /** Card-specific property overrides (defaults come from the card schema) */
  props: Record<string, unknown>;
  /** Custom label shown on the track (defaults to the card name); shots and SFX from an imported film use it as their tag */
  label?: string;
  /** Only takes effect when it touches the specified previous visual clip on the same track. Old projects do not have this field. */
  transitionIn?: CutTransition;
}

export interface TrackData {
  id: string;
  name: string;
  hidden?: boolean;
  clips: ClipData[];
}

export interface ProjectData {
  /** Visual preset; absent means the manifest's default, preserving older JSON. */
  themeId?: string;
  themeColors?: Record<string, string>;
  name: string;
  fps: number;
  width: number;
  height: number;
  /** Stage background colour (background of the film AbsoluteFill; defaults to near black) */
  background?: string;
  /** Which film manifest it was imported from (manifest name + total); `?import=project` uses it to decide whether to re-import */
  source?: string;
  tracks: TrackData[];
}

let seq = 0;
export const uid = (prefix: string) =>
  `${prefix}_${Date.now().toString(36)}${(seq++).toString(36)}`;

/** Exact content end frame (end of the latest clip; used for film export, no slack) */
export const projectEndFrame = (project: ProjectData): number => {
  let end = 0;
  for (const t of project.tracks)
    for (const c of t.clips) end = Math.max(end, c.start + c.duration);
  return end;
};

/** Total project length (frames): latest clip end + 1s slack, at least 5s (for editing preview; converted at the project fps) */
export const projectDuration = (project: ProjectData): number =>
  Math.max(5 * project.fps, projectEndFrame(project) + project.fps);
