---
name: neon-frame-orbit-drop
summary: After the neon frame has been drawn first, the camera orbits the page in an arc from left to right while all components / text of the page drop from the air and fit into place on the **same frame** (same-shaped soft shadows converging in sync). An all-at-once entrance placement inside the frame.
use_when: A one-time grand entrance of a single UI page (as opposed to a tour / area-by-area reveal); the main visual unveiling of dark-field neon-toned segments; the sister shot of neon-frame-forerun
duration: Frame draw about 0.5s + rotation & simultaneous landing about 2.5s + settling about 1s; whole segment about 4.7s (140f, rotation finishes by 128f, leaving the settle)
energy: medium-high (a one-time big move, still once settled)
tags: effects, camera
---

## Intent
The twin variant of neon-frame-forerun: the same frame first, content after, but the camera is not fixed: it rotates in a continuous arc from a left-side viewpoint of the page to a right-side one, while all components land from the air during the rotation. The crux is **simultaneous fit**: all components and text rise and fall on the same frame, fit on the same frame, and their soft shadows vanish in sync. This is the grammar of an "all-at-once entrance" (precedent: the staggered version was rejected with "it should be all components and text fitting down from the air at the same time"). Staggered landing belongs to the tour shot (graze-face-tour); a one-time reveal of a single page must land together, and the rhythmic meanings must not be mixed.

## Motion core
- Neon frame drawing: a gradient neon frame is drawn in about 14f (same as neon-frame-forerun).
- Viewpoint arc: a continuous arc rotateY +38 degrees to -26 degrees (perspective origin following from 30% to 64%, approximating a camera orbit), running through the whole piece.
- Simultaneous landing: all elements share one LAND moment (normalized about 0.52): they leave the ground, hover, descend through the air and fit on the same frames. The FloatWrap same-shaped soft shadow (blur / offset / opacity by height) converges for all in sync.
- A cluster of background neon tube frames sets the scene and gives way after the main panel settles.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Landing simultaneity | All elements rise and fall on the same frame (zero stagger) | **The crux**; any stagger reads as tour grammar (see the precedent ruling's words above) |
| Viewpoint arc | rotateY +38 degrees to -26 degrees, perspective origin following | A small arc reads as shaking; rotating without landing is spinning in place |
| Rotation x landing coupling | Landing window centered on the rotation travel | Landing after the rotation finishes means two separate scenes; still rotating after landing means no way to wrap up |
| Hover height / soft shadow | Same as graze-face-tour (100-180px, shadow following height) | A shadow that cannot be perceived is not done (cumulative precedent) |
| Frame draw | About 14f drawn | Same as neon-frame-forerun |

## Known pitfalls
- The parameters passed two rounds of tuning on placeholder material and are not final for production; on first real use they must be re-verified with real material.
- **Precedent on landing rhythm meaning** (this card and graze-face-tour are counterexamples of each other): the tour shot = staggered starts + overlapping parallel falls; the all-at-once entrance shot = everything on the same frame. Choosing the wrong grammar gets rejected on both sides.
- Division of labor with neon-frame-forerun: that card has a fixed camera, with staggered landing + page lighting meshing as three layers; this card has a rotating camera + simultaneous landing. Pick one per segment and do not use them back to back (the same frame language repeats).
- The arc rotation approximates with a perspective origin and is not a true 3D camera orbit, so at extreme angles the frame glow deforms somewhat flat. If real use needs a large-angle orbit, consider a true 3D scene.

## Reference implementation
demos/ui-entrance/neon-frame-orbit-drop/
(NeonFrameForerunOrbit.tsx)
Original film source: none (no corresponding original segment)
