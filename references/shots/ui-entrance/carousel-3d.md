---
name: carousel-3d
summary: 8 cards sit on a ring and the whole ring spins one full turn (a constant-speed base plus a stepped layer that docks every 45 degrees). Each card only orbits around Y and faces outward like a billboard; front and back layers carry the same texture in the same orientation with backface-visibility:hidden so every card is always upright and never inverted. The card at the front lights up, the caption below the ring changes with it, and the camera stays pinned at a shallow downward angle throughout.
use_when: Looping showcase of portfolios, template libraries and integration lists; background shots or landing page heroes that need a loop with no visible seam
duration: about 5.6s (168f@30fps)
energy: medium (a steady-state motion that can loop forever, with a docking beat every 45 degrees)
---

## Intent
The easiest way to show "a set of things" is to line them up for a horizontal swipe, but a swipe has a start and an end. A ring does not: it loops naturally, and the viewer never feels "it's over" however long they watch. What this card really solves is the classic failure point of a ring carousel: the back of the cards. The solution is a double-sided texture in the same orientation, so seen from inside or outside the ring it is the same upright card, and no frame of a full turn ever shows a mirrored or inverted card.

## Motion core
(Demo version: acid-lime graphite dark field vmotion shot recipe gallery, cards 340x460, radius 700px, native 1920x1080 coordinates)
- The placement formula on the ring is one line: `transform: rotateY(i*360/N) translateZ(RADIUS)`. First rotate to the card's own azimuth, then push out the radius along the new Z axis. This does layout and billboarding at once: the card normal naturally faces outward. The card at the front is pushed another 44px out along its normal (translation only, no rotation), which reads as "selected" when it docks.
- The whole ring spins through the parent: `ring.transform = rotateY(-spin)`, and the cards' own transforms hold only the placement component. **A card never rotates around X or Z**; this is the fundamental guarantee of "always upright".
- The turn angle is not purely constant speed: `turn = 0.5*f/168 + 0.5*stepPart(f)`, and `stepPart` takes one step every 21f (8f docking + 13f smooth move). The constant base keeps the ring always moving (loop steady state), and the stepped layer gives a "push, then dock" every 45 degrees. 8 steps x 21f = 168f is exactly one turn, turn=1 at f=168, so the first and last frames join pixel for pixel.
- Double-sided same-orientation texture: front and back use **the same card face**, and back additionally gets `rotateY(180deg)`, with both layers set to `backface-visibility:hidden`. So you see front from outside the ring and back from inside, and the content orientation is the same. With only one layer, you would see mirrored text when a card turns to the back of the ring.
- Front highlight: `hl = smooth(1 - |azimuth|/26deg)` drives the neon outline, the graphic color (graphite gray to neon yellow-green interpolation) and the push-out amount. The caption below the ring (mono index + 72px name) scrolls up inside a clipping window with the stepped layer to change text, and holds still when docked.
- The camera is fixed and does not move for a single frame: `perspective: 2200px`, ring container `translateZ(-RADIUS) rotateX(-9deg)`. The front card lands at z=0 (rasterized at native size, so text is not blurry), and all motion comes from the ring's spin; this is a "gallery" and not a "roller coaster".
- Ground: a reflective disc of 2.7x the radius plus a 96-tick ring (spinning with the ring) lies flat under the cards with `rotateX(90deg)`. On top of that, a mirrored ring with `scaleY(-1)` using the ground as the mirror (leaf layer at 8% opacity plus a fade-out mask; opacity cannot be put on a preserve-3d container or the whole ring gets flattened).
- Atmospheric perspective: by each card's azimuth, `(1-cos θ)/2`, a base color is laid over the card face (70% at the very back), so the front/back relation of the ring reads at a glance.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Card count | N=8 (azimuth spacing 45 degrees) | 8 cards at radius 700px do not occlude each other front to back; above 12 cards overlap at the edges and RADIUS must grow with them |
| Radius | RADIUS=700px (card 340x460) | Radius / card width of about 2 is the density sweet spot; below 1.5x the cards at the back of the ring squeeze out through the gaps of the front cards and the picture gets messy |
| Speed composition | 50% constant + 50% stepped (21f/step, dock 8f) | Above 70% stepped the ring nearly stops at each dock and the loop reads as "stuttering"; below 30% the dock feel vanishes and it goes back to flat constant speed |
| Turns | 1 turn in the whole piece (8 steps) | Both turns and steps must be integers to loop; non-integers make the last frame jump |
| Perspective | `perspective: 2200px` | A fairly flat perspective for a radius of 700; below 1200 the near cards blow up and it reads as a fisheye |
| Camera pitch | `rotateX(-9deg)` | Just a "slight look down" that exposes the ground disc and tick ring; beyond -20 degrees the ring flattens into an ellipse |
| Highlight window | azimuth +-26 degrees | Too wide and two neighbors are half lit at once so the hero is unclear; too narrow and the whole ring is gray mid-move |
| Reflection | 8% opacity, fade starts at 62% | Above 15% the text in the reflection is readable and fights the caption below |

## Known pitfalls
- Steady-state looping is both a feature and a limit of this card: **it has no beginning and no end**. The stepped docks give a beat, but as the main shot it is still rather flat. It suits background layers, loop footage, or being stacked with foreground text or camera movement.
- Every frame resets the transform of all 8 cards (`rotateY(i*45) translateZ(RADIUS + 44*hl)`). The rotation component is constant, and only the outward push along the normal changes with the highlight. This makes "the cards themselves do not take part in the rotation" visible in the code; do not hang the push-out on the rotation.
- `backface-visibility:hidden` needs a `-webkit-` prefix on some WebKit builds (the code writes both). Without the prefix both face layers are visible at once and the card content piles into a mess.
- The card faces are hand-built shot recipe card placeholders (mono index + generated graphic + big number + name); in production replace them with real screenshots, **and front/back must be changed to the same content**, or the same-orientation premise is broken.
- When the ring turns to the back, the card is a "front facing away from the viewer" (you see the back layer), so the content is always readable, but it also means there is no room for a "flip reveal". For a flip you must give up the backface-hidden approach and start a different one.
- The dark soft-glow background + graphite card faces + atmospheric darkening are a set; after switching to a white background, the darkening layer and the reflection both need retuning (change the darkening to blend toward the background color and lower reflection opacity to about 5%).
- The caption's "current card" comes from the step number of the stepped layer, not from the real azimuth: the constant base makes the ring travel an extra 8.6 degrees or so during a dock, so the front card sitting slightly left is normal. If you change the step proportion, confirm the highlight window (+-26 degrees) still covers this drift at dock.

## Reference implementation
demos/ui-entrance/carousel-3d/
(Carousel3D.tsx)
