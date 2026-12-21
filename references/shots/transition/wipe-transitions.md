---
name: wipe-transitions
summary: Geometric wipe transition: blinds-slice venetian blind slicing (12 3D blades flip staggered into a wave, and after the wave sweeps through the whole page changes from A to B)
use_when: A general transition where neither the old nor the new page moves and one geometric boundary sweeps across to complete the handoff; it does not depend on a suitable element in the composition and works anywhere
duration: prior state >=20f + wipe ~56f + ending >=40f, about 4.4s (132f)
energy: medium
---

## Intent
The transition library already has three families: travel-through (diving in), hidden cut
(covering the cut), and block (the page is a physical object). This card is the fourth
family, the **geometric wipe**: neither the old nor the new page moves, and one geometric
boundary sweeps across to complete the handoff, with the shape of the wipe being the
semantics: a strip sweep is "venetian blind blades flipping one by one to change the
page". Difference from shot-transitions style C portal (an element-mask wipe): C uses a
real element in the page as the mask (dependent on the composition), while this card is a
pure geometric shape, and its generality is its positioning. It suits horizontal
progression and page-turn semantics.

## Approach
| Style | Approach | Use |
|----|------|----|
| A blinds-slice | 12 true-3D blades of 160px (preserve-3d two-sided panels: the front is a slice of A, the back a slice of B pre-rotated 180 deg, backface hidden), sharing a 1900px perspective and rotating rotateY 0 -> 180 deg around their own vertical axis, staggered into a wave; when standing edge-on the dark slot behind the blade shows | Page-turn / progression semantics; pages with a horizontal reading flow |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Wave | Starts at 24f, blade i starts at 24 + 28*(i/11)^0.78 (interval 3.4f -> 2.1f, flipping faster and faster); each blade has a physical spring damping 13 / stiffness 75 (~13f to 180 deg, ~5 deg overshoot settling back) | Only with 4-5 blades turning at once does it read as a "wave"; with EASE.out the first stagger interval is 9f, and idling after the first blade makes the wave drag |
| Blade lighting | The face turning away from the key light darkens by 0.5*sin θ (gradient along the blade width), the face turning toward the key light gets a screen highlight grazing across at ~35 deg, and a 2px lit hairline on the blade edge is proportional to sin θ; the dark slot #1d1712 -> #120d0a that shows when standing edge-on is the boundary line | The true-3D dark slot + lighting is itself the "bright line" of the wipe boundary, so no SVG seam line needs to be stacked on top |
| Mask removal | After the last blade's spring converges (|θ-180 deg|<0.3 deg for 4 consecutive frames, demo ~80f), unmount all 3D blades and render the B page directly | opacity 0 does not count as removal; a leftover clip-path / 3D layer ruins true stillness, and text in a 3D layer is also less sharp than flat |
| Ending | Settles ~50f after mask removal (>=40f; the masthead hairline is redrawn once, camera 1.02 settles back to 1) | R1 |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- The wipe boundary must carry a bright line / highlight; a wipe without a bright line
  reads as a PPT transition, which is the crux. This style uses the dark slot revealed
  when the blades stand edge-on + the lit hairline on the blade edge as the boundary
- Geometric wipes at most 2 times in the whole video, and do not use them back to back
  (two "boundary sweeps" read as templated)
- Mask removal must wait for the last blade's spring to converge (~80f); unmounting one
  frame early makes the blade jump out of place and gives it away
- The two pages need high contrast (demo: warm white paper vs a full-page vermilion; the
  two pages are two consecutive pages of a vmotion publication, with the masthead
  being the vmotion wordmark, giant words "Frame." -> "Craft."), and the layout
  grid is best isomorphic with the blade width (12 columns x 160px); two pages in the same
  color family show only the dark slot when flipping
- The vignette / grain is drawn only once on the outermost layer, not into each page (each
  blade slice would carry its own section of vignette, and the blade seams give it away)

## Reference implementation
demos/transition/wipe-transitions/
(BlindsSlice.tsx)
