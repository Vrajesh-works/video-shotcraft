---
name: pill-chip-slot-cycle-handled
summary: In the white-background sentence "Your `chip` Handled" the word inside a dark capsule rotates like a vertical roller, the capsule width stretches and shrinks smoothly by interpolating pre-measured text widths, the text on both sides is naturally pushed apart and closes in, and gray ghost items at 13% opacity show above and below the capsule
use_when: Sentence-pattern selling points like "we handle ___ for you"; a one-sentence close for a SaaS feature list; the hero beat of a light-base brand video
duration: about 5.0s (150f@30fps: rest -> 3 switches (0.25/0.47/0.69) -> tail rest)
energy: medium (three steady beats, and the width stretching is the only continuous motion)
---

## Intent
There are two schools of word-slot cycling: make the sentence avoid the change (a fixed-width roller), or make the sentence **accept**
the change (the capsule widens and the text on both sides is pushed apart). This card is the latter. The cost is that the width must be calculated precisely,
and the reward is that the sentence reads as alive: "Your" and "Handled" are pushed along and the viewer feels the word in the capsule
has weight. The gray ghost items above and below are the second marker: they signal "this is a list that can roll",
making the viewer expect another word to follow.

## Motion core
- Width pre-measurement: during setup a hidden `<span>` measures `offsetWidth` word by word, each adding 74px of padding
  and stored as `widths[]` (with a `o.w.length*13` fallback in case measurement fails because it is not mounted during setup)
- The position value `pos` accumulates over 3 windows: switch points `[0.25, 0.47, 0.69]`, each window 0.12
  (about 18f), easing `E.inOutCubic`: **slow at both ends**, matching "the roller starting and settling"
- The inner column `colIn` moves vertically `-pos*48`px (row height 48 = capsule height); the capsule width takes
  `lerp(frac, widths[ci], widths[ci+1])`, **interpolated within the frame** so the stretch is continuous,
  and the `flex:none` text on both sides is naturally pushed apart by the flex layout
- Ghost items are outside the capsule (inside chipWrap) at -38px above / 58px below, taking the neighbor texts before and after `near = round(pos)`,
  moving slightly with the scroll `(pos-near)*48*0.5` (**half-speed parallax**, half as slow as the word inside the capsule,
  which is what feels like an "outer ring")
- Ghost item opacity `0.13 * (0.4 + settle*0.6)`, `settle = 1 - min(1, |pos-near|*3)`:
  fainter mid-scroll and clearest when settled
- Each row has a two-part structure of emoji + word (emoji 18px, word 700 22px white text),
  capsule `#1a1c24` base + `0 8px 24px rgba(20,22,40,.22)` drop shadow + `overflow:hidden`

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Word list | 4 words + emoji (Shots/Camera/Sound/Renders: the shots / camera moves / sound effects / rendering that vmotion takes care of), 3 switches | The word length difference sets how the push-apart feels: in the demo the shortest is 5 letters and the longest 7; a difference >2x makes the capsule jump too hard and the sentence's center of mass swings side to side |
| Switch points | `[0.25, 0.47, 0.69]`, window 0.12 (~18f) | About 0.10 (~15f) of rest between segments to read the word; the rest before the first 0.25 lets the viewer recognize the sentence pattern first |
| Easing | `E.inOutCubic` | Slow at both ends is what feels like a roller starting and stopping; outCubic (slow only at the back) reads as being thrown up and the capsule width also changes abruptly |
| Capsule | Height 48px, radius 99, `#1a1c24`, width = text width + 74 | +74 is left and right padding + the emoji slot; <50 and the word touches the edge, >100 and the capsule gets fat like a button |
| Ghost items | -38 above / 58px below, base opacity 0.13 | 0.13 is the sweet spot for "visible but not stealing attention"; >0.25 reads as three lines of text side by side rather than ghosts; delete them and the hint of a list is gone |
| Ghost parallax | `(pos-near)*48*0.5` (half speed) | Half speed is the source of the "outer ring is farther" depth; at the same speed the three rows slide like one block and the ghosts lose their meaning |
| Sentence font size | 30px/800 on both sides, 22px/700 inside the capsule | A capsule smaller than the sentence is the correct hierarchy (the badge depends on the sentence); equal or larger reads as two titles fighting |
| Colors | Base `#fbfbfd`, sentence `#15171d`, capsule white text | A light base + a single dark block is this card's identity card; a dark-base version makes the capsule disappear and needs a whole retuning |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- **Widths depend on the setup-time `offsetWidth` measurement**: if fonts have not finished loading, what is measured is the fallback font's
  width and the capsule comes out too narrow or too wide. When porting, make sure the webfont is ready before measuring, or switch to
  an offscreen canvas `measureText`; the `length*13` fallback only guarantees not crashing, not accuracy
- The word length difference must stay within 2x: width adaptation is both this card's selling point and its risk,
  and the jump from 5 -> 8 letters (such as `Sales` -> `Workflow`) is already the acceptable upper limit; any larger and the sides of the sentence swing glaringly
- The text on both sides must be `flex:none`: otherwise flex compresses them instead of moving them,
  and "pushing apart" becomes "the text squashed flat"
- The ghost item text takes the neighbors of `round(pos)`, so exactly at the midpoint of a switch (pos=x.5) the text
  **jumps once**: it happens when `settle` has pressed it to its faintest and is basically imperceptible to the naked eye; but if
  the opacity is raised to 0.25+ that jump shows
- Emoji glyph widths differ across platforms (especially `⚙️` with a variation selector), which makes the measured width
  drift by a few pixels; in production it is recommended to swap in the project's own monochrome icons and not depend on system emoji
- Division of labor with vertical-word-roll-blur-cycle: that card has fixed width, bare words, and roller blur
  (the word is a sentence component), while this card has adaptive width, a dark capsule and ghost items (the word is a badge):
  keep only one in a video; for sound, the three settlings are three rhythm points, so pair a light switch / capsule-snap sound,
  alternating two samples for rapid fire; for the pairing discipline see sound-design.md

## Reference implementation
demos/typography/pill-chip-slot-cycle-handled/
(PillChipSlotCycleHandled.tsx)
