---
name: hashtag-to-pill-materialize
summary: A hashtag materializes as an object. "#word" is typed in the center (solid red cursor always on), a 1-frame hard cut turns it into a large pill tag, and after a hold it shrinks and slides left into the page tag position, then a second 1-frame hard cut reveals the finished page. The rhythm skeleton is "two hard cuts, one slide".
use_when: Demo passages for tag/category/keyword features (typing a tag in a note app, topic aggregation); three-beat narratives of "input -> becomes a UI object -> settles into the finished product"
duration: 120f (4s): typing ~40f + hard-cut pill hold ~18f + shrink-and-move ~14f + stillness after the hard-cut reveal ~1.2s (source clip 18-21.5s)
energy: Medium (crisp and clean, punch comes from the hard cuts rather than bounce)
tags: typography
---

## Intent
The usual way to turn text into an object is a gradient / morph / expansion. A frame-level breakdown of the source clip proved that Bear does the
opposite: **materialization is a 1-frame hard cut**. One frame earlier it is still text + cursor, the next frame it is a complete
pill, with no expansion, no cross-fade, no rebound. The hard cut gives the certainty of "bam, done", and
any gradient would soften "object" into "effect". The skeleton of the whole passage is **two hard cuts sandwiching one
slide**: hard-cut materialization -> smooth shrink-and-move into place -> hard-cut reveal of the finished page. The only continuous
motion (the shrink-and-move) is framed by two hard cuts, which is why it looks both fast and steady. This rhythm skeleton is the lifeline:
if any of the three moves changes nature (turning a hard cut into a gradient, or a slide into a hard cut) the whole card collapses.

## Motion core
- Typing segment: a geometric sans-serif (Futura temperament) types "#word" in the center, with a **solid red cursor
  always on and not blinking** (measured on the source clip, do not add a blink); human-hand rhythm of 4-6f per character with deterministic jitter
- **Materialization = 1-frame hard cut**: the whole text + cursor layer disappears and on the same frame an unstroked light-gray
  pill + icon + word appears (same font size, same position and size, the # replaced by the icon); only a
  3f 1.03->1 micro-settle is allowed to prevent stiffness
- The pill holds ~0.6s -> then one bezier easeInOut shrinks and moves it left (~0.55x,
  ~14f) into the page tag position, with position and scale on the same curve with the same start and end, not segmented midway
- After landing, **another 1-frame hard cut** reveals the finished page: background / title / body / pill colors
  all change on the same frame, and then it comes to a real standstill
- Implementation note: draw the pill at the large font size and scale it with one overall transform, and
  transformOrigin must be 0 0 with translate first, otherwise the landing center drifts

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Typing rhythm | 4-6f per character (source clip ~6 characters/second), mulberry32 jitter | Even spacing reads as machine typing; the cursor must stay on (**measured on the source clip**, it does not blink) |
| Materialization | **1-frame hard cut** (frame-level measurement of the source clip shows no transition at all) + 3f 1.03->1 micro-settle | Adding a fade-in/expansion instantly degrades it into an ordinary morph; a micro-settle >4f reads as a bounce |
| Pill geometry | 740x236@1920 (**measured on the source clip** 493x157@720p x1.5), no stroke | The pill must be "excessively wide and large" to feel like an object; adding a stroke reads as a button |
| hold | ~18f (0.6s, **measured on the source clip**) | <12f and viewers fly past before seeing what the pill looks like |
| Shrink-and-move | ~0.55x (**measured on the source clip** 273/493), 14f, bezier(0.5,0,0.25,1) | Scale and displacement must share the same curve; tuning them separately reads as two animations |
| Reveal | land +3f then 1-frame hard cut of the whole page | If the reveal is made a transition, the second hard cut is gone and half the skeleton collapses |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Overlaps in territory with typewriter-moves (typing presentation) and ui-to-brand-morph (gradient morph shaping):
  the lifeline of this card is **hard-cut materialization, not gradient morphing**. The moment you want to add a transition,
  go use those two cards instead of altering this one
- An early version invented a "pill flies in and slides under into the note card" segment; comparison with the source clip disproved it and it was cut.
  Do not revive the flight segment
- The default transformOrigin of 50% 50% makes the scaled landing center drift by (1-s) x half-width,
  so you must use origin 0 0 + translate to the target center and then scale (see the comment in the demo)
- Remaining gaps from the source clip: Futura fallback font weight, a ~10px-level deviation in the reveal frame's body spacing;
  the rhythm and hard-cut timing are already aligned frame by frame. The demo content has been moved into the vmotion world
  (source clip "#music" + music note -> "#shots" + clapperboard icon, finished page "My favorite shots"),
  the topic word is the same length as the original word, and the pill geometry is unchanged

## Reference implementation
demos/interaction/hashtag-to-pill-materialize/
(HashtagToPillMaterialize.tsx)
Source clip: bear-app.mp4 18-21.5s
