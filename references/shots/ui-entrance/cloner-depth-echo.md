---
name: cloner-depth-echo
summary: Clone column. The main card instantly "photocopies" 7 translucent clones that line up in a diagonal depth column; after a beat all of them accelerate back into the original, merging with a bounce.
use_when: Selling points about "many copies / multi-tenant / scale / batch processing"; says "one = many" in a single shot
duration: 138f (about 4.6s)
energy: medium (display-then-gather type)
---

## Intent
A UI translation of the Spline/C4D Cloner vocabulary: one main card "snaps" out 7 clones that line up evenly backward along the Z axis (spacing 250px, opacity dropping 100% to 28%, so the farther ones keep only an outline), popping out in a stagger to form a column. It holds about 32f so the viewer can count "there are many", then all of them accelerate with ease-in back into the original, which bounces 1.06x at the moment of merging to close the move. The demo grounds "one = many" in a concrete selling point: one vmotion render card (launch-film) x 8 shots; at the merge the 8 shot slots at the bottom of the card all light up and the title lands as "One prompt. / Eight shots.". Its division of labor with depth-layer-moves parallax (different content in layers) is that this is an evenly spaced echo array of **the same content**, so the meaning is scale and not space.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Depth layout | True 3D perspective, perspective 1500, vanishing point at top left (360,120); clone translateZ = -250*idx, plus dx=-58*idx / dy=-6*idx | **The crux**: with pure translateZ and the vanishing point dead center, the clones are all hidden behind the original (imperceptible); moving the vanishing point to a corner of the frame makes the recession itself line the column up toward that corner |
| Clone count / spacing | 7 clones / 250px | Fewer than 5 does not read as a "column"; more than 9 and the tail blurs into a clump |
| Falloff | Opacity 100% to 28% linear; fill fades out leaving only an accent-colored outline; farther ones get an extra 0 to 1.6px depth-of-field blur | Fainter and more "outline only" with distance is the evidence of depth; clones keep only the top bar + polyline + shot number, and should not repeat the big readout (it piles into gibberish) |
| Spread / pull back | Spring stagger 2.2f per clone (damping 15, one light overshoot); pull back is a strong ease-in over 10f, all in sync, with trail blur by depth speed | The spread is staggered (copy feel) and the pull back is synchronized (gathering feel); the asymmetric rhythm is by design |
| Hold | 32f, with the camera pushing in very slowly 2% and the column drifting slightly in parallax | Too short and "many" cannot be counted; fully still is a dead frame |
| Merge | Main card single sine pulse 1.06x + one accent outline glow (14f decay); on the same frame the shot slots all light and the counter rebounds | A pull back with no bounce reads as a fade-out; the bounce is evidence of mass |
| Counter | Bottom left 260px "xN", rolling one notch for each clone that pops out (5f, the outgoing notch moves up and fades with vertical speed blur) | The counter turns "scale" from a picture into a number; do not clip the rolling notch with overflow, which clips the glow into a box |

## Known pitfalls
- The demo is tuned on a hand-built vmotion render card (lime dark field); the parameters are a starting point, not final for production, and on first real use must be re-verified with real material.
- Clones must be rendered from back to front to keep occlusion correct; unmount them when opacity is at or below 0.005.
- The other two items in the same batch of 3D channels (thick slab turntable rejected, corridor revisit later): pure display type 3D camera moves have questionable compatibility. This card gets through on the narrative action of "spread then pull back", so do not degrade it into a static column display in real use.
- Sound: a string of small staggered "pops" for the spread, one rising whoosh for the pull back, one solid "thump" on the merge.

## Reference implementation
demos/ui-entrance/cloner-depth-echo/
(ClonerDepthEcho.tsx)
