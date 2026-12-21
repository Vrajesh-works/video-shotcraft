---
name: assemble-then-type-flyin
summary: on an empty dark grid, text-free component skeletons first fly in from all sides and snap together; then the text everywhere flies in character by character from 3D space, rotating, and lands, big headlines first and small annotations after, and once everything has landed the page is formed
Use for: openings where a page/poster "grows by itself"; capability showcases of layout products; a two-stage narrative from skeleton to finished piece
duration: about 5.6s (168f@30fps)
energy: medium-high (the skeleton stage is sparse, the text stage dense, and the energy rises monotonically to the close)
---

## Intent
Split "page generation" into two semantically clear stages: first erect the skeleton (frames, cards, dividers, color blocks, all without text), then fill in the text. The text uses character-by-character 3D rotating landings because the skeleton stage only has planar displacement: the two stages must differ in the dimension of motion, otherwise the viewer cannot read "this is the second step".

## Motion core
- Once formed, the demo is a vmotion dark-field launch page (graphite look, with film gold accent2 as the only accent color; the nav bar is the shot-engraving mark + vmotion wordmark, and the headline is the brand line "Frame motion. / Craft the shot."), in 1920×1080 native coordinates; frame 1 of the opening already has 12-column layout guides, which fade out once the skeleton is complete
- 10 skeleton pieces (nav bar, color-grading panel card + film picture color block, the shot-engraving mark, three color wheel rings, divider, CTA, secondary button, three metric blocks) fly in in turn at takeoff frames 6/10/15/19/23/27/31/35/39/44, each snapping into place over 16f with an `EASE.overshoot` overshoot, with a `from` displacement of 120-420px + ±7 degrees of rotation (the rotation converges 4f later)
- While the skeleton moves, directional motion blur is applied by real speed (px/frame) (`SpeedBlur` x0.32, capped at 18px), and it is 0 when still
- 19 text blocks start in turn at start frames 58 -> 114: the 112px serif headline first (58/66), then the nav, eyebrow, caption sentence and button text (76-95), the metric numbers (96-102), and finally the mono small annotations everywhere (104-114)
- Per-character 3D: each character holds a deterministic seeded random `dx ±260px / dy ±200px / dz −200→−760 / rotateX ±170° / rotateY ±190° / rotateZ ±120°`, running through `perspective(900px) translate3d + rotateX/Y/Z`, each character landing in 16f with `EASE.snappy`, with depth-of-field blur by defocus distance in flight, and the transform set straight to `none` once `a>=1`
- In-block character spacing adapts: `step = clamp((128 − start − 16)/character count, 0.35, 1.6)` frames: this guarantees that however long the block, it finishes landing before f128, leaving 40f at the tail of the whole page still and breathing (a 1.5% very slow push-in)
- The "finalizing" stroke after settling: the CTA is energized from an outline into a solid gold fill (118-132), the film picture is wiped from a log-gray frame into a warm finished frame by a gold vertical line (124-146), and the three color wheel control points are pushed from the neutral position to a tinted position in sync
- All randomness comes from `rand(i) = frac(sin(i*127.1 + 311.7) * 43758.5453)`, deterministic and seekable

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Skeleton timing | 10 pieces, takeoff frames 6 -> 44 (spacing 4-5f) | The skeleton stage takes the first 30%; compressed into 20f it blurs together with the text stage |
| Skeleton fly-in | overshoot, 16f, displacement 120-420px + ±7 degrees | The same technique as `scanline-assemble-flyin`; with the scanline removed, the order is read through timing |
| Skeleton afterimage | directional motion blur, by speed x0.32, capped at 18px | Appears only in fast segments; permanent blur reads as out of focus |
| Breakpoint between the stages | skeleton complete (f50) -> text starts (f58), leaving 8f, with the guides fading out during that time | Without this half beat the viewer cannot read "this is the second step" |
| Text start points | headline 58/66, small annotations 104 -> 114 | Big text landing first is a readability requirement: if small text lands first the viewer goes to read the small text |
| Per-character displacement | dx ±260 / dy ±200 / dz −200 → −760 | dz is the main force of "coming from afar"; with only dx/dy it becomes a flat scatter-in |
| Per-character rotation | rotateX/Y/Z each ±120-190 degrees | Only large angles give the feel of "flying while tumbling"; ±30 degrees looks merely like jitter |
| perspective | 900px (written into each character's own transform) | 600px on 112px big text distorts too much; above 1400px the 3D feel largely disappears |
| Character spacing | clamp((128−start−16)/n, 0.35, 1.6) frames | The 1.6f upper limit is the lowest speed at which characters are "individually distinguishable" |
| Clear on landing | a>=1 -> transform:'none' | Without clearing, composite layers for 19 blocks remain and a long video drops frames |

## Known pitfalls
- Character spans go through normal layout flow (`display:inline-block`), and the animation only moves transform: do not position characters one by one with absolute positioning, or changing the copy messes everything up
- Space characters must be explicitly stuffed in as non-breaking spaces (in the code `ch === ' ' ? '\u00a0' : ch`), otherwise an empty inline-block span has zero width and the word spacing disappears
- `start` is 19 hand-written numbers; when changing the copy (especially when the character count changes a lot), check again that the last block still finishes landing before f128; `step` only guarantees it within a block, not between blocks
- The content is vmotion's sample launch page (headline / metrics / color wheel annotations), to be replaced with the project's own on adoption; GOLD (graphite's accent2 `#e4c58a`) is the accent color slot, and the CTA text color turning from gold to dark as it energizes must be changed together
- The difference from `scanline-assemble-flyin` is that **there is no scanline**: that card uses the scanline to explain the order, while this one uses the two-stage "skeleton first, text after" to explain the order; do not mix the two

## Reference implementation
demos/effects/assemble-then-type-flyin/
(AssembleThenTypeFlyin.tsx)
