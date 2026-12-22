// 9:16 stacking: label band, the full 16:9 stage scaled to the frame width
// (nothing cropped), and a large caption underneath for phone reading.
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {stageBackground} from '../style/tokens';
import {CaptionRow} from '../components/CaptionRow';
import {ClipText} from '../components/ClipText';
import {Grid} from '../components/Grid';
import {FONT, MONO} from '../style/fonts';
import type {EpisodeStyle, ResolvedScene} from '../types';

const W = 1080;
const STAGE_SCALE = W / 1920;
const STAGE_H = 1080 * STAGE_SCALE; // 607.5
const STAGE_TOP = 470;

export const VerticalFrame: React.FC<{
  scene: ResolvedScene;
  style: EpisodeStyle;
  series?: string;
  children: React.ReactNode;
}> = ({scene, style, series, children}) => {
  const p = scene.props;
  const caption = scene.caption ?? p.headline ?? p.heading ?? p.label ?? p.attribution ?? '';
  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT, color: style.ink}}>
      <Grid color={style.rule} width={1080} height={1920} />
      <div style={{position: 'absolute', left: 64, top: 96, fontFamily: MONO, fontSize: 26, color: style.grey, textTransform: 'uppercase', letterSpacing: '0.05em'}}>
        {series ?? ''}
      </div>
      {scene.chapter ? (
        <div style={{position: 'absolute', left: 64, top: 170, width: 952}}>
          <ClipText text={scene.chapter} style={{fontSize: 92, fontWeight: 800, letterSpacing: '-0.035em'}} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: STAGE_TOP, width: W, height: STAGE_H, overflow: 'hidden', borderTop: `1px solid ${style.ink}`, borderBottom: `1px solid ${style.ink}`}}>
        <div style={{width: 1920, height: 1080, transform: `scale(${STAGE_SCALE})`, transformOrigin: '0 0', position: 'relative'}}>{children}</div>
      </div>
      {caption ? (
        <div style={{position: 'absolute', left: 64, top: STAGE_TOP + STAGE_H + 90}}>
          <CaptionRow text={caption} style={style} size={64} width={952} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Thin episode progress rule along the bottom edge of the vertical cut.
export const ProgressRule: React.FC<{color: string}> = ({color}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return <div style={{position: 'absolute', left: 0, bottom: 0, height: 10, width: `${(frame / Math.max(1, durationInFrames - 1)) * 100}%`, background: color}} />;
};
