// Reusable avatar cut-in. Use it for intros, key takeaways, section turns and
// outros (20 to 30 percent of runtime). It owns its own layout for both 16:9
// and 9:16, because the presenter must stay large in either frame.
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import type {EpisodeStyle, Layout, MouthCue, ResolvedScene} from '../types';
import {CaptionRow} from '../components/CaptionRow';
import {Grid} from '../components/Grid';
import {FONT, MONO} from '../style/fonts';
import {colX, stageBackground} from '../style/tokens';
import {GlbAvatar} from './GlbAvatar';
import {ProceduralAvatar} from './ProceduralAvatar';

export interface AvatarSceneProps {
  scene: ResolvedScene;
  style: EpisodeStyle;
  layout: Layout;
  avatarSrc: string | null;
  rig?: 'auto' | 'oculus' | 'arkit';
  cues: MouthCue[];
  energy?: number[];
  energyHz?: number;
  series?: string;
}

const Presenter: React.FC<AvatarSceneProps & {width: number; height: number}> = ({
  width,
  height,
  scene,
  style,
  avatarSrc,
  rig,
  cues,
  energy,
  energyHz,
}) => {
  const {fps} = useVideoConfig();
  const timeOffset = scene.from / fps;
  const framing = scene.props.framing ?? 'bust';
  return (
    <ThreeCanvas width={width} height={height} style={{position: 'absolute', inset: 0}}>
      {avatarSrc ? (
        <GlbAvatar src={avatarSrc} cues={cues} rig={rig} framing={framing} energy={energy} energyHz={energyHz} timeOffset={timeOffset} />
      ) : (
        <ProceduralAvatar
          cues={cues}
          ink={style.page}
          signal={style.signal}
          paper={style.paper}
          grey={style.grey}
          framing={framing}
          energy={energy}
          energyHz={energyHz}
          timeOffset={timeOffset}
        />
      )}
    </ThreeCanvas>
  );
};

export const AvatarScene: React.FC<AvatarSceneProps> = (props) => {
  const {scene, style, layout, series} = props;
  const caption = scene.caption ?? '';

  if (layout === 'portrait') {
    // 1080x1920: label band, square presenter panel, large caption below.
    return (
      <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT}}>
        <Grid color={style.rule} width={1080} height={1920} />
        <div style={{position: 'absolute', left: 64, top: 96, right: 64, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 26, color: style.grey, textTransform: 'uppercase', letterSpacing: '0.05em'}}>
          <span>{series ?? ''}</span>
          <span style={{color: style.ink}}>{scene.chapter ?? ''}</span>
        </div>
        <div style={{position: 'absolute', left: 0, top: 170, width: 1080, height: 1080, background: style.paper}}>
          <div style={{position: 'absolute', left: 64, top: 0, width: 24, height: 96, background: style.signal}} />
          <Presenter {...props} width={1080} height={1080} />
        </div>
        {caption ? (
          <div style={{position: 'absolute', left: 64, top: 1320}}>
            <CaptionRow text={caption} style={style} size={68} width={952} />
          </div>
        ) : null}
      </AbsoluteFill>
    );
  }

  // 1920x1080: presenter panel on one side, caption flush left on the other.
  const side = scene.props.side === 'left' ? 'left' : 'right';
  const panelX = side === 'right' ? colX(6) - 12 : 0;
  const panelW = side === 'right' ? 1920 - panelX : colX(6) - 12;
  const textX = side === 'right' ? colX(0) : colX(6) + 12;
  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT}}>
      <Grid color={style.rule} />
      <div style={{position: 'absolute', left: panelX, top: 0, width: panelW, height: 1080, background: style.paper}}>
        <div style={{position: 'absolute', left: 0, top: 96, width: 16, height: 120, background: style.signal}} />
        <Presenter {...props} width={panelW} height={1080} />
      </div>
      <div style={{position: 'absolute', left: textX, top: 96, fontFamily: MONO, fontSize: 22, color: style.grey, textTransform: 'uppercase', letterSpacing: '0.05em'}}>
        {series ?? ''}
      </div>
      {caption ? (
        <div style={{position: 'absolute', left: textX, bottom: 120}}>
          <CaptionRow lead={scene.chapter} text={caption} style={style} size={60} width={colX(5) + 120 - colX(0)} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
