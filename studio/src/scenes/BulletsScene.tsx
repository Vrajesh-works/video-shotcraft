// A list revealed one row per beat across the scene, each row with a 1px rule.
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {ClipText} from '../components/ClipText';
import {Grid} from '../components/Grid';
import {FONT, MONO} from '../style/fonts';
import {colX, snapEase, stageBackground} from '../style/tokens';
import type {StageSceneProps} from './types';

export const BulletsScene: React.FC<StageSceneProps> = ({scene, style}) => {
  const frame = useCurrentFrame();
  const {heading = '', items = []} = scene.props;
  const n = Math.max(1, items.length);
  // Spread reveals over the first 70 percent of the scene so the last row holds.
  const span = Math.max(12, Math.floor((scene.durationInFrames * 0.7) / n));
  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT, color: style.ink}}>
      <Grid color={style.rule} />
      <div style={{position: 'absolute', left: colX(0), top: 110, width: colX(4) - colX(0)}}>
        <ClipText text={heading} style={{fontSize: 84, fontWeight: 800, letterSpacing: '-0.03em'}} />
      </div>
      <div style={{position: 'absolute', left: colX(5), top: 130, right: 96}}>
        {items.map((item, i) => {
          const start = 10 + i * span;
          const p = interpolate(frame, [start, start + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: snapEase});
          const active = frame >= start && (i === items.length - 1 || frame < 10 + (i + 1) * span);
          return (
            <div key={i} style={{marginBottom: 34}}>
              <div style={{height: 1, background: style.ink, width: `${p * 100}%`}} />
              <div style={{display: 'flex', gap: 28, paddingTop: 18, alignItems: 'baseline'}}>
                <span style={{fontFamily: MONO, fontSize: 24, color: active ? style.signal : style.grey, width: 48, opacity: p > 0 ? 1 : 0}}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <ClipText text={item} delay={start + 4} stagger={2} style={{fontSize: 54, fontWeight: active ? 700 : 500, color: active ? style.ink : style.grey}} />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
