// Tracking expand reveal (tracking-expand-reveal): a letter-spacing entrance common in film title sequences.
// The title "BREATHE" (150px) appears with its characters almost overlapping (equivalent to letter-spacing -0.42em),
// then expands to 0.14em over 50 frames, with blur 10px->0, opacity 0.6->1 and scaleX 0.92->1 in sync.
// Letter-spacing itself is not animated (reflowing every frame would jitter): the container's constant letterSpacing 0.14em fixes the final position,
// and each character span is interpolated manually with translateX; the starting offset of character i = (i - center) x per-gap difference 84px,
// everything is squeezed toward the center of the word. The offset depends only on the gaps, not on glyph width, so it is naturally centered.
// Keyframes: 0-50 expand (Easing.out(poly(5))) + deblur and brighten -> 35-58 subtitle fades in (about the point where the main word is 70% expanded)
// -> 58-130 fully still (at least 72f, filter completely removed).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, TitleBlock } from '../../_fixtures/Fixtures';

const WORD = 'BREATHE';
const FS = 150; // main word font size
// start-minus-end difference per gap: (-0.42em) - (0.14em) = -0.56em = -84px @150px
const GAP_DELTA = -0.56 * FS;

export const TrackingExpandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  // expansion progress 0->1 (0-50f, out poly(5))
  const p = interpolate(frame, [0, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.poly(5)),
  });
  const blur = 10 * (1 - p);
  const op = interpolate(p, [0, 1], [0.6, 1]);
  const sx = interpolate(p, [0, 1], [0.92, 1]);
  // subtitle: fades in once the main word's timeline reaches 70% (frame 35)
  const subOp = interpolate(frame, [35, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  const N = WORD.length;
  const center = (N - 1) / 2;
  const settled = frame >= 50; // once the expansion is done, drop every filter/transform so frames are identical from here on

  return (
    <div style={{ width: 1920, height: 1080, background: G.bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <TitleBlock text="TRACKING EXPAND REVEAL" size={54} />
      </div>

      {/* main word: container letterSpacing is constant 0.14em (final state), characters only use translateX */}
      <div
        style={{
          position: 'absolute',
          top: 430,
          left: 0,
          width: 1920,
          display: 'flex',
          justifyContent: 'center',
          transform: settled ? undefined : `scaleX(${sx})`,
          filter: settled ? undefined : `blur(${blur}px)`,
          opacity: settled ? 1 : op,
        }}
      >
        <div
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 800,
            fontSize: FS,
            color: G.ink,
            letterSpacing: '0.14em',
            whiteSpace: 'pre',
            // letter-spacing is only added after each character, so shift the whole thing left by half a gap to recover visual centering
            marginLeft: 0.14 * FS * 0.5,
          }}
        >
          {WORD.split('').map((ch, i) => {
            const tx = (1 - p) * (i - center) * GAP_DELTA;
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  transform: settled ? undefined : `translateX(${tx}px)`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      </div>

      {/* subtitle: fades in when the main word is 70% expanded */}
      <div
        style={{
          position: 'absolute',
          top: 630,
          left: 0,
          width: 1920,
          textAlign: 'center',
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 500,
          fontSize: 34,
          color: G.mid,
          letterSpacing: '0.32em',
          opacity: frame >= 58 ? 1 : subOp,
        }}
      >
        A CINEMATIC TITLE ENTRANCE
      </div>
    </div>
  );
};
