// Shapes of the data that flows from an episode folder into Remotion.
//
// episodes/<slug>/storyboard.json   (authored by Claude, human readable)
//        |  scripts/build_timeline.py  (+ audio-map.json, mouth-cues.json, clips)
//        v
// studio/public/episode/props.json  (resolved frames, passed with --props)
//
// Every composition reads only EpisodeProps, so 16:9 and 9:16 come from the
// exact same data and the exact same cleaned audio.

export type SceneType =
  | 'avatar'
  | 'title'
  | 'bullets'
  | 'diagram'
  | 'stat'
  | 'quote'
  | 'statement'
  | 'manim'
  | 'media';

export type Layout = 'landscape' | 'portrait';

export interface MouthCue {
  start: number; // seconds
  end: number; // seconds
  value: string; // Rhubarb shape: A B C D E F G H X
}

export interface DiagramNode {
  id: string;
  label: string;
  x: number; // 0..1 across the stage
  y: number; // 0..1 down the stage
  w?: number; // px on the 1920x1080 stage, default 300
  h?: number; // px, default 120
  accent?: boolean; // the one signal-coloured element
  sub?: string; // small technical note under the label
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  accent?: boolean;
}

export interface SceneProps {
  // title
  kicker?: string;
  headline?: string;
  // bullets
  heading?: string;
  items?: string[];
  // diagram
  nodes?: DiagramNode[];
  edges?: DiagramEdge[];
  steps?: string[][]; // ids of nodes / edges ("a->b") revealed per step
  // stat
  value?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label?: string;
  // statement
  text?: string;
  accent?: string;
  // quote
  quote?: string;
  attribution?: string;
  // manim / media
  src?: string; // path relative to public/ (filled in by build_timeline.py)
  fit?: 'contain' | 'cover';
  // avatar
  framing?: 'close' | 'bust' | 'wide';
  side?: 'left' | 'right' | 'center';
  [key: string]: unknown;
}

export interface ResolvedScene {
  id: string;
  type: SceneType;
  from: number; // frame
  durationInFrames: number;
  chapter?: string;
  caption?: string;
  props: SceneProps;
}

export interface EpisodeStyle {
  paper: string;
  page: string;
  ink: string;
  grey: string;
  rule: string;
  signal: string;
  onSignal: string; // text colour on signal fills
}

export interface EpisodeProps {
  [key: string]: unknown;
  fps: number;
  durationInFrames: number;
  title: string;
  series?: string;
  style?: Partial<EpisodeStyle>;
  audio: {voice: string | null; sfx?: {src: string; frame: number; volume?: number}[]};
  avatar: {src: string | null; rig?: 'auto' | 'oculus' | 'arkit'};
  scenes: ResolvedScene[];
  mouthCues: MouthCue[];
  energy?: number[]; // 0..1 loudness envelope at energyHz
  energyHz?: number;
  thumbnail?: {headline: string; kicker?: string; accentWord?: string};
}
