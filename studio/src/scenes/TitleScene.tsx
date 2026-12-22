// Chapter card: giant numeral beside a flush-left headline (extreme scale contrast).
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ClipText} from '../components/ClipText';
import {Grid} from '../components/Grid';
import {FONT, FONT_TIGHT, MONO} from '../style/fonts';
import {colX, snapEase, stageBackground} from '../style/tokens';
import type {StageSceneProps} from './types';

export const TitleScene: React.FC<StageSceneProps> = ({scene, style}) => {
  const frame = useCurrentFrame();
  const {kicker = '', headline = ''} = scene.props;
  const rise = interpolate(frame, [0, 16], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: snapEase});
  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT, color: style.ink}}>
      <Grid color={style.rule} />
      <div style={{position: 'absolute', left: colX(0) - 18, top: 40, overflow: 'hidden', height: 640}}>
        <div style={{fontFamily: FONT_TIGHT, fontSize: 620, fontWeight: 600, letterSpacing: '-0.06em', lineHeight: 1, color: style.signal, transform: `translateY(${rise * 100}%)`}}>
          {kicker}
        </div>
      </div>
      <div style={{position: 'absolute', left: colX(0), right: 96, bottom: 150}}>
        <div style={{height: 1, background: style.ink, marginBottom: 22, width: interpolate(frame, [4, 22], [0, 1728], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />
        <ClipText text={headline} delay={8} stagger={3} style={{fontSize: 112, fontWeight: 800, letterSpacing: '-0.035em', maxWidth: 1600}} />
      </div>
      <div style={{position: 'absolute', right: 96, top: 96, fontFamily: MONO, fontSize: 22, color: style.grey, textTransform: 'uppercase'}}>
        {scene.chapter ?? ''}
      </div>
    </AbsoluteFill>
  );
};
