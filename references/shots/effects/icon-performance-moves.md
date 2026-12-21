---
name: icon-performance-moves
summary: icon performance: attention-bounce (the icon bounces repeatedly in escalating heights + squashes on landing + the camera is drawn in)
Use for: half-screen-scale icon close-up sections; introducing a new feature
duration: 156f (5.2s)
energy: building up, an introduction
tags: interaction
---

## Intent
The first batch in the library's icon-animation category: the icon is a performer the camera is pushed up against, not a micro-interaction in a UI corner. attention-bounce is the macOS Dock vocabulary: the vmotion app icon in the Dock bounces in place 4 times, each higher than the last (0.35 -> 1.2 times the icon height), squashing flat on each landing (on the last bounce 1.2x wide and 0.8x tall) + ripple splash dots; the neighboring icons gradually go out of focus, and on the highest bounce the camera nudges 8% toward it (drawn in); after it settles, a "New in Vmotion" feature panel pops open: "user attention" is edited into the narrative.

## Method
| Form | Method | Use for |
|----|------|------|
| A attention-bounce | Projectile bounces (duration proportional to the square root of the height) escalating + speed stretch in the air + a 2f squash on landing + ripple splash dots; neighbors rack-focus out of focus, the camera jumps to scale 1.08 at the peak, and on settling a corner tag is triggered + the panel springs open | Introducing a new feature: "look at me" -> the camera looks at it -> it opens the panel |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Icon size | 360-400px tall (a half-screen close-up; demo icon 360) | A small icon in a corner performing goes unseen: the performer must take center stage |
| Escalating bounces | 4 bounces at 0.35 -> 0.6 -> 0.85 -> 1.2 times the icon height, airtime 14/18/22/26f (proportional to the square root of height) | Equal-height bounces read as loading; escalation is "getting louder with each call"; a duration that does not follow height reads as weightless |
| Landing squash | 2f of contact, squash amount escalating 0.1 -> 0.2 (last bounce 1.2x wide and 0.8x tall), the last bounce damped with a cosine settling back to steady | Without squash there is no weight |
| Camera push-in | last bounce 72-90f smooth push of 8%; neighbors 30-96f defocus to 7px, desaturate 30% | The camera action stages the viewer's point of view of being "drawn in" |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- The bell-swing-alert (bell swing) from the same batch was dropped with no note: pivot-swing type icon performances have doubtful chemistry, so for new icon performances prefer bounce / burst types
- The first version once left the frame (the highest point of the last bounce pushed out the top); work out the bounce height and the margin above the frame in pixels first (demo: ground 960, icon 360, last-bounce apex 168px, about 119px after the 8% push-in)
- Sound: a "duk" on each landing with rising pitch, and a light "ding" when the panel pops out

## Reference implementation
demos/effects/icon-performance-moves/
(AttentionBounce.tsx)
