---
name: fui-hud-moves
summary: FUI/HUD reticle bite: reticle-lock-on, a viewfinder made of four L-shaped corner marks flies in from off-screen, overshoots and bounces back, then bites shut to lock onto the target
Use for: any "look here" call-out of a target (replaces drawing an arrow or red circle, and the picture does not freeze)
duration: 2-3s (demo 90f)
energy: medium-high (the bite frame is the hit point)
tags: ui-entrance
---

## Intent
A motif from sci-fi fictional interfaces (Jarvis/Territory) that can be neutralized: capture in motion. Four L-shaped corner marks charge in from off-screen, overshoot and bounce back, and bite shut with a "click" onto the four corners of the target element + pop a label. Division of labor with freeze-annotate: that card freezes the picture to annotate, while this card calls out a target while things keep flowing.

## Forms
| Form | Method | Use for |
|----|------|------|
| A reticle-lock-on | The four L corners = four mirrored copies of the same pair of rectangles; the fly-in (10f out cubic) and the contraction (2.2x -> 0.94x -> 1 overshoot and bounce back) are decoupled; on the bite frame the target brightens slightly + the label pops with back easing | Calling out a target; hitting a strong beat of the sound effect |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Fly-in travel | charges in from >=1000px off-screen | A short travel reads as "corner marks appear" and not "they pounce" |
| Overshoot | contracts past to 0.94x and then bounces back to 1 | Without overshoot there is no "click" feel of the bite |
| Bite frame | white overlay flash on the target 0.55 -> held at 0.28 + the label pops on the same frame | If the slight brightening and the label are on different frames it falls apart |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- At most 2 times per video: using it repeatedly reads as a military template; the two locked targets must be different
- Sound: one "click" on the bite frame (a mechanical click rather than a game UI sound, within the S1 boundary)

## Reference implementation
demos/effects/fui-hud-moves/
(ReticleLockOn.tsx)
