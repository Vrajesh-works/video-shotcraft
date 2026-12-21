---
name: list-reveal
summary: Six vertical menu items find their place one after another at 10f intervals, scaling in and settling with a soft back overshoot, while the whole list container drifts upward at constant speed throughout. The per-item entrance and the overall drift are two unrelated layers of motion.
use_when: Entrances of navigation / sidebar / settings panels; any UI segment where "the interface grows itself", and also a low-energy base while narration sets things up
duration: about 4s (120f@30fps)
energy: low (a steady beat with no peak; the drift keeps the picture from going dead)
---

## Intent
Fading list items in one by one is among the easiest motions to make stiff: each item stops when done, and the picture is completely still between two items. This card's answer is to add a slow drift on the container that is independent of the per-item entrances: locally the items "find their place", while the whole "breathes". The viewer can read every item, yet no frame from start to end is pinned dead.

## Motion core
- The two layers of motion are fully decoupled: the container `translateY(DRIFT/2 - DRIFT*f/(N-1))` only takes the global frame and is a constant-speed drift through the whole piece (demo: 96px total at 1920 coordinates, +48 to -48, about 0.8px/f); each item only takes its own local window, and neither takes part in the other's calculation.
- Per-item entrance: start `2 + i*10f`, window 24f. A stagger of 10f is one notch slower than the usual UI stagger: it is the interval of "can be read", not of "spread out quickly". The window is 2.4x the stagger, so 2-3 neighboring items move at once and the queue flows.
- The place-finding motion is led by scale: `scale(0.82 to 1)` with `translateY(44 to 0)` + focus blur 8px to 0. The viewer perceives "from faint to solid, growing into place" rather than "flying up from below".
- Soft overshoot `bezier(0.3, 1.18, 0.5, 1)` (about 1.5%): a very small amount, whose job is to turn the landing frame from "stop" into "latch".
- Follow-through: icons settle 2f late, right-side shortcut keys / badges 4f late; opacity `min(1, lin*2.2)`, fully solid by 45% of the travel.
- The current item (Home) is the only highlight in the piece: a solid porcelain-white bar + one sweep of light after landing (Q4); the other items are dark graphite surfaces with hairlines.

## Parameters (the demo uses native 1920x1080 coordinates)
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Item count | 6 (Home ... Sign out) | The last item starts at 52f and settles at 76f, leaving about 44f of tail for the viewer; above 8 items the stagger must be compressed or the last item eats the tail |
| stagger | 10f per item | 10f is "readable item by item"; compressing to 4f becomes one spread-out (a different technique), and above 16f the beat falls apart |
| Per-item window | 24f | A window 2.4x the stagger makes neighbors overlap; equal values become hard item-after-item joins |
| Starting scale | 0.82 | The scale at which it is "already recognizable as an entry"; below 0.5 it reads as popping up from zero and gets confused with pop techniques |
| Start offset / blur | 44px / 8px | The offset must be smaller than the row pitch (92px row height + 14px gap), or items interpenetrate |
| Overshoot | soft back about 1.5% | Small enough to be almost unreadable; with a spring or more overshoot, six items shaking in succession look cheap |
| Container drift | Constant 96px throughout (about 0.8px/f) | The total is 2x a single item's offset and an order of magnitude slower, reading as "the picture is breathing"; when the speed nears the item entrance speed, the two layers merge into one thing |
| Opacity slope | `min(1, lin*2.2)` | Dropping to 1 shows semi-transparent items over the background, especially dirty on a dark field |

## Known pitfalls
- The container drift is constant and runs the whole time, and the last frame stops at -48px, not 0: this motion **does not return to place at the last frame**. To loop it or align positions with the next shot, replace the drift with a settling curve or add a reverse soft ease-in at the end.
- When the item count changes, recompute the stagger: the last item's start is `2 + (n-1)*10f`, plus the 24f window, and leave at least 30f of tail.
- Row width 700px, labels `nowrap`: longer labels (other languages or longer English) will hit the right-hand shortcut keys, so widen when changing copy; the total list height is about 644px, and before adding items check that the first and last items stay in the safe zone after drifting (demo drift range y 188-928).
- The drift direction (up) matches the per-item offset direction (44px to 0, also up). This is deliberate (same-direction stacking is smoother), but the two speeds must stay an order of magnitude apart, or it reads as "all floating up together" and not two layers.
- The right-hand title waits until the list is half laid out (46f) before entering: the opening gives the list only one protagonist (Q5), or viewers hunt back and forth between two spots.
- The icons are monochrome line icons; only the current item uses a solid highlight and the unread badge uses the accent color. On a light interface, strokes and shadows both need retuning.

## Reference implementation
demos/ui-entrance/list-reveal/
(ListReveal.tsx: graphite dark field, a sidebar poster with the list on the left and a 120px title on the right)
