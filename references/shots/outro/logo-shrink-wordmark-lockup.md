---
name: logo-shrink-wordmark-lockup
summary: A large neon notched ring rapidly contracts into a small solid white O at the center, and at the overshoot brake it is swapped for the vmotion mark. The icon shifts left to make room, the wordmark letters slide in one by one to complete the lockup, and an accent-color tagline closes.
use_when: Brand finishing at the end of a piece: converging from full-screen graphic energy to the standard "icon + wordmark + tagline" lockup
duration: about 4.4s (132f@30fps; contraction 0.1-1.2s · make room 1.5-2.1s · letters 2-2.7s · tagline 3.2-3.7s)
energy: Medium (the contraction segment has impact, the whole is a steady settling rhythm)
---

## Intent
The "stamp" action of the end card: the full-screen neon ring collapses with its energy into a small icon, the notch heals and it turns pure white (from performance state to standard state), and then it settles step by step according to the brand lockup spec: the icon makes room, the wordmark enters, the tagline closes. What viewers see is the brand "standing firm" out of the motion.

## Motion core
- Main contraction curve: scale 5.4->1 (t=0.02-0.28, inOutCubic), with a `sin(π)*0.06` overshoot brake layered over t=0.26-0.37: the instant it arrives it swells 6% and falls back, an "emergency stop with inertia"
- Notch healing and color change share the contraction's track (t=0.10-0.28): the neon glow layer fades out, the stroke passes from #dfe9ff through half to #fff, and the solid white O fades in. The three layers cross over during the shrink, so by the time it lands it is already a clean white mark
- At t=0.24-0.32 the white O cross-swaps to the vmotion mark (white-on-dark version, on the same beat as the brake and shockwave; by the time of the swap it has already shrunk to its final size); the ring rotates on the inner layer, and the outer layer holding the mark only scales without rotating, so the slant angle never changes
- At t=0.34-0.47 the icon as a whole shifts left to make room (inOutCubic, -90.5px = half the width of the whole lockup minus half an icon), freeing the right of the center axis for the wordmark
- The wordmark `vmotion` (15 characters, 22px / 700, all lowercase) slides in with `0.46 + i*(0.24/15)` stagger: opacity 0->1 + translateX 8px->0, each 0.10 long, outCubic
- The tagline is the brand short phrase `FRAME MOTION. CRAFT THE SHOT.` (accent color `ACCENT`, 12.5px wide letterspacing) fading in as a whole line over t=0.72-0.84, not letter by letter, one level below the wordmark in hierarchy

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Contraction amplitude | scale 5.4->1 | The start magnification decides "from how full to how small"; <3 lacks impact, >7 and the initial state blurs out of frame |
| Brake overshoot | +6%, sin envelope 0.26-0.37 | Cut it and it reads as a hard freeze; >10% turns jelly |
| Healing window | 0.10-0.28 (in sync with contraction) | Healing must finish before landing; still changing color after landing reads as "not ready" |
| Left shift to make room | -90.5px (derived from `WORD_W`/`GAP`/`ICON`), 0.34-0.47 | Joins almost without a gap with the first letter entering (0.46); stretching the gap gives a sense of "idle waiting" |
| Letter stagger | `(0.7-0.46)/n` (15 characters = 0.016/letter), each 0.10 long | A short word of 5 letters can relax to 0.035/letter; with many letters back-compute the spacing by `(0.7-0.46)/n` so all have started before 0.7 |
| Tagline entrance | 0.72-0.84 whole line fades in | Deliberately not letter by letter: the tagline is a footnote, not the star; swap the `ACCENT` constant for the project color |

## Known pitfalls
- `WORDMARK` = `BRAND.name`, tagline = `PITCH.en.motto`; when changing the brand word the letter stagger rhythm depends on the letter count (already back-computed automatically by count), and when the tagline's character count changes adjust the letterspacing in sync, otherwise the wide-letterspaced layout overflows or is too sparse
- The icon is a two-layer "performance state -> standard state" structure: an SVG double-arc notched ring (glow/colored) heals into a white O, and at the brake cross-swaps to the vmotion mark (clean state, no glow); when swapping in another logo likewise do not let the logo rotate with the ring
- The left shift is coupled to the wordmark width: `WORD_W` is the measured width of the wordmark row (re-measure if the font/size changes), and both `SHIFT` and the letter row's left edge `ROW_LEFT` derive from it, keeping the lockup centered in the frame as a whole
- There is no loop-back design after the ending, so use it as the last shot of an outro; when you need a loop, follow t=1 with a 1s still frame

## Reference implementation
demos/outro/logo-shrink-wordmark-lockup/
(LogoShrinkWordmarkLockup.tsx)
