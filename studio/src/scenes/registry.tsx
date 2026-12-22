import type {SceneType} from '../types';
import {BulletsScene} from './BulletsScene';
import {DiagramScene} from './DiagramScene';
import {MediaScene} from './MediaScene';
import {QuoteScene} from './QuoteScene';
import {StatScene} from './StatScene';
import {StatementScene} from './StatementScene';
import {TitleScene} from './TitleScene';
import type {StageSceneProps} from './types';

// Add a new scene type here and in studio/src/types.ts, then document it in
// .claude/skills/vmotion-episode/SKILL.md so future episodes can use it.
export const STAGE_SCENES: Record<Exclude<SceneType, 'avatar'>, React.FC<StageSceneProps>> = {
  title: TitleScene,
  bullets: BulletsScene,
  diagram: DiagramScene,
  stat: StatScene,
  quote: QuoteScene,
  statement: StatementScene,
  manim: MediaScene,
  media: MediaScene,
};
