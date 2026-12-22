// One big number that climbs in eased steps, with a small label.
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ClipText} from '../components/ClipText';
import {Grid} from '../components/Grid';
import {FONT, FONT_TIGHT} from '../style/fonts';
import {colX, snapEase, stageBackground} from '../style/tokens';
import type {StageSceneProps} from './types';

export const StatScene: React.FC<StageSceneProps> = ({scene, style}) => {
  const frame = useCurrentFrame();
  const {value = 0, prefix = '', suffix = '', decimals = 0, label = ''} = scene.props;
  const p = interpolate(frame, [4, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: snapEase});
  const steps = 12;
  const stepped = Math.round(p * steps) / steps;
  const shown = (value * stepped).toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals});
  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT, color: style.ink}}>
      <Grid color={style.rule} />
      <div style={{position: 'absolute', left: colX(0) - 14, top: 120, fontFamily: FONT_TIGHT, fontSize: 420, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>
        {prefix}
        <span style={{color: style.signal}}>{shown}</span>
        {suffix}
      </div>
      <div style={{position: 'absolute', left: colX(0), bottom: 150, width: 1300}}>
        <div style={{height: 1, background: style.ink, marginBottom: 20}} />
        <ClipText text={label} delay={18} style={{fontSize: 56, fontWeight: 600}} />
      </div>
    </AbsoluteFill>
  );
};
