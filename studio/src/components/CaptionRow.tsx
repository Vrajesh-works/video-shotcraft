// Caption that belongs to the layout: small grey lead-in over a bold statement,
// 1px rule above, flush left on a column start.
import {ClipText} from './ClipText';
import {FONT, MONO} from '../style/fonts';
import type {EpisodeStyle} from '../types';

export const CaptionRow: React.FC<{
  lead?: string;
  text: string;
  style: EpisodeStyle;
  size?: number;
  width: number;
  delay?: number;
}> = ({lead, text, style, size = 44, width, delay = 6}) => (
  <div style={{width, fontFamily: FONT, color: style.ink}}>
    <div style={{height: 1, background: style.ink, marginBottom: 18}} />
    {lead ? (
      <div style={{fontFamily: MONO, fontSize: size * 0.42, color: style.grey, letterSpacing: '0.04em', marginBottom: 12, textTransform: 'uppercase'}}>
        {lead}
      </div>
    ) : null}
    <ClipText text={text} delay={delay} style={{fontSize: size, fontWeight: 700, letterSpacing: '-0.02em'}} />
  </div>
);
