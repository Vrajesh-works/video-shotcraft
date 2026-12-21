---
name: page-turn-transitions
summary: Whole-page block transition. Barn-door-split opens the curtain with double doors (the old page splits in two halves and slides out, the new page rises to meet it)
use_when: Chapter-level page change: the ritual "turning of the page" between two big sections where old gives way to new. Divides labor with the shot-transitions family (camera handoff): that is "an aerial camera moves over", this is "the page itself is a physical object"
duration: single style 150f (establish the prior state 30-40f + transition 24-40f + follow-through and ending >=70f), about 5.0s
energy: medium-high
---

## Intent
The three shot-transitions styles and transition-travel / hidden-cut all treat a page as
a "scene", with the camera moving between scenes. This card treats a page as a
**physical object**: it has thickness, has weight, and can split open. The ritual feel
of the block metaphor is stronger, suited to chapter-level big page changes (feature A
finished -> feature B) rather than shot-level small handoffs. The double door is "the
old gives way": the old page tears open from dead center and slides away while the new
page rises from underneath, suggesting replacement, and is dedicated to old-to-new handover.

## Style selection
| Style | Approach | Use |
|----|------|----|
| A barn-door-split | The old page's two 960px overflow containers are joined in registration, and slide out of frame together outward with ease-in acceleration (horizontal motion blur applied by speed); light from the new page seeps through the crack: the doors' inner 10px cut faces are lit and the door faces near the seam are tinted warm by the light, and the new page rises to meet it with one overexposed light beam at scale 1.08 -> 1. The demo is a vmotion version-replacement on the same layout: a cold-gray old page "Vmotion 3" -> an ember release page "Vmotion 4" (eyebrow title carries the shot-tick logo), with data rolling from old values to new (illustrative values) | Old-to-new handover: before and after a redesign, plan A -> plan B, a version release |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Foreshadow | Before the split, a hairline bright line (with bloom) at the center seam is drawn from the midpoint up and down (20-30f), and at 30-40f the crack eases in open 0 -> 16px into a slit of light | Splitting directly leaves the viewer not seeing where the split point is; a hard on/off flash line reads as a rendering glitch |
| Slide out | Each translateX -/+1000px / 24f, accelerating bezier(0.42,0,0.8,0.25) | An ease-out slide reads as "pushed away", ease-in is what reads as "giving way"; quart-in is too violent and reads as "stop -> the last frame vanishes" |
| New page rising to meet | scale 1.08 -> 1 (snappy 36f, starting 2f after the doors), the overexposed beam decays over ~30f as the doors recede; old and new pages share the same layout and slots | If old and new pages have different layouts, "replacement" cannot be read |
| Torn edge | Inner edge 10px lit cut face (bright -> accent color -> dark) + 620px light tint on the door face near the seam (screen), the doors cast no shadow onto the new page | Without an edge line the two halves read as an ordinary left-right wipe; doors casting shadow into the crack would gray out the light |
| Ending | After the new page settles, a follow-through action (data rolling / checklist ticking) + hold >=30f, with the camera pushing in very slowly 1.5-2% during the hold | R1 |

## Known pitfalls
- The demo was tuned on pages hand-built for the shot. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be re-verified
  against real assets
- One style per seam, same rule as shot-transitions; a block transition is heavier than
  a camera handoff, so **at most 2 times in the whole video**, and two seams in a row
  using blocks reads as PowerPoint page flips
- The two halves must **join in registration with no gap** (inner layer of the right
  half translateX(-960px)); a visible seam at rest gives it away; with real screenshots
  watch the rounding of odd widths
- Both the page before and after the transition need >=30f of stillness for
  establishing / ending; if both ends are moving, the block feel is drowned by motion

## Reference implementation
demos/transition/page-turn-transitions/
(BarnDoorSplit.tsx)
