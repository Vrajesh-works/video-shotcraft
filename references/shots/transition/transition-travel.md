---
name: transition-travel
summary: Travel-through transition: letterform cavity travel-through. The glyphs of a giant chapter title are themselves a window, and the camera dives into the glyph strokes to change scene
use_when: Seams where the shots before and after have an "element / container" level spatial relationship (technique card, chosen as a complement to the three shot-transitions styles)
duration: n/a (technique card; demo 150f, main push action segment 52f, holds before and after counted separately, frames carved from the adjacent shots' budgets)
energy: n/a (technique card, takes no energy slot)
tags: camera
---

## Intent
The three shot-transitions styles are the "handoff" type: the previous shot ends and the
next shot enters, and the seam relies on white flash / blurred frames / a window to cover
the instant of the page change. This card is the "travel-through" type: the background
exists in the foreground picture as a real element (a hole in the letterform), the camera
dives in with one continuous spatial motion, and the viewer follows the same object from
start to finish with no handoff instant. Selection criterion: if the background can be
"already present" inside the foreground, use travel-through; if the two scenes are only in
sequence with no spatial nesting, use handoff. The semantics of the letterform cavity
travel-through is "the title is the door" (a chapter title card and a transition in one).

## Selection table

| Style | Approach | Seam it suits |
|----|------|----------|
| A letterform-zoom | The giant title's glyphs (SVG mask cutout) reveal the new page, an exponential push goes through the hole, the moment the hole fills the frame it takes over, and the remaining strokes are thrown out of frame | Chapter title -> body; the high-energy version replacing the paper-title-card chapter card |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A cavity main push | A cover plate SVG mask (white base + black text at weight 900) cuts the hole, with transform-origin aimed at the center of the glyph stroke (the hole). If the anchor is in the letter cavity, what fills the frame at the end of the push is the cover plate, not the hole (demo: the center of the I vertical stroke in "EDITS" at 560px is 973,515, with the stroke 107px x 30 > frame width; when choosing the word, put the I stroke near the frame's vertical center line so the hole spreads from dead center); scale=30^u, u 52f bezier(0.6,0,0.85,0.5) slow start steep finish, with a 2% pull-back anticipation 26-34f before the push | Set ZOOM_MAX by "the hole fills the frame": the thinner the stroke, the larger the multiplier; the slow-start segment is for the viewer to see clearly that "there is something in the hole" |
| A something in the hole | Cover plate dark, hole bright: a warm black cover plate vs a molten-gold gradient vmotion release page, and the cards in the hole are also made light-faced (cream frosted); a ring of blurred orange stroke around the letter edge is drawn only over the cover plate area (light leaking out of the hole) + a 1.5px warm white cut edge | If dark blocks are in the hole, those letters read as "solid letters" and the suspense of passing through the hole is gone |
| A the hole gives light, not text | During the title card hold, the page's text / card layers are fully hidden, and the hole shows only a warm gradient + soft light shapes (a cream light blob at the card position, a dab of dark red at the title position); during mid push 64-90f the content layer fades in from an 18px defocus into focus (EASE.out), already clear when it takes over | When the page title can be read in the hole, the two layers of readable text fight each other, and the title letters read as "clutter" rather than a clean cutout |
| A exit and trails | For scale in [14,26] the cover plate opacity goes 1 -> 0; from u>0.35 the expected blur goes 0 -> 20px (divided by scale when written into blur) + four layers of semi-transparent cover plate afterimages from 0.8-3.2 frames earlier stack into a radial zoom trail; at the instant of takeover the page flashes brightness +12% and falls back | If blur is not divided by scale it gets enlarged into a wall of blur; with only two afterimage layers it reads as hard-edged semi-transparent color blocks, and four layers are needed to connect into a trail |
| A background parallax | The page only pushes 1 -> 1.08 (0.7*u during the main push, completed with quint-out after the takeover, with continuous speed at the handoff) + drifts left 28px over 0-100f; after the takeover the shot counter on the render card goes 0 -> 12, the duration bars fill staggered, and a DONE label pops out | If the background does not move, the hole holds a dead picture; if the background pushes too much it moves at the same speed as the cover plate and depth disappears |

## Known pitfalls
- The push anchor must be measured from the rendered frame (the demo's stroke coordinates
  were measured from a still frame); changing the font / the word / the renderer's letter
  spacing makes it drift. After rendering, check the push direction and if the hole is not
  centered fine-tune the origin; do not trust numbers worked out by hand from the em width;
  when the anchor stroke is too far from the frame's center line (e.g. the I of "FILM" at
  x~726), the hole spreads on one side while the cover plate on the other side takes a long
  time to retreat, so change the word to center the stroke
- When the background page is pushed to 1.08, 4% around the edges gets cropped: the safe
  margins of the layout must be left for "after the push" (demo left and right 200/230, top 122)
- Letterform travel-through is not stacked with the three handoff styles on the same seam,
  one style per seam; the travel-through style already brings high energy, and wrapping it
  in a white flash / screen shake reads as a glitch (same rule as shot-transitions)

## Reference implementation
demos/transition/transition-travel/
(LetterformZoom.tsx)
