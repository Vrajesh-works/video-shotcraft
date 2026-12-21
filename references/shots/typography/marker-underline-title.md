---
name: marker-underline-title
summary: After the big title settles, a marker underline under the keyword is quickly drawn left to right: a variable-width nib, rough edges, a slight upward tilt following the italic letter momentum, hugging the bottom of the letters
use_when: Emphasizing a single keyword in a title (new / free / AI...); hand-drawn / human-touch brand tones; annotation-style emphasis in body text
duration: the pen starts 4-8f after the title settles, the stroke takes 8-12f, 1-1.5s in total
energy: low (one stroke to finish the eye, not upstaging the title)
---

## Intent
In a printed-type title, a single hand-drawn marker stroke suddenly appears, and the material contrast pulls one word out of the
typesetting, like a person circling the key point on a poster with a pen. Three crux points: **fast**
(8-12f in one stroke, slower reads as a loading bar), **close** (hugging the bottom of the letters; farther away
it reads as a divider line rather than emphasis), and **following the letter momentum** (the underline for an italic word must be low on the left and high on the right,
slightly tilted up; drawing the slant the wrong way is the easiest mistake and looks fake at a glance, see the ruling in Known pitfalls).

## Motion core
- SVG path drawing (strokeDashoffset or a clip window), left to right over 8-12f,
  with a slight ease-out at the end (fast start and slightly slower finish = the force of the hand)
- Nib shape: the path varies in width (widest in the middle), edges rough (light noise perturbation / a rough brush
  texture), slightly thinner at the head and tail = pen down and pen up
- Position: hugging the bottom of the letters (bottom offset ~ -0.1em), the center axis tilted slightly upward following the italic letter momentum
- Timing: the pen starts 4-8f after the title has fully settled: the underline is "emphasis after reading the title",
  and moving together with the title upstages it
- Texture (demo): the stroke passes through a deterministic dry-brush filter: low-frequency feTurbulence displacement (1.8px) for the rough edge, and
  stroke-direction-stretched high-frequency noise thresholding for fine broken dry-brush streaks; warm near-black ink multiplied into the paper surface
- The demo exports `MARKER_UNDERLINE_TITLE_DURATION = 75`: the two title lines settle staggered over 22f -> underline at f32-42 -> still for 33f

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Underline duration | 10f (the rhythm measured from the original video; the 14f version was rejected as slow) | >14f reads as a progress bar; <6f the stroke direction cannot be seen |
| Distance from the letter bottom | ~-0.1em (pulling from -40 to -20@1080p to hug the letter momentum) | Too far reads as a divider; touching the descenders is messy again |
| Slant | Low on the left, high on the right, slightly tilted up (following the italic) | **Drawn backward (high on the left, low on the right) looks fake at a glance**: a rework ruling |
| Stroke width | Middle ~0.12em, head and tail ~0.6x | Equal width reads as a machine line; a difference >2x reads as calligraphy |
| Roughness | Light noise on the edges | Too rough reads as a glitch; fully smooth reads as a CSS border |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- It overlaps in territory with draw-svg-trace (deliberately kept as two cards): that one is a general
  SVG draw-on (icons / illustrations / any line art); this card is dedicated to the marker texture of **text emphasis**
  (variable width + rough + following the letter momentum). For graphic draw-on use that one
- Slant ruling: v1 with high-left-low-right was caught in the comparison step: the underline slant must follow the letter momentum,
  and for upright type a slight horizontal wobble
- Remaining gap: the original video (notion-ai) has finer, more fragmented dry-brush grain at the nib tip; in production
  finer brush noise dots can be added

## Reference implementation
demos/typography/marker-underline-title/
(MarkerUnderlineTitle.tsx)
Original source: notion-ai.mp4
