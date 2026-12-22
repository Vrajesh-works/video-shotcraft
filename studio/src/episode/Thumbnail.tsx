// 1280x720 thumbnail from the storyboard's thumbnail brief: giant headline,
// one accent word in the signal colour, presenter on the right when the episode has one.
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill} from 'remotion';
import {GlbAvatar} from '../avatar/GlbAvatar';
import {ProceduralAvatar} from '../avatar/ProceduralAvatar';
import {FONT, MONO} from '../style/fonts';
import {resolveStyle, stageBackground} from '../style/tokens';
import type {EpisodeProps, MouthCue} from '../types';

const SMILE: MouthCue[] = [{start: 0, end: 3600, value: 'C'}];

export const Thumbnail: React.FC<EpisodeProps> = (props) => {
  const style = resolveStyle(props.style);
  const thumb = props.thumbnail ?? {headline: props.title};
  const norm = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const accent = thumb.accentWord ? norm(thumb.accentWord) : undefined;
  // The presenter only appears when the episode itself uses one.
  const hasPresenter = props.scenes.some((sc) => sc.type === 'avatar');
  const words = thumb.headline.split(/\s+/);
  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT}}>
      {hasPresenter ? (
      <div style={{position: 'absolute', right: 0, top: 0, width: 560, height: 720, background: style.paper}}>
        <ThreeCanvas width={560} height={720} style={{position: 'absolute', inset: 0}}>
          {props.avatar.src ? (
            <GlbAvatar src={props.avatar.src} cues={SMILE} rig={props.avatar.rig} framing="close" timeOffset={0} />
          ) : (
            <ProceduralAvatar cues={SMILE} ink={style.page} signal={style.signal} paper={style.paper} grey={style.grey} framing="close" timeOffset={0.3} />
          )}
        </ThreeCanvas>
      </div>
      ) : null}
      <div style={{position: 'absolute', left: 56, top: 48, width: 24, height: 120, background: style.signal}} />
      {thumb.kicker ? (
        <div style={{position: 'absolute', left: 104, top: 52, fontFamily: MONO, fontSize: 30, color: style.grey, textTransform: 'uppercase'}}>{thumb.kicker}</div>
      ) : null}
      <div style={{position: 'absolute', left: 56, bottom: 56, width: hasPresenter ? 700 : 1100, fontSize: hasPresenter ? 104 : 150, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 0.98, color: style.ink}}>
        {words.map((w, i) => (
          <span key={i} style={{color: accent && norm(w) === accent ? style.signal : undefined}}>
            {w}{' '}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
