import {AbsoluteFill} from 'remotion';
import {ClipText} from '../components/ClipText';
import {Grid} from '../components/Grid';
import {FONT, MONO} from '../style/fonts';
import {colX, stageBackground} from '../style/tokens';
import type {StageSceneProps} from './types';

export const QuoteScene: React.FC<StageSceneProps> = ({scene, style}) => {
  const {quote = '', attribution = ''} = scene.props;
  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT, color: style.ink}}>
      <Grid color={style.rule} />
      <div style={{position: 'absolute', left: colX(0), top: 96, width: 16, height: 160, background: style.signal}} />
      <div style={{position: 'absolute', left: colX(1), top: 220, right: 220}}>
        <ClipText text={quote} stagger={2} style={{fontSize: 84, fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.12}} />
        <div style={{marginTop: 48, fontFamily: MONO, fontSize: 26, color: style.grey, textTransform: 'uppercase'}}>{attribution}</div>
      </div>
    </AbsoluteFill>
  );
};
