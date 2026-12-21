---
name: text-column-converge
summary: Two-word standoff then closing together. The left "NEW" and the right feature word are pinned on both sides at equal screen margins and hard-cut cycle with zero shrinking throughout; only upon reaching the last word do they slide with a single ease-in-out to the center and snap together into a phrase, with a small line below appearing almost as a hard cut; a closing reveal type of text card
use_when: A section where a feature list converges to a product name / slogan (a "NEW x a string of features -> NEW <product name>" pattern); launch-event style recap, version number reveal
duration: cycling 7-16f per word x 8-9 words + closing ~36f + rest after the small line; whole segment about 5-6s
energy: medium-low (machine rhythm, a small-type spec sheet temperament, not a text slam)
tags: outro
---

## Intent
Two words perch left and right like a table-of-contents standoff, and the viewer thinks it is only cycling subtitles; not until the last word
settles do they find that left and right were two halves of the same sentence: the only continuous closing retroactively confirms the whole
cycle as "suspense setup". The crux is **pinning**: during the cycling the positions of both words do not move by one pixel, the
left and right screen margins are exactly equal (measured from the original: 412 vs 413@1280), and any gradual shrinking
would spoil the closing in advance and dilute the reveal into a progress bar. The closing may happen only once, and must come after the
last word: this is a closing reveal, not a sustained motion.

## Motion core
- The left word's left edge and the right word's right edge are each pinned at equal screen margins (measured from the original: 412/413px
  @1280, x1.5 -> 618/1302@1920); the right word is positioned by its right edge whether it gets longer or shorter
- The word cycling is a pure hard cut with uneven dwell frames (16/12/9/8/7/8/10/12f, a machine rhythm
  with a human touch); the spacing has zero shrinking throughout the cycle (ruling: the gradual-shrink version was rejected by the user and redone)
- **The only closing**: about 10f after the last word settles, a ~1.2s (36f) ease-in-out
  (cubic) continuous slide, with the two words sliding to freeze centered on the screen's center line
- The closing end point is computed from the monospace font's actual step (0.6em + letterSpacing x character count),
  so the two words snap together with exactly one space, no overlap and no gap; no stamp scaling and no secondary compensating move
  (demo: eight vmotion feature words cycle, the last word being the all-lowercase wordmark vmotion, with the end point computed from the character count of `NEW ` + the wordmark;
  the small line is the second half of the brand phrase "CRAFT THE SHOT.")
- About 18f after freezing, an italic small line appears as almost a hard cut (4f quick fade, zero displacement), with the same left edge
  as the whole line and the body font size
- Texture: cold dark base + very faint top light + vignette / grain; 1 frame of brightening at the instant of a word change; NEW is a secondary gray during cycling,
  and brightens to the primary color with progress during the closing; the closing slide gets horizontal motion blur by speed (<=4px, 0 at rest);
  the demo is 180f in full length (exports `TEXT_COLUMN_CONVERGE_DURATION`)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Screen margin | 618px@1920 (**measured from the original** 412/413@1280 x1.5) | A left-right difference >2px reads as not aligned; the margin is this card's identity, so do not change it to the golden ratio |
| Word dwell | 7-16f uneven | Even dwell reads as a metronome; <7f the word cannot be read |
| Closing trigger | Last word settled +10f (measured in the original 32.4 -> 32.7s) | If the settle period is too short, the viewer starts sliding before realizing "this word is not changing" |
| Closing duration | 36f ease-in-out cubic (**measured from the original** ~1.2s continuous slide) | <24f reads as bouncing back into place; >50f reads as dragging |
| Snap step | 0.6em + letterSpacing per character, monospace font | With non-monospace fonts the step is unpredictable and will overlap or leave a gap |
| Font size | 42@1080p (**measured from the original** glyph height ~20/720) | This segment has a small-type spec-sheet temperament; blowing it up to 60+ makes it a text slam (use outline-word-fill for a single-word hammer blow) |
| Small line appearance | Freeze +18f, 4f quick fade with zero displacement (appears directly between 34.4 -> 34.6s in the original) | Adding a slide-in / long fade-in upstages the closing |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- It collides in territory with type-rhythm-sync (font-property beat) / beat-cut-moves (hard-cut beat):
  those two are "the cycling itself is the content", while this card's crux is a closing reveal of **pinned positions + a final closing**,
  with the cycling only as setup. If the section has no "closing reveal", do not use this card
- The closing is allowed only once: the gradual shrink version that closes one notch with each word change has been disproven by comparison with the original and
  deleted, so do not revive it
- It must be a monospace font (the demo uses SF Mono); with proportional fonts the snap end point cannot be computed accurately
- The original has 1 frame of brightness flicker at the instant of a word change (a typewriter line-change feel), and the demo has added back a 1f brighten;
  a flicker >1f reads as a glitch

## Reference implementation
demos/typography/text-column-converge/
(TextColumnConverge.tsx)
Original source: raycast-teams.mp4 28-36s
