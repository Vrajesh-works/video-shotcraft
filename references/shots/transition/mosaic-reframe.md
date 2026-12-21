---
name: mosaic-reframe
summary: 12 tiles continuously morph among three layouts, a regular grid, a feature mosaic and a diagonal cascade string, with position and width/height each interpolated and slight per-tile staggering, with holds between segments
use_when: A display transition for "many ways of seeing the same content": showing the layout capability of portfolio / template library / photo album products
duration: about 7.1s (214f@30fps; fade-in 0-22f / hold A / A->B 56-92f / hold B / B->C 132-176f / hold C until 214f)
energy: medium (continuously flowing rearrangement, no burst point, an unhurried temperament)
---

## Intent
Let the viewer see "the layout itself thinking": the same 12 pieces of content go from
a tidy archive state (grid) to a curated state with primary and secondary (feature
mosaic), then to an attitude-laden dynamic state (diagonal cascade).
## Motion core
- The three layouts are hard-coded as coordinate tables in native 1920x1080 pixels
  (content area x 96-1824, y 212-984): A = 4x3 regular grid (gap 24); B = 6x4 cell
  mosaic (first tile takes a 3x2 large slot, gap 16); C = portrait photo paper 300x372
  spread diagonally along (850,214) -> (1724,930), with `rot = -15 deg + i*3 deg` increasing rotation
- Each tile interpolates center x/y, w/h and rot **independently**, not via an overall
  transform scale. The width and height really change, so rounded-corner shadows do not
  distort. Position arrives first; w/h converge 2f later and rotation 4f later, and the
  B->C rotation carries one light overshoot (bezier 0.45,0,0.3,1.22)
- Move curve bezier(0.75,0,0.15,1) (slow start -> rapid travel -> long-tail soft
  landing), 26f per tile for A->B and 30f per tile for B->C; mid-way a sin envelope on
  the segment progress lifts the tile (3.5% enlargement + a larger, softer shadow), and
  it settles back on landing
- Causal drive: the accent-color capsule of the segmented control Grid / Mosaic / Cascade
  in the top right slides to the next position first (snappy 12f, stretching horizontally
  on the way), and the tiles start rearranging 4f later (parent moves first, children follow)
- Stagger: A->B sweeps by index, dense first then sparse (10f span); B->C spreads out at
  equal intervals one after another like dealing cards (14f span). From B->C on, the
  stacking order switches to "later ones on top" (state B has no overlap, so the switch is invisible)
- Three states, three tones: in state B the main image carries serif large captions
  (Featured shot / Golden Hour / Shot 01 · Crash zoom · 4.5 s rising word by word); in
  state C the tiles grow a 14px photo-paper white border, a serif large title + sub line
  rise in the bottom-left whitespace, and the last frame is a complete poster
  (the demo is vmotion's 12-shot storyboard: header logo + wordmark + Storyboard,
  ending with "Every shot, in sequence." + the brand tagline)
- Opening: 12 photos rise staggered along the diagonal (16f snappy), and the camera
  pushes in very slowly 1 -> 1.025 throughout

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Segment duration / hold | A->B 26f, B->C 30f; hold A 30f, B 36f, C 34f | The hold is the breathing spot for reading the layout; squeezed to <20f the three segments blur into one |
| Control -> tile lag | 4f | 0 = cause and effect cannot be read; >8f looks like the control is broken |
| Stagger span | A->B 10f, B->C 14f | 0 = the whole layout flickers mechanically; >24f the wave upstages the layout itself |
| Cascade parameters | Photo paper 300x372, center spacing about (79,65)px, rot -15 deg + 3 deg per tile | The increasing rotation is the soul of the "string"; equal angles degrade into a slanted grid |
| Mosaic large slot | First tile 3x2 cells | Swap the slots table to rearrange primary and secondary; make sure there is one anchor slot >=2x2 |
| Lift envelope | scale +3.5%, shadow elevation 6 -> 40 | Too large looks like pop-ups flying around; 0 reads as flat sliders |
| Tile content | SVG procedural photos (viewBox + slice ~ cover, eight warm film-style looks) | When swapping in real photos, keep the overflow:hidden rounded container + object-fit: cover |

## Known pitfalls
- Independent interpolation of center and width/height means you **cannot** switch to
  `transform: scale`; the width/height animation causes child elements to reflow, so use
  `object-fit: cover` for images
- The last tile of segment C deliberately runs past the bottom edge of the frame; the
  frame crop is part of the composition. C's diagonal has to avoid the top-left wordmark
  and the top-right control, leaving the bottom-left for the title
- Portrait photo paper crops a landscape photo to a middle strip: put the photo's subject
  near the horizontal center of the picture; the sun in the main image sits to the right
  to make room for the bottom-left caption
- The stacking order can only be switched in a state with "no overlap" (the B->C jump
  frame); changing zIndex partway through an overlap shows tiles jumping layers
- After segment windows + stagger + lag stack up, the last tile of B->C settles only at
  about 176f. To add more segments, compress the earlier segments rather than push later

compress the earlier segments rather than push later (make sure everything has settled before t=1)

## Reference implementation
demos/transition/mosaic-reframe/
(MosaicReframe.tsx)
