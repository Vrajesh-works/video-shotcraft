// white-flash-logo-simplify-cut: White Flash Simplify, a dimensionality-reducing cut through white
// A colorful liquid-metal wordmark rests with flowing light; after a wind-up a white flash bursts from the center of the word and overexposes, and as the exposure falls back the same position holds a flat wordmark:
// one flash of white completes the reduction from "gorgeous performance → official identity".
//
// Second-round redesign (aurora, liquid metal → paper-finish makeup):
// - look = aurora (dark performance segment); after the white flash it lands on vmotion's editing paper (brand colors folded in: paper / ink / amber).
//   The wordmark is the brand wordmark "vmotion" (all lowercase, wordmark font, weight 700; with 15 characters the font size is pressed down to FS),
//   and the two versions share the same size and position, so the viewer reads "the same wordmark was purified", not "the picture was swapped".
// - The liquid segment's quality is "real material" rather than one gradient: 1. a flowing iridescent base color (purple → pink → peach → ice blue, background-size 300% flowing slowly)
//   2. vertical light and dark (bright top, dark bottom, read as volume) 3. a chrome horizon reflection band across the waist of the letters 4. one diagonal highlight sweep (Q4: give it to the hero once only,
//   clipped into the glyphs) 5. soft glow bloom under the type + floor reflection (flipped, fading). Behind, a smear of aurora glow + floating dust.
// - The white flash is not a uniform fade over the whole screen but "light bursting out of the letters": during the wind-up the wordmark brightens, an anamorphic lens flare stretches from the center of the word,
//   then a white radial mass fills the entire screen from the word's center within 6f (quadratic ease-in, faster and faster).
// - The finish segment uses an "exposure fall-back" in place of a fade-in: the white layer drains away over 22f with quint-out, like eyes adapting to a bright light: the flat wordmark underneath has long been in place,
//   with only a 1.03→1 focus settle; then the mark above the wordmark is traced (viewfinder frame revealed first, amber diagonal cut slides in afterward),
//   a short amber line is drawn, the brand tagline rises word by word, completing the locked-up frame (the mark itself gets no liquid material: brand rules forbid gradients and glow).
//
// Timeline (30fps, 120f total):
//   0-34    Performance: the liquid wordmark is present (already at frame 0), the iridescence flows slowly, the highlight sweeps once over 6-34f, the whole frame pushes slowly 1→1.035
//   34-46   Wind-up: wordmark brightness 1→1.7, bloom strengthens, the horizontal flare stretches open (ease-in)
//   44-50   White flash: a white radial mass fills from the word's center (quadratic ease-in), 50-54 pure white hold (breathing room)
//   54-76   Exposure fall-back: white layer 1→0 (quint-out); flat wordmark 1.03→1 focus
//   72-96   Lock-up: amber short line drawn 72-86, mark traced 74-96, brand tagline rises word by word from 78f
//   96-120  hold: very slow forward push 1→1.01 freeze
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, Grain, Vignette, mix, ramp } from '../../_fixtures/Polish';
import { Dust, LOOKS, Stage, TextReveal, alpha, type } from '../../_fixtures/Look';
import { BRAND, PITCH, VmotionMark } from '../../_fixtures/Brand';

export const WHITE_FLASH_LOGO_SIMPLIFY_CUT_DURATION = 120;

const L = LOOKS.aurora;
const WORD = BRAND.name; // wordmark all lowercase
const FS = 190; // the 15-character wordmark has its font size pressed down by frame width (the original 4-letter placeholder wordmark was 300)
const CY = 500; // wordmark center y
const FLASH0 = 44;
const WHITE = 50; // fully white, the scene-change frame
const RECOVER = 54;

// Three colors of the flat version: paper / ink / accent (change only these three when rebranding): vmotion: editing paper / set ink / mirror amber
const PAPER: [string, string] = ['#f7f5f0', '#ebe7de'];
const FLAT_INK: string = BRAND.ink;
const FLAT_ACCENT: string = BRAND.amber;
const MARK = 124; // size of the mark above the wordmark in the lock-up segment

const wordStyle: React.CSSProperties = {
  fontFamily: BRAND.font, fontSize: FS, fontWeight: 700, letterSpacing: '0.03em', lineHeight: 1, whiteSpace: 'nowrap',
};

// Wordmark text: no letter-spacing after the "f" in "ft", so the two crossbars overlap: at +0.03em spacing the two crossbars just touch,
// and at large sizes the seam would show a thin anti-aliased bright line
const wordText = (
  <>{WORD.slice(0, WORD.lastIndexOf('f'))}<span style={{ letterSpacing: 0 }}>f</span>{WORD.slice(WORD.lastIndexOf('f') + 1)}</>
);

const IRIS = 'linear-gradient(100deg, #7c6bff 0%, #b18cff 16%, #f472b6 32%, #ffc6a8 46%, #8fdcff 62%, #7c6bff 78%, #c58cff 90%, #7c6bff 100%)';

const centered = (y: number): React.CSSProperties => ({
  position: 'absolute', left: 0, right: 0, top: y - FS * 0.5, height: FS, display: 'flex', justifyContent: 'center', alignItems: 'center',
});

// Liquid wordmark (one span with multiple stacked backgrounds, all clipped to the glyphs)
const LiquidWord: React.FC<{ frame: number; bright: number }> = ({ frame, bright }) => {
  const flow = (frame * 1.1) % 300;
  const sheen = ramp(frame, 6, 28, EASE.swift); // one diagonal highlight sweep
  const sx = mix(-30, 130, sheen);
  const layers = [
    // diagonal highlight (appears only during 6-34f)
    sheen > 0 && sheen < 1
      ? `linear-gradient(105deg, rgba(255,255,255,0) ${sx - 10}%, rgba(255,255,255,0.85) ${sx}%, rgba(255,255,255,0) ${sx + 10}%)`
      : 'linear-gradient(0deg, transparent, transparent)',
    // chrome horizon: a bright band at the waist of the letters + a dark band below it
    'linear-gradient(180deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.34) 49%, rgba(255,255,255,0.1) 52%, rgba(40,10,70,0.28) 56%, rgba(40,10,70,0) 68%)',
    // vertical volume: bright top, dark bottom
    'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 38%, rgba(20,5,40,0) 60%, rgba(20,5,40,0.45) 100%)',
    IRIS,
  ];
  return (
    <span style={{
      ...wordStyle,
      backgroundImage: layers.join(', '),
      backgroundSize: '100% 100%, 100% 100%, 100% 100%, 300% 100%',
      backgroundPosition: `0 0, 0 0, 0 0, ${flow}% 0`,
      WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
      filter: bright > 1.001 ? `brightness(${bright.toFixed(3)}) saturate(${(1 / Math.sqrt(bright)).toFixed(3)})` : undefined,
      paddingBottom: 20,
    }}>{wordText}</span>
  );
};

export const WhiteFlashLogoSimplifyCut: React.FC = () => {
  const frame = useCurrentFrame();

  // -- Performance segment --
  const push = 1 + 0.035 * ramp(frame, 0, FLASH0, EASE.smooth);
  const charge = ramp(frame, 34, 12, EASE.exit); // wind-up 0→1 (faster and faster)
  const bright = 1 + 0.7 * charge;
  const flare = ramp(frame, 34, 14, EASE.exit);

  // -- White flash --
  const burst = ramp(frame, FLASH0, WHITE - FLASH0, (t) => t * t); // radial white mass radius (quadratic ease-in: in the last 3 frames it visibly swallows the wordmark)
  const whiteHold = frame >= WHITE && frame < RECOVER ? 1 : 0;
  const recover = 1 - ramp(frame, RECOVER, 22, EASE.out); // exposure fall-back 1→0
  const whiteA = frame < WHITE ? burst : frame < RECOVER ? 1 : recover;

  // -- Finish segment --
  const focus = ramp(frame, RECOVER - 2, 26, EASE.snappy);
  const flatScale = mix(1.03, 1, focus) * (1 + 0.01 * ramp(frame, 96, 24, EASE.smooth));
  const rule = ramp(frame, 72, 14, EASE.snappy);
  const mark = ramp(frame, 74, 14, EASE.snappy); // mark viewfinder frame revealed
  const cut = ramp(frame, 84, 12, EASE.snappy); // amber diagonal cut slides in

  const dark = frame < WHITE;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: dark ? L.bg[1] : PAPER[0] }}>
      {dark ? (
        <>
          <Stage look={L} keyLight={{ x: 0.5, y: 0.2 }} fill={{ x: 0.82, y: 0.85 }} breathe={0.6}>
            <Dust look={L} count={36} seed={4} drift={0.2} opacity={0.5} />
            {/* aurora glow behind the type */}
            <div style={{
              position: 'absolute', left: 360, right: 360, top: CY - 260, height: 520,
              background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha('#a78bfa', 0.28 + 0.25 * charge)} 0%, ${alpha('#f472b6', 0.08)} 45%, rgba(0,0,0,0) 72%)`,
            }} />
          </Stage>

          <div style={{ position: 'absolute', inset: 0, transform: `scale(${push.toFixed(5)})`, transformOrigin: `50% ${CY}px` }}>
            {/* bloom: same-color blurred copy */}
            <div style={{ ...centered(CY), opacity: 0.42 + 0.4 * charge, filter: 'blur(38px)' }}>
              <span style={{ ...wordStyle, backgroundImage: IRIS, backgroundSize: '300% 100%', backgroundPosition: `${(frame * 1.1) % 300}% 0`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{wordText}</span>
            </div>
            {/* floor reflection: flipped + fading */}
            <div style={{
              ...centered(CY + FS * 0.86), transform: 'scaleY(-1)', opacity: 0.22,
              WebkitMaskImage: 'linear-gradient(0deg, #000 0%, rgba(0,0,0,0.4) 30%, transparent 62%)',
              maskImage: 'linear-gradient(0deg, #000 0%, rgba(0,0,0,0.4) 30%, transparent 62%)',
            }}>
              <LiquidWord frame={frame} bright={bright} />
            </div>
            {/* main wordmark */}
            <div style={centered(CY)}>
              <LiquidWord frame={frame} bright={bright} />
            </div>
            {/* anamorphic horizontal flare: stretches open from the center of the word */}
            {flare > 0 && (
              <>
                {/* flare: wide soft halo + thin bright core (the ends of the core fade out; no stroke shadow, or the bright line would carry a dark edge) */}
                <div style={{
                  position: 'absolute', left: 960 - 1100 * flare, width: 2200 * flare, top: CY - 24, height: 48,
                  background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha('#e9e2ff', 0.55 * flare)} 0%, rgba(233,226,255,0) 100%)`,
                }} />
                <div style={{
                  position: 'absolute', left: 960 - 1000 * flare, width: 2000 * flare, top: CY - 2, height: 4,
                  background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,${(0.95 * flare).toFixed(3)}) 50%, rgba(255,255,255,0) 100%)`,
                }} />
                <div style={{
                  position: 'absolute', left: 960 - 900 * flare, width: 1800 * flare, top: CY - 90, height: 180,
                  background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha('#d8ccff', 0.45 * flare)} 0%, rgba(216,204,255,0) 70%)`,
                }} />
              </>
            )}
          </div>
        </>
      ) : (
        <>
          {/* paper: cool white with a hint of purple + top soft light + light vignette + grain */}
          <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAPER[0]} 0%, ${PAPER[1]} 100%)` }} />
          <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 40%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 70%)' }} />
          <Vignette strength={0.1} inner={0.5} color="#2a2620" />
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${flatScale.toFixed(5)})`, transformOrigin: `50% ${CY}px` }}>
            <div style={centered(CY)}>
              <span style={{ ...wordStyle, color: FLAT_INK, paddingBottom: 20 }}>{wordText}</span>
            </div>
            {/* lock-up: mark (viewfinder frame revealed → amber diagonal cut slides in) + short amber line + brand tagline */}
            <div style={{ position: 'absolute', left: 960 - MARK / 2, top: CY - FS * 0.5 - 44 - MARK }}>
              <VmotionMark size={MARK} tone="light" frameProgress={mark} cutProgress={cut} />
            </div>
            <div style={{
              position: 'absolute', left: 960 - 48, top: CY + FS * 0.5 + 62, width: 96, height: 5, borderRadius: 3,
              background: FLAT_ACCENT, transform: `scaleX(${rule.toFixed(4)})`,
            }} />
            <div style={{ position: 'absolute', left: 0, right: 0, top: CY + FS * 0.5 + 106, textAlign: 'center', color: '#716d64', ...type(46, 480) }}>
              <TextReveal text={PITCH.en.motto} by="word" variant="rise" start={78} each={18} gap={4} />
            </div>
          </div>
          <Grain opacity={0.04} />
        </>
      )}

      {/* white flash: first a radial white mass spreading from the center of the word, then the whole layer white once it fills the screen, then draining away with the exposure fall-back */}
      {whiteA > 0.001 && (
        frame < WHITE ? (
          <AbsoluteFill style={{
            background: `radial-gradient(circle ${(80 + burst * 1500).toFixed(1)}px at 50% ${CY}px, rgba(255,255,255,1) 0%, rgba(255,255,255,${(0.6 + 0.4 * burst).toFixed(3)}) 55%, rgba(255,255,255,0) 100%)`,
            opacity: Math.min(1, burst * 1.4),
          }} />
        ) : (
          <AbsoluteFill style={{ background: '#ffffff', opacity: whiteHold ? 1 : whiteA }} />
        )
      )}
    </AbsoluteFill>
  );
};
