// brace-expand: Brace Expand Reveal, curly-brace curtain pull
// A pair of tightly adjacent curly braces first appears at the center in a small font size, then springs apart to the left and right with one overshoot and enlarges to headline size, and the headline between the braces
// is revealed from the middle like a curtain being drawn (clip width strictly bound to the brace spacing), and after settling the letter spacing relaxes slightly.
//
// Second-round redesign (midnight, developer launch event title card):
// - look = midnight. The frame is a technical product launch title card: monospaced 300px electric-blue curly braces (with bloom) hold a 164px 800-weight
//   brand name "vmotion" (all lowercase, the text width filling the braces' inner cavity); above, a monospaced eyebrow "// shot recipes for your agent",
//   below, a subtitle (the brand phrase Frame motion. Craft the shot.) appearing word by word. The background is an editor-style dot grid
//   (radial fade) + top light + horizon light band, with a cool light reflection below the braces.
// - Opening: on frame 0 the center of the frame already holds a blinking input cursor (an editor feel, not an empty frame); at 6f the cursor is hard-cut replaced by a pair of tightly adjacent 0.4x small braces
//   "{}" (the symbols are just there with a pop, no fade-in), first establishing "this is a pair of braces".
// - Main action: from 14f a physical spring ex (damping 14 / stiffness 130: in place ~8f after takeoff, overshoot peak ~9% at ~11f, one rebound);
//   sc = mix(0.4, 1, ex), curtain half-width x = (HALF - inner edge)*ex*sc, displacement and enlargement multiplied together (the enlargement itself also pushes the braces apart);
//   brace center = +/-(x + inner edge*sc), text clip width = 2x, strictly bound to the braces' inner edges, with braces and text sharing the same sc. The braces get directional motion blur by horizontal speed, 0 once settled.
// - Aftermath: after settling, the letter spacing relaxes from -0.05em to -0.03em (a breath out) and the brace bloom falls back from its peak; the eyebrow and subtitle then enter.
//
// Timeline (30fps, 120f total):
//   0-6     cursor blinks (center, there from frame 0)
//   6-14    small braces "{}" appear by hard cut, held still for 8f
//   14-38   spring open: spring in place at ~22f, overshoot peak ~9% at ~25f, converged by ~38f; the text is "pulled" out from the middle
//   40-64   relax: letter spacing -0.05->-0.03em (smooth), bloom falls back
//   44-80   eyebrow enters with letter spacing tightening (44f), subtitle appears word by word (from 54f)
//   80-120  hold: the whole frame pushes forward very slowly 1->1.012
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, FONT, SpeedBlur, mix, ramp } from '../../_fixtures/Polish';
import { LOOKS, Stage, TextReveal, alpha, glow, springAt, type } from '../../_fixtures/Look';
import { BRAND, PITCH } from '../../_fixtures/Brand';

export const BRACE_EXPAND_DURATION = 120;

const L = LOOKS.midnight;
const CY = 520; // headline midline
const HALF = 676; // final half-distance of the brace centers (px)
const BRACE_FS = 300; // final brace font size
const BRACE_INNER = 64; // distance from the brace glyph center to its inner edge (x sc), the clip starts from here
const TITLE = BRAND.name; // wordmark all lowercase
const TITLE_FS = 164; // text width ~ inner cavity width 2*(HALF - inner edge): the curtain must be pulled all the way to show it fully (when changing the copy, adjust HALF or the font size in sync)
const APPEAR = 6;
const EXPAND = 14;

const expandAt = (f: number) => (f < EXPAND ? 0 : springAt(f, EXPAND, { damping: 14, stiffness: 130 }));
// Curtain half-width x = (HALF - inner edge)*ex*sc; brace center = +/-(x + inner edge*sc): at ex=0 the inner edges of the two braces touch to form "{}"
const braceX = (f: number) => {
  const ex = expandAt(f);
  return (HALF - BRACE_INNER) * ex * mix(0.4, 1, ex);
};

const Brace: React.FC<{ ch: string; x: number; sc: number; v: number; glowK: number }> = ({ ch, x, sc, v, glowK }) => (
  <SpeedBlur vx={v} amount={0.22} max={16}>
    <div style={{
      position: 'absolute', left: 960 + x, top: CY, transform: `translate(-50%, -52%) scale(${sc.toFixed(4)})`,
      fontFamily: FONT.mono, fontSize: BRACE_FS, fontWeight: 500, lineHeight: 1, color: L.accent,
      textShadow: glow(L.accent, 0.5 + 0.5 * glowK),
    }}>{ch}</div>
  </SpeedBlur>
);

export const BraceExpand: React.FC = () => {
  const frame = useCurrentFrame();
  const on = frame >= APPEAR;
  const ex = expandAt(frame);
  const sc = mix(0.4, 1, ex);
  const x = braceX(frame);
  const v = braceX(frame + 0.5) - braceX(frame - 0.5); // horizontal speed of the braces (px/frame)

  // Text reveal width: strictly bound to the braces' inner edges (= 2x), 14px feathering on both sides (following the narrowing when narrow)
  const clipW = Math.max(0, 2 * x);
  const bx = x + BRACE_INNER * sc; // brace center
  const feather = Math.min(14, clipW / 4);
  const mask = `linear-gradient(90deg, transparent 0px, #000 ${feather}px, #000 calc(100% - ${feather}px), transparent 100%)`;

  // Letter spacing relaxes after settling + bloom falls back (the bloom peak follows the overshoot)
  const relax = ramp(frame, 40, 24, EASE.smooth);
  const ls = mix(-0.05, -0.03, relax);
  const glowK = Math.min(1, ex) * (1 - ramp(frame, 34, 30, EASE.out));

  // Cursor: 0-6f blinks
  const caretOn = !on && Math.floor(frame / 3) % 2 === 0;

  const cam = 1 + 0.012 * ramp(frame, 70, 50, EASE.smooth);

  return (
    <AbsoluteFill style={{ background: L.bg[1], overflow: 'hidden' }}>
      <Stage look={L} keyLight={{ x: 0.5, y: 0.02 }} fill={null} horizon={0.66} breathe={0.4}>
        {/* Editor dot grid: 32px grid, bright at the center and fading out around */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(circle, ${alpha('#a9bcff', 0.16)} 1.4px, transparent 1.8px)`,
          backgroundSize: '32px 32px', backgroundPosition: '16px 8px',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at 50% 48%, #000 0%, rgba(0,0,0,0.35) 55%, transparent 85%)',
          maskImage: 'radial-gradient(ellipse 60% 55% at 50% 48%, #000 0%, rgba(0,0,0,0.35) 55%, transparent 85%)',
        }} />
        {/* Cool light reflection band below the braces (widens as the braces spring open) */}
        <div style={{
          position: 'absolute', left: 960 - (x + 120), width: 2 * (x + 120), top: CY + 150, height: 90,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha(L.accent, 0.22 * Math.min(1, ex))} 0%, ${alpha(L.accent, 0)} 70%)`,
        }} />
      </Stage>

      <div style={{ position: 'absolute', inset: 0, transform: `scale(${cam.toFixed(5)})`, transformOrigin: `50% ${CY}px` }}>
        {/* Eyebrow: monospaced comment */}
        <div style={{
          position: 'absolute', left: 0, right: 0, top: CY - 248, textAlign: 'center', color: L.accent2,
          ...type(32, 500, { mono: true }), letterSpacing: `${mix(0.5, 0.08, ramp(frame, 44, 20, EASE.snappy)).toFixed(3)}em`,
          opacity: ramp(frame, 44, 14, EASE.out),
        }}>// shot recipes for your agent</div>

        {/* Headline: clip width bound to the brace spacing (a curtain feel, not a fade-in/typing) */}
        {on && (
          <div style={{
            position: 'absolute', left: 960 - clipW / 2, width: clipW, top: CY - 110, height: 220, overflow: 'hidden',
            WebkitMaskImage: mask, maskImage: mask,
          }}>
            <div style={{
              position: 'absolute', left: clipW / 2, top: 110, transform: `translate(-50%, -54%) scale(${sc.toFixed(4)})`,
              fontFamily: FONT.sans, fontSize: TITLE_FS, fontWeight: 800, letterSpacing: `${ls.toFixed(4)}em`, lineHeight: 1,
              whiteSpace: 'nowrap',
              backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #e8eeff 55%, #a9b9e8 100%)',
              WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', paddingBottom: 8,
            }}>{TITLE}</div>
          </div>
        )}

        {on && <Brace ch="{" x={-bx} sc={sc} v={-v} glowK={glowK} />}
        {on && <Brace ch="}" x={bx} sc={sc} v={v} glowK={glowK} />}

        {/* Opening cursor */}
        {caretOn && (
          <div style={{
            position: 'absolute', left: 960 - 4, top: CY - 60, width: 8, height: 120, borderRadius: 2,
            background: L.accent, boxShadow: glow(L.accent, 0.6),
          }} />
        )}

        {/* Subtitle */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: CY + 170, textAlign: 'center', color: L.ink2, ...type(44, 450) }}>
          <TextReveal text={PITCH.en.motto} by="word" variant="blur" start={54} each={16} gap={3} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
