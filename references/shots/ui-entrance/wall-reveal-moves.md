---
name: wall-reveal-moves
summary: Two variants of whole-wall batch entrance: bento cell-by-cell light-up and blueprint line-draw formation. Everything reveals in place without displacement, complementing deck-deal-flyin's fly-in displacement type to form a category matrix.
use_when: The overall reveal of feature walls / card walls / whole-page interfaces; segments where the content is already in place and needs to "appear" rather than "pour in"
duration: about 5s per variant (A 150f / B 150f @30fps, including the establishing hold and still ending)
energy: medium
---

## Intent
For "how does a wall of content make its entrance" the library previously had only one answer, deck-deal-flyin: high energy, displacement type, "things pouring in". But not every wall should pour in: a brand segment should be solemn, and "from design to the real thing" needs to tell a process. What these two variants share is a **non-displacement batch entrance**: elements appear in place, the layout holds from the first frame, and the viewer watches "a wavefront of state change sweep across a wall" and not "objects flying". Selection starts with one question: should this wall "pour in" or "light up"? The former goes to deck-deal-flyin, the latter to this card.

## Variant selection
| Variant | Method | Use for |
|----|------|------|
| A bento-light-up, cell-by-cell lighting | A dark-field 3x2 bento wall (two rows with complementary wide and narrow cells 600/420/420 and 420/420/600, dark card faces) is dimmed on standby, an accent-colored comet streak traces each cell's outline in turn and its content brightens and floats up right after; once all are lit the camera slowly pushes in and settles. The eyebrow above the wall is the vmotion mark + wordmark, and the main title is "Every shot, tuned in one place." | Solemn content / dark-field brand segments; a steady-paced feature overview |
| B wireframe-draw-on, blueprint line formation | The interface is first drawn in groups as a thin-line SVG blueprint, then an accent-colored glowing vertical line sweeps from left to right and where it passes the wireframe becomes the real interface (the demo is the vmotion workbench, with the lens mark drawn inside the sidebar logo square) | "From design to the real thing / from idea to product" narratives; the first overall reveal of a product |

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A beat | hold 20f, then each cell activates at 12f intervals (six cells fully lit at about 96f), then scale 1 to 1.04 slow push over 25f (bezier 0.33,0,0.2,1), then a still ending | The 12f cascade is the balance point between "cells distinguishable one by one" and "the whole wall dragging"; with more cells it can be pressed to 8-10f, but the even spacing itself is the source of this variant's solemnity, so do not copy the deal's acceleration |
| A single cell | Dark state opacity 0.18 + translateY 20px; SVG rect pathLength=100 stroke over 8f: a comet segment of 22% of the perimeter (#e8b45e 6px Gaussian glow + #ffe3ae 2.5px bright core) leads, leaving a 1.5px thin border behind; once the stroke is past half (+6f) the content pops out with back-out(0.3,1.4,0.5,1) and brightens back to place over 8f; 12f after the stroke finishes the streak anneals to a 0.4 steady-lit thin border | The stroke and the content pop-out must **hand off, not sync**: starting on the same frame reads as the whole cell flashing in; the glow pulse in the middle of lighting uses a lit*(1-lit)*4 parabola, with peak amplitude varied slightly by per-cell seed (sine hash, no true random) |
| B line drawing | hold 20f, then groups finish drawing in 30f each, staggered: sidebar from 20f / top bar from 30f / 6 cards from 40+i*3f / line chart from 52f; SVG pathLength=1 + dashoffset 1 to 0, blueprint cool gray-blue #6c7894 (outer frame 1.6px / inner parts 1.25px) round, light blue 24px dot grid base + card-corner crop marks | Group stagger is the source of the feel of "a hand drawing"; all starting on the same frame reads as a printer; placeholder lines inside cards are further staggered by +3f, with lengths varied slightly by seed hash |
| B solidify | 88-118f: the solid layer's clip-path inset(0 right% 0 0) expands from left to right over 30f, bezier(0.55,0,0.25,1); the leading edge is followed by a 4px accent vertical line (#ffc46b + double-layer glow boxShadow), fading in at 86-92f and out at 112-120f; behind the line, a 260px fading warm glow (the residual warmth of fresh development) | The line position and the clip front must be driven by the same scan value, or asynchrony reads as a glitch; leave about 6f of breathing room between the line-drawing and scan sections (82 to 88f), since scanning right after the wireframe finishes reads as rushing |
| Still ending | After both variants' motion has fully settled, true stillness of at least 15f (counted from the end of the slow push in A, and from the scan line fading out in B) | R1 breathing precedent: during the still period every property is locked, including glow / shadow / highlight residue |

## Known pitfalls
- **The demo passed tuning on grayscale / placeholder material; the parameters are a starting point, not final for production, and on first real use must be re-verified with real material.**
- The accent outline / scan line of A/B fall under "single-point high-quality light effect" (compliant within Q4's three constraints), but one film lights a whole wall at most once (P4 technique deduplication): using A and B in the same film counts as two whole-wall light effects, so pick one.
- B's wireframe geometry must align pixel by pixel with the solid layer's layout (the demo hand-lays it per FakeDashboard A); changing material means re-laying the wireframe, and if they do not line up the elements jump position the moment the scan line passes, which is obvious at a glance; changing the brand name / logo also counts as changing material (the text width changes and the elements after the breadcrumb all shift right), so line lengths must be re-aligned to the measured text widths of the solid layer.
- Both variants are "reveal in place"; do not mix in displacement entrances (such as adding a translateX fly-in during the cell lighting). For displacement needs go to deck-deal-flyin; a hybrid ends up like neither.
- A's dark state opacity 0.18 only works on a dark base (#2a2a28); on a light base dimming reads as a fading glitch.

## Reference implementation
demos/ui-entrance/wall-reveal-moves/
(BentoLightUp.tsx / WireframeDrawOn.tsx)

Implementation status: both variants have reference implementations.
