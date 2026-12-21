---
name: gradient-word-sweep
summary: In a black-background slogan a keyword is quickly swept left to right by a gradient colored light to "charge up": the characters at the wavefront glow strongest and decay backward, and once filled, thin purple-red lightning links the characters and the whole word breathes a steady-state bloom
use_when: Charging up a single verb / selling-point word in a slogan (Supercharged / faster / AI...); text drama in an energy climax section; the slogan frame of a black-field brand video
duration: sweep charge ~15-20f (must be fast) + steady-state lightning breathing 1-2s; whole segment 2.5-3.5s
energy: high (a one-word burst point, and what comes before and after should yield)
tags: effects
---

## Intent
In a whole sentence of white text only the keyword is "powered on": a gradient colored light sweeps quickly across the characters from left to right,
like energy being injected. It is brightest at the instant it sweeps past (the wavefront trail), then decays to a steady state;
once filled, thin lightning arcs between the characters and the word keeps breathing a bloom. Three crux points:
**fast** (sweep charge 15-20f, slower reads as a progress bar), **brightest at the wavefront** (the freshly lit
characters have the strongest effect, and without this gradient it is just a static gradient crop), and **restrained glow**
(AE-style multi-layer bloom, but do not smear it into one mass; the lightning should be thin and sparse to count as an accent).

## Motion core
- Gradient fill: the keyword is built as a two-layer text (white / gradient color), and the color layer is uncovered with a mask advancing
  from left to right; the slanted mask edge is slightly soft (~8% of the word width)
- Wavefront trail brightening: a brightening band of ~34% of the word width follows the mask front, with the
  glow strongest at the wavefront and decaying backward; after the fill ends it fades to the steady state in ~10f
- Glow: 4 layers of bloom (large ambient soft light + mid halo + near core + bright core), steady-state opacity
  in the 0.55-0.72 range (measured: the 0.75-0.95 range was rejected with "the bloom feels a bit strong")
- Lightning: after the fill, thin lightning links the characters, a purple-red family of three stroke layers (outer halo 6 / mid 2.4 /
  bright core 1.4), mulberry32 seeded random position-jumping flicker, sparse and sporadic (not a continuous arc)
- Forbidden: no following moving light dots / stars during the fill (measured ruling: a white light dot following along reads as cheap decoration, deleted)
- A blurred glow layer cannot directly use the text box as a mask / clip: blur spilling outside the box gets cut into a rectangular "box of light";
  the demo puts these layers into a box extended 90px on all sides, and the mask color stops are converted back to text coordinates with `calc(PAD + (100% - 2*PAD)*x)`
- Demo duration `GRADIENT_WORD_SWEEP_DURATION = 105` (3.5s): the entrance is two lines with staggered blur-slide,
  12 -> 30f sweep charge, 7 scheduled lightning strikes from 33f (the last one dying out at ~92f), the whole segment pushes in very slowly 1 -> 1.025

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Sweep charge duration | 15-20f | The original video is "very fast"; >28f reads as a progress bar |
| Wavefront brightening band | ~34% of the word width, brightest at the wavefront and decaying backward | No gradient = a static gradient; a band that is too wide = the whole word lights up together with no sense of "injection" |
| Steady-state bloom | 4 layers opacity 0.55/0.55/0.62/0.72 | The 0.75+ range was rejected as too strong; fewer than 3 glow layers reads as a flat color |
| Lightning line width | outer 6 / mid 2.4 / core 1.4 @1080p | Doubling it was rejected as "thick"; color leans purple-red (magenta 216,60,190 family) |
| Lightning frequency | Sparse and sporadic (<=2 on screen at once, intermittent >8f; demo schedules 7, 1 on screen at once, spacing >=4-11f) | A high frequency reads as an arc fault |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- Three rulings (distilled from the user's verbatim feedback): (1) no following light dots during the fill; (2) lightning
  must be purple-red + thin; (3) bloom: weaker rather than stronger, with the wavefront gradient making up the impact
- Division of labor with type-rhythm-sync: that card is a beat;
  this card is the energy semantics of a single word "charging up", and the word must be the selling-point word in the sentence
- The body text outside the keyword stays pure white and still: if the whole sentence moves there is no drama of "only it is powered on"

## Reference implementation
demos/typography/gradient-word-sweep/
(GradientWordSweep.tsx)
Original source: clickup-30.mp4
