---
name: chip-grid-single-select-blackout
summary: Five option chips fade in one by one in a centered 3+2 layout. On the selection frame a gray press block is inserted for one frame, then within a few frames the fill turns ink black and the text turns white with an extremely light 1->1.04->1 rebound, while the other chips fade to 18% but their positions stay locked. After that the remaining chips go to zero, the black chip moves up and narrows, and a settlement price rises below it.
use_when: Interaction demos for single-select / plan / tier selection; "what happens after you pick it" causality shots; price/parameter settlement flows
duration: about 5.5s (165f@30fps)
energy: Medium-low (the only burst is the one gray flash frame, everything else is settling)
---

## Intent
One gray flash frame + three frames of turning black is the real UI's `:active -> :selected` two-stage state
played out in pieces. Viewers see "a finger presses down" and then "the system confirms", rather than a single gradient. The other
chips drop to 18% while their **positions never move**: once they reflow, viewers will think the page refreshed and
the semantics of "single select" are lost.

## Motion core
- 5 chips in two centered rows of 3+2 (1080p native: height 96, corner radius 48, gap 22, 36px type, fixed widths 346/364/476/236/330),
  starting at 8f they rise snappy at 3f intervals; the eyebrow title above + the 84px question arrive first
- From 26-54f the cursor travels from the lower right in a swift arc to the target chip (causal foreshadowing), pressing at 56f
- **1-frame press gray flash**: only the single frame FS=56, an `rgba(120,128,146,.5)` overlay
- **Turn black**: 57->62f linear (5 frames) drives the background white -> ink black `#0b1020`, the stroke, and the text ink -> white, while the check mark grows from 0 width
- **Press rebound**: `sc = 1 + sin(pr·π)*0.04`, with pr running 57->66f. The sine guarantees both ends return exactly to 1
- **Others demoted**: 57->66f outQuad presses opacity down to 18%, `transform` is always `none`
- Hero light: after turning black, a very faint cobalt landing glow lights up under the chip (given to the star only once), and the shadow deepens and enlarges as it lifts
- **Wrap-up**: starting at 101f (about 1.5s after selection) the others go to zero over 9f; the black chip moves up over 18f smooth to y=330, scale->0.88,
  and horizontally back to the center line (geometry computed from the fixed widths, not measured at runtime); the question moves up and fades out at the same time to make room
- Settlement: at 108f the original price $42.00 rises -> at 118f a strike line crosses it out and it fades to gray -> from 116f the current price $34.44 rises letter by letter (180px)
  -> at 128f a cobalt "Save 18% · billed $413.28 yearly" pops out with overshoot; hold 134-165f

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Entrance | starts 8f, interval 3f, 16f snappy each | All 5 chips are laid out within 1s, leaving the time for the selection segment |
| Selection moment | FS = 56f (about 1/3 of the piece) | The first part is for reading the question, the later part for watching the result; earlier than 40f and viewers have not finished reading the options |
| Gray flash | 1 frame, rgba(120,128,146,.5) | **Just one frame**: give it 2 or more and it reads as a hover highlight, not a press |
| Turn black | 57->62f linear (5f) | Linear is deliberate: adding an ease gives the blackening a sense of process, which is too soft |
| Press rebound | 1 + sin(pr·π)·0.04, over 9f | 0.04 is extremely light; at 0.1 it becomes a bouncing button and steals the scene |
| Others demoted | down to 18%, position transform:none | **Locked position is the lifeline**: still sitting in place at 18% reads as "not selected" rather than "vanished" |
| Wrap-up moment | from 101f (about 1.5s after selection), 18f smooth in-out | 1.5s is the shortest dwell for viewers to see the selected state clearly; cut to 0.5s and it feels rushed |
| Move up and narrow | to y=330, scale->0.88, horizontal shift back to center | Without restoring the center line it ends up off to the left after moving up, reading as "dragged away"; shrinking past 0.85 drops the text below 32px |
| Settlement order | original price -> strike-through -> current price -> savings pill, 8-10f apart | Show the old price first and then cross it out, so viewers read the causality of "it got cheaper" |

## Known pitfalls
- The selected chip's shift back to the center line is computed from fixed chip widths (offsetWidth is not measured at runtime). When changing the copy, update the width table in sync,
  otherwise the text overflows or drifts off the center line after moving up
- The `transform` of the other chips must be explicitly written as `'none'`; do not rely on flex auto-reflow, otherwise they slide horizontally when the others go to zero
- Placeholder content: 5 billing-cycle option names (Annual billing ... Nonprofit rate) + settlement "$42.00 -> $34.44/mo, Save 18%",
  all to be replaced in production; an overly long option name will burst the fixed width (the third, "Two-year commitment", is the long-name stress test)

## Reference implementation
demos/interaction/chip-grid-single-select-blackout/
(ChipGridSingleSelectBlackout.tsx)
