---
name: quad-split-parallel-scenes
summary: The picture hard-cuts into a 2x2 four-up grid, and the four quadrants run their own micro scenes in parallel (typing, a fast push-in, word by word, an interaction chain), with key beats staggered by 3-6 frames to create an information barrage.
use_when: A montage beat for a rhythm passage where "there are many features and they happen at once"; the density peak in the middle of a trailer
duration: 90f (3s@30fps: 0-62f parallel barrage + 28f final-state hold, no transitions throughout)
energy: High (four lines in parallel + staggered impacts, a standard BGM chorus position)
---

## Intent
Replace sequential display with parallel density: four things happen before the eyes at the same time, viewers have no time to read each one closely, but every 3-6 frames one quadrant "moves", pinning the scanning rhythm firmly in place. This is a technique card: all the in-cell content can be swapped, and the staggered-beat choreography is the recipe.

## Motion core
- Four independent quadrant scenes (content is an example: four live scenes that happen at once when vmotion produces a promo film): TL browser tabs pop in one by one with overshoot + the address bar types letter by letter + at 44f the page loads and the big title slides in from below + an inQuad slow push 1->1.1 throughout; TR terminal command typing + two lines of output + a whip fast push 1->1.85 at the same time the last line appears (sin envelope blur 5px, the old lines retreating to 8%); BL three 132px big words drop in and slam one by one with overshoot; BR an approval card slides in -> the cursor flies on a Bezier to Approve and clicks -> the button becomes Approved -> a second flight to Publish and click -> a go-live notification pops up and counts
- **The staggered beat is the soul**: TL tabs 6/11/16/21, page 44; TR output 27/33, fast push 37; BL words 14/30/49; BR click 25, color change 27, click 52, notification 56. Any two adjacent heavy events are >=3 frames apart, so something is always moving but never everything moving together
- The two typing cursors blink on offset periods (16 frames vs 14 frames +5 phase) to avoid blinking together
- The four cells alternate in a lightness checkerboard (ember: cream #f7eee4 / warm black #160d09 / orange solid / latte #e9d7c4), with 8px warm-black gutters + 20px rounded cells; the in-cell text is re-laid out for 1080p (secondary >=32px, main words 132px)
- After 62f all four cells rest in their final states (Launch film. / promo.mp4 ready / Prompt. Render. Ship. / Live · 3,214 views), assembling into one complete poster that holds for 28f

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Stagger interval | adjacent heavy events 3-6 frames | <2 frames reads as the same beat (moving together = stiff); >8 frames and the density scatters, losing the barrage feel |
| TL slow push | inQuad 1->1.1, origin 50% 90% | A slowly accelerating "noise-floor motion" throughout that keeps even still cells from being still; too large a window pushes into the corner badge |
| TR fast push | 37-47f, scale 1.85 + blur peak 5px, old lines fade to 8% | This is the heaviest beat of the card, pressing on a BGM accent; the blur envelope must be sin (symmetric in and out) |
| Typing speed | TL 20 characters / 0-40f, TR 19 characters / 0-24f | When changing the copy keep the character count similar, otherwise the typing rhythm drifts relative to the stagger of the other quadrants |
| BR interaction chain | slide in 4 -> cruise 14 -> click 25 -> color change 27 -> second cruise 38 -> click 52 -> notification 56 | Each link depends on the next; changing any step requires shifting the rest; the notification's overshoot pop is the accent at the end of the chain |
| Base color | light / dark / accent / light checkerboard alternation | When swapping to the project theme color keep the lightness difference between adjacent cells >=15%, otherwise the grid-line feel disappears |
| Ending | final-state hold 28f after 62f | After the parallel barrage you must give one beat for all four cells to be read at once |

## Known pitfalls
- This is a technique card: the content of all four cells can be swapped as a whole (product screenshots / screen recordings / other motion cards), but **the staggered-beat table must be re-laid out**: the key frames of the new content inherit the original timetable, otherwise the four cells become four independent videos in a collage
- The ~2.1s barrage segment is the density ceiling; lengthening it needs a second round of events in each quadrant, otherwise the second half "has nothing moving"; the ending hold is counted separately
- Cursor blinking is computed by frame number (periods 16f / 14f+5); after changing the timetable re-check the phase offset of the two cursors
- Typing in all four cells at the same time / popping in at the same time is the most common degenerate way to write it. How to check: go through it frame by frame, and no frame should have two quadrants with a "heavy event" at once

## Reference implementation
demos/rhythm/quad-split-parallel-scenes/
(QuadSplitParallelScenes.tsx)
