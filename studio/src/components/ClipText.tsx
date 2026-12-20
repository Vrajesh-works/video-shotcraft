// Words rise out of a clip rect from below the baseline (STYLE.md section 5).
// Never fades, never bounces.
import {interpolate, useCurrentFrame} from 'remotion';
import {snapEase} from '../style/tokens';

interface Props {
  text: string;
  delay?: number; // frames before the first word
  stagger?: number; // frames between words
  dur?: number; // frames per word
  style?: React.CSSProperties;
  accentWord?: string;
  accentColor?: string;
}

export const ClipText: React.FC<Props> = ({text, delay = 0, stagger = 3, dur = 12, style, accentWord, accentColor}) => {
  const frame = useCurrentFrame();
  const words = text.split(/\s+/).filter(Boolean);
  const accent = accentWord?.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', columnGap: '0.26em', ...style}}>
      {words.map((w, i) => {
        const p = interpolate(frame, [delay + i * stagger, delay + i * stagger + dur], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: snapEase,
        });
        const isAccent = accent && w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') === accent;
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', paddingBottom: '0.08em', lineHeight: 1.04}}>
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${(1 - p) * 110}%)`,
                color: isAccent ? accentColor : undefined,
              }}
            >
              {w}
            </span>
          </span>
        );
      })}
    </div>
  );
};
