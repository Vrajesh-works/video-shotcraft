// typewriter-error-retype: typewriter delete and retype
// Large centered type on a light ground (eyebrow Introducing vmotion): from f2 types "just a slideshow" (16 characters) at 2f/character -> f32-48 pause
// 16f (cursor blinks twice = hesitation) -> from f48 backspaces character by character at 1.5f/character, deleting "a slideshow" (11 characters,
// characters vanish outright) -> from f68 decisively types "your cinematic crew" (19 characters) at 1.5f/character,
// finished at f95) -> the cursor blinks two cycles (10f/cycle) and goes out for good at f110. Three-tier rhythm: type 2f / delete
// 1.5f / retype 1.5f with no pauses. As typing finishes (f96-110, in parallel with the cursor's two finishing blinks) an accent marker underlay
// spreads from left to right over the lower half of "cinematic crew" to settle the statement; everything is still after f110, 160f total -> the final stillness is a true 50f.
// Monospaced feel: each character is a fixed-width span (monospace font at 100px, 60px slots), no letter-spacing animation. All frames are deterministic.
// Texture: soft light ground + grain, main ink near black, and the cursor is a 6px rounded accent-color vertical bar.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { G } from '../../_fixtures/Fixtures';
import { Backdrop, EASE, FONT, ramp } from '../../_fixtures/Polish';
import { BRAND, VmotionMark } from '../../_fixtures/Brand';

export const TYPEWRITER_ERROR_RETYPE_DURATION = 160;

const TEXT1 = 'just a slideshow'; // 16 chars
const KEEP = 5; // "just " is kept
const DEL = TEXT1.length - KEEP; // 11 chars to delete
const TEXT2 = 'your cinematic crew'; // 19 chars

const T1 = 2; // start of the first typing pass, 2f/character
const PAUSE_START = T1 + (TEXT1.length - 1) * 2; // f32 typing finished
const DS = PAUSE_START + 16; // f48 deletion starts, 1.5f/character
const RS = 68; // retype start, 1.5f/character (a small 3.5f lull after deletion finishes at f64.5)
const TYPE2_END = RS + (TEXT2.length - 1) * 1.5; // f95 typing finished
const CURSOR_OFF = 115; // goes out after two 10f blink cycles (last visual change f110)

const SIZE = 100; // font size
const CHAR_W = 60; // character width of a 100px monospace font (0.6em)
const LEFT = (1920 - 24 * CHAR_W) / 2; // the final 24-character sentence is centered as a whole, the left edge is anchored during typing so nothing shifts sideways
const HL_START = 96; // marker underlay start: spreads as soon as typing finishes, in parallel with the two finishing blinks, done before f110
const HL_DUR = 14;
const HL_FROM = 10; // starting character index of "cinematic crew" (from the 10th character of the final sentence "just your cinematic crew")
const HL_LEN = 14;

// Cursor visibility: steady on while typing/deleting; during the pause segment blinks twice on an 8f period; after typing finishes blinks twice on a 10f period; off forever after
const cursorOn = (f: number): boolean => {
  if (f >= CURSOR_OFF) return false;
  if (f >= TYPE2_END) {
    // From f95: on[95,100) off[100,105) on[105,110) off[110,115)
    return Math.floor((f - TYPE2_END) / 5) % 2 === 0;
  }
  if (f >= DS) return true; // delete + retype: steady on (decisive)
  if (f >= PAUSE_START) {
    // Hesitation segment f32-48: on[32,36) off[36,40) on[40,44) off[44,48)
    return Math.floor((f - PAUSE_START) / 4) % 2 === 0;
  }
  return true; // first typing pass: steady on
};

export const TypewriterErrorRetype: React.FC = () => {
  const f = useCurrentFrame();

  // Number of characters typed in the first pass
  const n1 = f < T1 ? 0 : Math.min(TEXT1.length, Math.floor((f - T1) / 2) + 1);
  // Number of characters deleted (deleted from the tail)
  const removed = f < DS ? 0 : Math.min(DEL, Math.floor((f - DS) / 1.5) + 1);
  // Number of characters typed in the second pass
  const n2 = f < RS ? 0 : Math.min(TEXT2.length, Math.floor((f - RS) / 1.5) + 1);

  const shown =
    TEXT1.slice(0, Math.max(KEEP, n1 - removed)).slice(0, n1) +
    TEXT2.slice(0, n2);

  const chars = shown.split('');

  const hl = ramp(f, HL_START, HL_DUR, EASE.snappy);

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>
      <Backdrop tone="light" light={{ x: 0.42, y: 0.3 }} accent="#5b63d3" />
      {/* Marker underlay: spreads only over the lower half of the statement words, left -> right */}
      {hl > 0 && (
        <div style={{
          position: 'absolute', left: LEFT + HL_FROM * CHAR_W - 10, top: 540 + SIZE * 0.06,
          width: (HL_LEN * CHAR_W + 20) * hl, height: SIZE * 0.36, borderRadius: 6,
          background: 'linear-gradient(90deg, rgba(91,99,211,0.26) 0%, rgba(91,99,211,0.20) 100%)',
        }} />
      )}
      {/* Eyebrow: aligned to the left edge of the typing line, fades in over 10f at the start, telling viewers "this is a product intro line": vmotion logo + lowercase brand name */}
      <div style={{
        position: 'absolute', left: LEFT + 6, top: 540 - SIZE * 0.55 - 70,
        display: 'flex', alignItems: 'center', gap: 12,
        fontFamily: FONT.sans, fontSize: 34, fontWeight: 500, letterSpacing: '0.01em', color: G.ink3,
        opacity: ramp(f, 0, 10, EASE.out),
      }}>
        <VmotionMark size={40} tone="light" style={{ marginTop: -2 }} />
        <span>Introducing <span style={{ fontFamily: BRAND.font, fontWeight: 700, letterSpacing: '0.03em', color: G.ink1 }}>{BRAND.name}</span></span>
      </div>
      {/* Left edge anchored: no sideways shift during typing (a true typewriter feel); the line is vertically centered at 540 */}
      <div
        style={{
          position: 'absolute',
          left: LEFT,
          top: 540 - (SIZE * 1.1) / 2,
          display: 'flex',
          alignItems: 'center',
          height: SIZE * 1.1,
        }}
      >
        {chars.map((c, i) => (
          <span
            key={i}
            style={{
              display: 'inline-block',
              width: CHAR_W,
              textAlign: 'center',
              fontFamily: FONT.mono,
              fontSize: SIZE,
              fontWeight: 600,
              color: G.ink1,
              lineHeight: 1.1,
            }}
          >
            {c === ' ' ? '\u00a0' : c}
          </span>
        ))}
        {/* Cursor: accent-color vertical bar, conditionally mounted rather than opacity 0 */}
        {cursorOn(f) && (
          <span
            style={{
              display: 'inline-block',
              width: 6,
              height: SIZE * 0.98,
              marginLeft: 4,
              borderRadius: 3,
              background: G.accent,
              boxShadow: '0 0 12px rgba(91,99,211,0.35)',
            }}
          />
        )}
      </div>
    </div>
  );
};
