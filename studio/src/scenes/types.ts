import type {EpisodeStyle, ResolvedScene} from '../types';

// Motion scenes draw on a fixed 1920x1080 stage. The Episode composition fits
// that stage into 16:9 directly and into 9:16 inside a stacked frame, so a
// scene never needs to know which aspect it ends up in and is never cropped.
export interface StageSceneProps {
  scene: ResolvedScene;
  style: EpisodeStyle;
}
