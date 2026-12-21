---
name: graze-face-tour
summary: a steeply tilted, surface-hugging close-up tour: the camera skims low over the UI surface (sidebar tree / top bar / list as terrain), and the page text starts out floating above the interface with a same-shape soft shadow, then drops onto the interface in sequence, accelerating, as the camera advances
Use for: feature-area tours (flying over the UI as scenery); with a dark field + neon rim light for a product "inner world" section; interface content debuts region by region
duration: a single segment of 4-5s; multiple segments can be chained to extend it
energy: medium-high (the camera keeps advancing and elements keep landing, high information density)
tags: ui-entrance
---

## Intent
Shoot the UI as terrain: a steeply tilted close-up turns the sidebar tree, navigation and list rows into landforms sweeping past, and a shallow depth of field reinforces the "hugging the surface" feel. The key idea is **text dropping through the air onto the surface**: text/components do not fade in place, they float above the interface (raised on the 3D z axis), cast a same-shape soft shadow onto the interface while in the air, and drop onto it in sequence, accelerating, as the camera advances, with the shadow converging and vanishing as the height falls: the viewer sees the interface "complete itself" as the camera passes. The shadow is the perceptibility lifeline: without a shadow, floating reads as an ordinary displacement entrance; with a shadow, the spatial relationship is established instantly.

## Motion core
- Camera: CSS perspective + rotateX/rotateY at a steep tilt (the camera almost grazes the surface sideways), advancing continuously along a path over the interface; shallow depth of field = blur that strengthens with distance
- Floating elements: initial float height H about 120-180px (lifted along the surface normal), easeFall accelerating drop + soft landing (no bounce on landing, or a very slight one)
- Same-shape soft shadow: the element is rendered in place as a blurred, darkened shadow, and blur/offset/opacity all vary with the current float height (high = large, blurry and faint shadow; landed = shadow coincides with the body and vanishes)
- Staggered landing: each element's landing time is arranged along the camera's direction of travel (first passed, first landed), so the interface "completes itself in turn" in front of the camera
- A long shot can be split into chained segments: adjacent segments cross-fade at the seams (precedent: opacity windows that do not overlap produce a black flash frame)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Float height | 120-180px | Under 80px neither the shadow nor the displacement is readable; over 250px the landing slams too hard |
| Shadow parameters | blur/offset/opacity converge linearly with height | A shadow that stays constant regardless of height = sticker feel; the landed shadow must go to zero |
| Landing stagger | arranged by camera direction of travel, normalized 0.2 -> 0.85 | Landing all in the same frame reads as a switch; landing out of order reads as a bug; **stagger = staggered start points but overlapping, parallel falls**, and serial waiting (one finishes landing before the next starts) was cut |
| Fall curve | easeFall accelerating + soft landing | An ease-out fall reads as a balloon drifting down; the sense of gravity comes from acceleration |
| Segment relay | adjacent segments cross-fade >=8f | Opacity windows that do not overlap cause a black flash (rework precedent: pure black frame at f100) |
| Depth of field | blur strengthens with distance | All sharp reads as flat scrolling; only a shallow depth of field gives the "hugging the surface" feel |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- Do not let floating elements get swallowed by the ambient darkening band: airborne elements need a follow light / a ~1.3x brightening, otherwise the floating state is imperceptible, which is the same as not doing it
- Division of labor with space-camera-moves / tension-camera-moves: those two cards are camera language itself; this card is the combined signature of a surface-hugging camera position **+ elements landing**, and if half is missing, use a camera card instead
- **Precedent on landing rhythm semantics** (a counter-example pair with neon-frame-orbit-drop): in this card the tour shot = staggered and parallel; a whole-scene entrance shot must have everyone land in the same frame (that card's staggered version was cut). Choosing the wrong grammar gets both cut
- The original (clickup-30) is one continuous upward long take; the replica uses three chained segments with the segment switches hidden in cross-fades. If you do a true single long take in real use, the path planning cost is much higher

## Reference implementation
demos/camera/graze-face-tour/
(GrazeFaceTour.tsx)
Original source: clickup-30.mp4
