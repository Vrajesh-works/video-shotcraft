---
name: page-waterfall-wall
summary: Page waterfall wall. Real page screenshots are cut into 3-4 columns that scroll endlessly in opposite directions at different speeds on a 3D reclined wall, with parallax plus a slow camera push to give an overview of "so much content it never finishes flowing".
use_when: Segments about the volume of "many pages / many features / many templates"; mid-montage spreads or product breadth shots after the intro
duration: 4-6s (an endless loop body, with length cut to what the segment needs)
energy: medium (flowing display type)
---

## Intent
A flowing overview: let the viewer "see many pages flow past" within a few seconds, so the impression is volume and not detail. Its division of labor with outro-group-photo-launch: that one is a **gathering** overview (elements fly in to surround the wordmark and freeze into a group photo, meaning "belong to the same product"), while this card is a **flowing** overview (content keeps flowing past and never freezes, meaning "there is much more we have not shown you"). Its division of labor with wall-reveal-moves: that one is the whole wall's **entrance action**, while this card is the wall's **continuing state**, and you can enter with that card and hand off to this one to keep flowing.

## Motion core
- The lib component `assets/lib/VerticalTicker.tsx`: the parent layer is reclined into a wall with perspective(1000px) rotateX(20deg) scale(1.2); each column doubles its items as [...items,...items] with progress taken modulo as translateY 0 to -50% for a loop with no visible seam; top and bottom gradient masks soften the edges.
- Differential opposite directions are the crux of parallax: the 3 columns' loop durations are offset (such as 12/9/14s) and the middle column runs the opposite way. Same speed and same direction reads as one big picture scrolling; only differential opposite motion reads as "independent columns".
- The slow camera push rides on the outer layer (scale 1 to 1.06 linearly across the whole shot): the wall loops by itself and the camera goes one way, two motion sources in different directions that do not fight.
- Material: real page screenshot slices (after redaction, Q1). Card-level cuts are better than full-page long images: with full-page slices the viewer has no time to read as they scroll, while card blocks have complete outlines that can be recognized.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Columns | 3 (1080p) / 4 (ultra-wide) | 2 columns do not read as a "wall"; with 5 each column is too narrow and the texture blurs |
| Loop duration | Adjacent columns differ by at least 25% (12/9/14s) | With too small a difference the parallax is unreadable; a fastest column under 7s starts to read as "screen flooding" |
| Direction | Middle column reversed (-1,1,-1 or alternating) | All the same direction is one big picture; reversed columns are the strongest evidence of "independent columns" |
| Tilt / perspective | rotateX 20 degrees / perspective 1000px | Above 25 degrees the text of the top rows is crushed by perspective (Q2); below 12 degrees the reclined wall is not readable |
| scale | 1.2 base + slow push to about 1.26 | 1.2 is the base to compensate for perspective shrink, and below it the four corners show the background; the demo puts the enlargement and slow push on an outer CSS zoom (layout-level scaling) so the slice text is not enlarged and softened (Q2) |
| Mask height | 200px | Too short and rows enter and leave hard; too tall and the visible area cannot hold 2 rows |
| Loop period | The -50% offset must exactly equal one copy's period (content height + n*gap) | The lib guarantees this with marginBottom; a self-written version using flex gap will skip by gap/2 |

## Known pitfalls
- **The parameters are borrowed from an external implementation (remotion-3d-ticker) and are not final for production; on first real use they must be re-verified with real material.**
- Each column's total item height must be at least the effective viewport height (otherwise the same slice is seen twice on one screen, breaking the illusion); do not reuse the same image across columns, since the same image appearing in two columns at once reads as poor material.
- This card is an atmosphere / spread shot, not an information shot: the text on slices only needs to "look like real pages" and does not need to be readable. To make viewers read a certain block, hand off to spotlight-hero-card for a single-protagonist treatment.
- P4 deduplication: coexisting with the outro group photo in the same film is fine (one flows, one gathers), but the waterfall wall should appear only once in the whole film; a second appearance reads as padding for length.

## Reference implementation
assets/lib/VerticalTicker.tsx (core component);
for the demo see demos/ui-entrance/page-waterfall-wall/ (PageWaterfallWall.tsx / VerticalTicker.tsx).
