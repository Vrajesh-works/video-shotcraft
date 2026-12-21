---
name: white-flash-logo-simplify-cut
summary: A liquid-metal textured colorful wordmark sits with flowing light, and after charging up a white flash overexposure bursts from the center of the letters; when the exposure falls back, the same position holds a flat version of the wordmark, one flash of white completing a texture downgrade
use_when: Brand section closing (gorgeous showpiece -> clean finish); a transition beat where the mood switches from showing off to a formal declaration
duration: about 4s (120f@30fps; performance 0-34f / charge-up 34-46f / white rush 44-54f / exposure falling back 54-76f / lock-in 72-96f / hold until 120f)
energy: medium-high (one pulse-like accent, still scenes both before and after)
---

## Intent
First give plenty of gorgeousness (iridescent liquid metal flowing across the letters and one diagonal highlight sweeping over), then use one white flash to "purify" it into a flat single-color wordmark. What the viewer reads is "the show is over, this is its formal image". The downgrade is rhetoric: from sensory texture to rational recognition. The two versions share the same font size and position, reading as "the same wordmark was purified", not as a different picture swapped in.

## Motion core
- Liquid layer (the demo wordmark is the vmotion wordmark "vmotion", wordmark font 190px weight 700, all lowercase, center y=500): one span stacks four background layers, all with `background-clip:text`:
  (1) iridescent base color `background-size:300%` flowing slowly at 1.1% per frame (2) vertical volume (bright top, dark bottom) (3) chrome reflection band at the waist of the letters (4) diagonal highlight
  sweeping through once over 6-34f (Q4: given to the protagonist only once, clipped into the glyphs); a same-color bloom under the letters (blur 38px) + a flipped ground reflection (0.22, fading mask); the whole frame pushes slowly 1 -> 1.035 over 0-44f
- Charge-up 34-46f (EASE.exit, getting faster and faster): wordmark brightness 1 -> 1.7, bloom intensified; one horizontally stretched glare opens from the letter center (a wide soft halo + a 4px thin bright core, core ends fading out)
- White rush 44-50f: a radial white mass spreads from the letter center to fill the whole screen (radius 80 -> 1580px, quadratic ease-in, over the last 3 frames visibly swallowing the wordmark); 50-54f pure white hold (breathing spot), and the scene is swapped at 50f at full white
- Exposure falling back 54-76f: white layer 1 -> 0 (quint-out, fast then slow, like eyes adapting to strong light). The flat wordmark underneath is already in place, and only does a 1.03 -> 1 focus settle
- Lock-in: an amber 96px short line draws from the middle over 72-86f, the shot-tick logo above the wordmark draws on over 74-96f (the viewfinder frame first unveils, the amber slash cuts in afterward), the brand phrase "Frame motion. Craft the shot." rises word by word (from 78f); 96-120f a very slow push forward 1 -> 1.01

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| White rush window | 44-50f radial spread to fill (t^2 ease-in) + 50-54f pure white | The white rush must be "fast in"; a uniform full-screen fade-in reads as a soft edit cut, and only bursting from the letter center reads as "the letters glowing and overexposing" |
| Charge-up | 34-46f, brightness x1.7 + horizontal glare | Cut the charge-up and the white flash has no foreshadowing and feels like a dropped frame; adding box-shadow to the glare core brings a ring of dark edge (measured) |
| Exposure falling back | 54-76f, white layer receding with quint-out | Using a flat wordmark fade-in instead of the fall back produces the secondary action of "a word floating up on a white background"; the fall back makes the wordmark "always have been there" |
| Flat entrance | 1.03 -> 1 (snappy, 52-78f) | >1.06 reads as the wordmark popping out; doing a fade-in at the same time stacks with the fall back into two reveals |
| Wordmark size | Liquid / flat both 190px and the same center (font size for a 15-character wordmark is fitted to the frame width; a 4-letter short word can go up to 300px) | If the two versions differ in position or size, it reads as a reskin rather than the same subject |
| Brand constants | `PAPER` / `FLAT_INK` / `FLAT_ACCENT` (defined at the top of the block; the demo has already folded them into vmotion's cutting paper / set ink / shot amber) | Swap in the project's brand colors to complete the folding; the iridescence of the liquid layer is generally kept (it is "the show", not the brand); the logo appears only in the flat segment and does not get the liquid texture (brand guidelines forbid gradients / glow) |

## Known pitfalls
- The scene swap happens on the full-white frame at 50f (dark field and paper surface are rendered as an either-or), and the white layer must not retreat before 50f, otherwise both scenes are visible at once
- `WORD` = `BRAND.name` (15 characters); changing the word requires adjusting the font size `FS` in sync; the liquid layer / bloom / reflection / flat layer share `wordStyle` and `wordText` in four places
- With +0.03em letter spacing on the wordmark, the two crossbars of "ft" just touch, and at large font sizes the joint shows an anti-aliased bright line. The demo zeroes the letter spacing after the f so the two strokes overlap
- Pairing the white rush with SFX is mandatory (impact / whoosh-bright type); a silent white flash reads as a dropped frame in the footage
- The highlight must be clipped into the glyphs (background-clip:text): a radial light spot laid over the letters would spill beyond the glyphs and smear into white fog on a black background (Q4 light spill)
- The second half's background is a bright paper surface. If the next shot is a dark field, a separate transition is needed, or reuse this card's ending with a straight cut

## Reference implementation
demos/transition/white-flash-logo-simplify-cut/
(WhiteFlashLogoSimplifyCut.tsx)
