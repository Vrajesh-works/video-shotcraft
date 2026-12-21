---
name: brace-expand
summary: A pair of tight little curly braces first appears at dead center, then springs apart left and right with one overshoot while scaling up to title size. The text clip width is strictly bound to the braces' inner edges, revealing from the middle like a curtain being drawn open, and after settling the letter spacing relaxes subtly
use_when: Title cards for developer / technical products; chapter openers; a minimal beat that needs "one symbol to complete the reveal"
duration: about 4s (120f@30fps: cursor 0-6f -> 6f small braces hard cut -> 14f spring apart -> 40-64f letter spacing relaxes -> subtitle -> hold)
energy: medium (a single overshoot is the only peak, the rest is still)
---

## Intent
Among title reveal techniques this card is the most economical: no mask bars, no per-character,
no displacement, only a pair of braces walking to either side so the text is "braced out". It
naturally carries a code flavor (`{}` are curly braces), so in a technical product context it
reads as "this is the content itself". The crux is that the clip width **must be strictly bound
to the brace positions**: once the text fades in on its own or wipes in on its own, the braces
degrade into decoration and the curtain feel is entirely lost.

## Motion core
- At frame 0 the center is a blinking input cursor (editor flavor, not an empty frame); at 6f it is **hard-cut replaced** by a pair of 0.4x "{}" with their inner edges touching
  (no fade-in), held still for 8f to first establish "this is a pair of braces"
- Spring apart `ex = springAt(f, 14, { damping: 14, stiffness: 130 })`: ~8f after launch it is in place, ~11f overshoot peak ~9%, ~24f converged, one visible rebound
- Scaled up in sync `sc = mix(0.4, 1, ex)`; curtain half width `x = (HALF - INNER)*ex*sc`, brace center `+/-(x + INNER*sc)`
  (HALF=676, INNER=64): **displacement and scale are multiplied together**, so the enlargement itself also pushes the braces apart; at ex=0 the two braces' inner edges just touch
- Text reveal width `clip.width = 2x` (strictly bound to the braces' inner edges), 14px feather on both sides (the feather shrinks along when the clip is narrow)
- The text is `scale(sc)` in sync and shares the same sc as the braces; after settling the letter spacing relaxes from -0.05em to -0.03em (40-64f smooth), "exhaling a breath"
- Texture (midnight): monospace 300px electric blue braces + bloom (bloom peak follows the overshoot, falling back over 34-64f), the fast spreading segment adds directional
  motion blur by horizontal speed (amount 0.22, capped at 16, zero when settled); the title (in the demo the brand name vmotion, all lowercase) 164px weight 800 white -> cool blue gradient; background editor dot grid (32px, radial fade) +
  top light + horizon light band, and a cold light reflection below the braces that widens with the spread
- Aftermath: eyebrow `// shot recipes for your agent` (monospace 32px cyan) enters from 44f with letter spacing tightening, the subtitle (brand phrase Frame motion. Craft the shot.) emerges word by word with defocus from 54f; the whole frame pushes slowly 1 -> 1.012 over 70-120f
- All positioning is absolute (braces / clip box / text all compute left from the 960 center line), **no flex**: the width keeps changing and flex would reflow

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Brace appearance | 6f hard-cut replacing the cursor | The hard cut is right (the symbol is just "snap" there); a fade-in loses the frames of "seeing the braces clearly first" and the spring-apart feels sudden |
| Spring apart | Spring from 14f damping 14 / stiffness 130 (~9% overshoot) | The overshoot is the only peak of the whole piece; damping >=18 reads as a slide apart with no "push" force; <12 rebounds twice and reads as jelly |
| Half distance | HALF = 676px (brace center), INNER = 64px (brace center to inner edge) | Determines the width the title can hold: inner cavity = 2*(HALF-INNER) = 1224px |
| Scale | `mix(0.4, 1, ex)`, braces 300px / text 164px | The 0.4 starting point is the amount of "small font size"; a start >0.8 shows no enlargement, <0.3 the braces start so small they look like punctuation |
| Copy width | "vmotion" at 164px measures ~1130px when settled (inner cavity 1224px minus the feather on both sides) | If the text is much narrower than the cavity, it is fully shown before the braces arrive and the curtain feel weakens; wider than the cavity and both ends get clipped |
| Letter spacing relax | -0.05 -> -0.03em, 40-64f smooth | This beat is the "breath after settling"; the text widens after relaxing, so it must stay inside the cavity |
| Motion blur | SpeedBlur amount 0.22 / max 16 | At amount 0.35 the braces on the peak frame smear into three horizontal lines and cannot be recognized as braces |

## Known pitfalls
- **The copy length must match HALF**: the clip only crops and does not scale. With a long title the text gets clipped at both ends by the braces,
  so HALF must be increased in sync (or the font size reduced); Chinese titles are about twice as wide per character as English, and 6 Chinese characters is close to the limit
- The clip width grows from 0, so the text **always reveals from the middle outward**: the
  visual center of mass of the copy must be in the middle (a centered single short line is best), and asymmetric long-short lines left and right reveal awkwardly
- The braces and the text must share the same `sc`: writing two separate scale curves (even with the same values)
  gives a mismatch on the overshoot frames where the braces are already in place while the text is still growing
- The overshoot happens only once: no other motion in the whole piece has overshoot, which keeps the attention pressed on the
  "pushing open" action; stacking other back / spring overshoots devalues it
- The clip box height is hard-coded at 220px (the 164px title with margin above and below), so adjust it in sync when the font size changes a lot, otherwise the top and bottom get cut
- Sound: the spring-apart beat deserves one short mechanical / wooden open-close sound, and silence after settling;
  for the pairing discipline see sound-design.md

## Reference implementation
demos/typography/brace-expand/
(BraceExpand.tsx)
