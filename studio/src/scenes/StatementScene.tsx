import {AbsoluteFill} from 'remotion';
import {ClipText} from '../components/ClipText';
import {Grid} from '../components/Grid';
import {FONT, FONT_TIGHT, MONO} from '../style/fonts';
import {colX, stageBackground} from '../style/tokens';
import type {StageSceneProps} from './types';

// One big line of text on the stage: hooks, section turns and the outro when
// no presenter is used. `accent` colours one word in the signal colour.
export const StatementScene: React.FC<StageSceneProps> = ({scene, style}) => {
  const {text = '', kicker = '', accent} = scene.props;
  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT, color: style.ink}}>
      <Grid color={style.rule} />
      <div style={{position: 'absolute', left: colX(0), top: 96, width: 16, height: 96, background: style.signal}} />
      {kicker ? (
        <div style={{position: 'absolute', left: colX(1) - 24, top: 108, fontFamily: MONO, fontSize: 26, color: style.grey, textTransform: 'uppercase', letterSpacing: '0.08em'}}>
          {kicker}
        </div>
      ) : null}
      <div style={{position: 'absolute', left: colX(0), right: colX(0), top: 0, bottom: 0, display: 'flex', alignItems: 'center'}}>
        <ClipText
          text={text}
          stagger={2}
          accentWord={accent}
          accentColor={style.signal}
          style={{fontFamily: FONT_TIGHT, fontSize: 112, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.08}}
        />
      </div>
    </AbsoluteFill>
  );
};
