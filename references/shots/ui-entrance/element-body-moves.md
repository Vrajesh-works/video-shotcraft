---
name: element-body-moves
summary: Element body feel. Contact-shadow-lift: as a card lifts, the shadow on the table grows and fades in sync, and the paper leaving the table is proven by its shadow.
use_when: Adds "the body is changing" on top of "the position is changing": gives a called-out card evidence of hovering; pairs with 2.5D camera moves and card-by-card call-outs
duration: A 150f 5s
energy: A low-medium
---

## Intent
All the motion cards in the library handle "the position is changing": flying in, sliding, bouncing, with the element itself always a rigid body. This variant handles **the body is changing**: it gives hovering a believable piece of evidence. When a card lifts, the shadow directly under it grows and fades in sync, the paper leaves the table, and the staging principle supplies the physical line for a 2.5D camera move. The difference from CameraMotionBlur: shutter trails are the camera's business, while lift off the surface is the body's business.

## Variant selection
| Variant | Method | Use for |
|----|------|------|
| A contact-shadow-lift | On a table seen from an oblique top-down angle (rotateX 24 to 20 degrees), the card moves translateZ 96px along its normal + scale 1.05. The shadows are two independent bodies lying on the table at z=0 (contact core + ambient shadow) that grow, blur, fade and shift toward the unlit side as the card lifts. The called-out card drops back with an 8f in-cubic + 2f slight press (card shell), and the last selected card springs up and then stays in the air | Card-by-card call-outs; lift-off groundwork for 2.5D segments |

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A lift amount | 2D: -28px + scale 1.08; 2.5D oblique top-down: translateZ 96px + scale 1.05 (visible screen displacement 40-50px) | Locked by precedent: do not use when the visible screen displacement is under 12px (see known pitfalls) |
| A shadow | Independent divs (2D uses an elliptical radial gradient; 2.5D uses a rounded rectangle of the same shape as the card + blur): contact core alpha 0.32 to 0.14, blur 3 to 25px; ambient shadow alpha 0.09 to 0.22, blur 14 to 54px, offset to the lower right; the card body carries no outer shadow | A box-shadow follows the card and cannot give "the shadow stays on the table" |
| A landing | scale 0.99 press for 2f then 5f rebound to 1 | Without a slight press it reads as floating down, with no weight |
| Ending | After the last card is selected, hover for about 50f | For a loop, make the last card drop back the same way |

## Known pitfalls
- The demo passed tuning on grayscale / placeholder material; the parameters are a starting point, not final for production, and on first real use must be re-verified with real material.
- A's small-amplitude boost precedent: the original 8px lift was not perceptible and only passed when boosted to 28px. In real use never dial it back below 12px; better not to use it than to use it weakly.
- A lifts only one card at a time: if two leave the table at once, the viewer cannot find which one was called out (P4).
- Sound: a light suction on lift and a gentle set-down on landing (sound-design section 4.5).

## Reference implementation
demos/ui-entrance/element-body-moves/
(ContactShadowLift.tsx: three vmotion shot recipe cards "Pick your shot." on a porcelain oblique top-down table, sweep, sweep, select; the selected card is a Logo sting with a mark)
