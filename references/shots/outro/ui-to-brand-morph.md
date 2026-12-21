---
name: ui-to-brand-morph
summary: Two forms of UI turning into brand. icon-flip-bloom: an icon flips on the Y axis, flattens to a vertical line, and expands from the line into the brand mark (an amber diagonal cut then slides in) + the wordmark settles letter by letter; and input-morph-assemble: an input box shrinks into the vertical stroke of a viewfinder frame, and three primitives drop into construction slots to assemble the complete mark.
use_when: The last beat of a brand ending / before the outro; a visual argument that "the UI you use every day is this brand"
duration: A ~4.3s (130f) / B ~5.6s (168f)
energy: Medium-high (the finishing touch of the ending, one complete transformation tells it all)
---

## Intent
The library already has two routes for brand endings: brand-ink-open is an opener with drawn strokes pressed in,
outro-group-photo-launch is elements gathering around for a group photo (gathering without changing). This card adds the third:
**a product UI element transforms itself into the brand symbol**. Form A is an icon flipping over to become the logo
(an in-place swap of the entity), form B is the input box that has appeared repeatedly throughout the piece assembling, after the last send, into the
brand mark (multiple elements landing and assembling). What viewers see is not "the logo appeared" but
"the thing I was just using turns out to be it", and the causal chain itself is the brand argument.

## Choosing a form
| Form | Approach | Use for |
|----|------|------|
| A icon-flip-bloom | The icon wobbles twice in anticipation -> scaleX flattens on the Y axis into a vertical line (double-layer trail + blur) -> the entity swap at the thinnest point, the mark expands from the line on an overshoot spring, an amber diagonal cut then slides in along 45 degrees -> the mark shifts left to make room, the wordmark settles letter by letter | Single-icon products; icon and logo differ greatly in form and need the magic of "flip over and transform" |
| B input-morph-assemble | The cursor clicks send -> the text flies away, the mark's ink color spreads from the send key and floods the input box -> x/y/w/h/r five quantities spring-collapse into the viewfinder frame's vertical stroke -> top bar / bottom bar / amber diagonal cut drop in staggered from off-screen into dashed construction slots to assemble the mark -> make room for the wordmark | Pieces where a rectangular UI such as an input box/card is the lead of the whole piece; a logo that can be decomposed into a combination of geometric primitives |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A anticipation | 12-34f tilts -12 deg/+14 deg/-18 deg->0 deg, inOut(sin), transformOrigin pinned at the bottom 78%; the grounded soft shadow shifts with the tilt and narrows when flattening | Increasing amplitude reads as "winding up"; a single wobble does not read as anticipation |
| A flatten | 34-46f Easing.in(cubic), scaleX 1->0.04; two afterimage layers opacity 0.22/0.14 + blur 6px lagging 0.12/0.24 | Accelerating in is the key to the "whip"; a constant-speed flip reads as a flip card. 0.04 is the thinnest point, and the entity swap is done on this frame |
| A expand | from 46f spring(damping 11, stiffness 130) drives the mark's scaleX 0.04->1 (with overshoot); from 53f the diagonal cut spring(damping 16, stiffness 170) slides in along 45 degrees (cutProgress 0->1) | The mark expanding from a closed vertical line is what carries "flipping past the thinnest point"; scaling the whole mark directly breaks the causality. The cut coming 7f later is the second beat, and appearing together with the viewfinder frame does not read as "carving" |
| A wordmark | the mark shifts left by -471px over 64-82f to make room (wordmark start = mark+187, whole group centered); letters staggered 2.6f, 12f each: scale 1.9->1 + blur 14->0 (snappy), origin pinned to the baseline; wordmark 112px brand font 700, +0.03em (mark height ~ 2.1x font size) | Compared with the source clip: each letter goes from large to small as it lands, blurry when large and sharp when landed (scale+blur linked, letter by letter), not swept out sideways; a stagger <2.4f and each letter's "large to small" cannot be read |
| B send feedback | cursor moves in over 20f and presses scale 0.84 + button flashes white 6f; text flies off to the upper right accelerating over 11f ease-in (+760,-420) + rotate -9 deg + trail | The fly-away must accelerate; flying at constant speed reads as a translation, not "sent" |
| B color flood | 28-40f the mark's ink color spreads from the send key position as a circular clip-path flooding the input box (solid color throughout) | Filling color with an opacity gradient passes through a grayish semi-transparent state; the text must fly away first and then the color floods, otherwise dark text sits on the ink |
| B morph | from 30f spring(damping 15, stiffness 95), 1040x132 r34 -> 89x330 right angle (the viewfinder frame's vertical stroke, the horizontal bar squeezed directly into a vertical bar) five quantities in sync, adding <=3px of trail by spring velocity; the input box's drop shadow is retracted along with the morph | The five quantities must be driven by one spring; interpolating separately falls apart midway |
| B three pieces dropping | top bar / bottom bar / amber diagonal cut at 58/72/86f staggered 14f, each with spring(damping 13) dropping from -760px off-screen into its slot; 10f before landing the slot first draws a dashed construction frame along the outline (expanded 10px), fading out 14f after settling; stretched by speed / squashed on rebound (origin pinned at the bottom), with a drop shadow in the air and flat the moment it settles | The stagger is the sense of rhythm of "assembling"; dropping together reads as rain; without a slot preview the landing points read as random |
| B settle | from 108f the mark shifts left over 20f to make room and shrinks to 0.7 (making room for the 15-character wordmark), the construction grid exits, the wordmark at 110px rises from the baseline letter by letter (1.5f stagger), the slogan word by word; from 124f the whole group pushes in very slowly by 2% | If the whole segment is motionless after settling it is a dead frame; scale breathing on each beat easily reads as jitter |

## Known pitfalls
- The demo's end-point logo is the vmotion mark (A: soft-light bright stage + amber diagonal cut; B: Swiss grid bright stage + cobalt construction lines).
  The parameters are a tuning starting point, not a production final, and must be re-verified on real assets the first time in production
- In form A the entity swap must happen on the thinnest frame where scaleX <=0.05: swapping earlier and viewers see two shapes in a double image, and the magic gives the game away
- Form A's wordmark has been changed to a per-letter scale+blur settle, with the stagger 2.2->2.6f; when swapping in a longer wordmark, watch the piece at normal speed per the perceptibility precedent and then decide the spacing
- Form B splits the mark into four pieces: vertical stroke (= input box) + top bar + bottom bar + diagonal cut. In production swap in your own logo's primitive decomposition, and 3-4 primitives is best; more reads as particles, not assembly
- In form B antialiasing stacks where same-color primitives overlap (the edge row of pixels is darker), producing a 1px step at the seams; after assembly (108f) swap the vertical stroke + top and bottom bars for a single viewfinder-frame path of the same geometry
- Do not layer other animations in the middle of the morph: the morph itself is all of the information
- Division of labor with outro-group-photo-launch: that one is elements of the whole piece flying in to surround the wordmark for a group photo (gather), this card is UI elements turning themselves into the brand symbol (change); choose one of the two for the ending of a piece
- Sound: for A a "whoosh" on the flatten and a "tap" on the expand settling; for B one send sound, one pop for each piece landing, quiet during the wordmark segment

## Reference implementation
demos/outro/ui-to-brand-morph/
(IconFlipBloomLogo.tsx / InputMorphsIntoLogo.tsx)
Source clip: A perplexity-promo 88-91.5s / B slack-promo 40-41s

Implementation status: both forms have reference implementations and Gallery motion samples.
