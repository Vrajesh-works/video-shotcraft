---
name: grain-dissolve
summary: A whole line of text bursts into boiling grain noise and a hatched selection box surfaces, then the noise cloud rapidly condenses into a larger, glowing short wordmark, the displacement decaying to zero and freezing.
use_when: A closing "XX. Now Live" style launch announcement; an energy-gathering beat that compresses a long sentence into a short brand mark
duration: about 2.0s (60f@30fps; graining 0.26-0.56s · condensing 1.2-1.42s · solidify, settle and close)
energy: Medium-high (a short, one-shot energy pulse, a natural outro sync point)
---

## Intent
Shoot "a sentence condensed into one word" as a physical event: the sentence first destabilizes and boils into grain (information breaking apart), the selection box hints at "being selected and extracted", and then all the grain energy collapses toward the center into a larger, brighter short wordmark. What viewers read is "all of this boils down to it".

## Motion core
- The filter chain is the only engine: `feTurbulence` (fractalNoise, baseFrequency 0.9->1.3) + `feDisplacementMap` (scale 0->52) + `feGaussianBlur` (0->1.1px), all three driven by the same `burst` curve (t=0.13-0.28, outCubic)
- The noise "boils" by changing the seed every frame with `seed = floor(t*46)`: a new noise map every frame, so the grain is never still
- t=0.60-0.71 cross-fade: the whole line of text (26px) fades out and the short wordmark (44px bold) fades in, both sharing the same filter, so the swap happens at the peak of boiling and viewers do not see the text change
- t=0.68-0.90 the `lock` curve pulls the displacement scale and blur back to 0, and the grain "solidifies" into a clear letterform
- White glow in three stages: graining period 0.3 faint glow -> condensing surge 0.7 -> falling back to 0.45 after t=0.88, with two layers of cold-white bloom "tight glow + wide glow" inside the filter chain (feGaussianBlur -> feColorMatrix -> feMerge, radius about 4-33px) breathing in sync; the SVG is rasterized at native 1920x1080 so the grain is fine
- The hatched selection box (45-degree line array + four corner pixel-checkerboard handles) surfaces with the burst and is removed at t=0.55-0.64, exiting before the condensing so it does not steal from the subject

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| displacement scale | peak 52 | <30 is only "slightly ragged edges"; >80 and the grain scatters until the outline is unrecognizable; "faintly legible" is the floor of the grain texture |
| baseFrequency | 0.9 -> +0.4 | The higher, the finer the grain; below 0.5 it becomes large-block distortion, not "sand" |
| seed change rate | floor(t*46), 46 times within 2s | Lowering it makes noise-map repetition visible; keep the map change rate at >=20 times per second |
| Graining window | 0.13-0.28 (outCubic) | The clean text dwelling for the first 0.13 is the "normal state before destabilizing"; cut it and there is no contrast |
| Condensing cross-fade | 0.60-0.71 (inOutCubic) | The text swap must complete inside the peak boiling segment; earlier gives the game away with a double-image of two lines of text |
| Glow envelope | burst·0.3 + cond·0.7 - settle·0.45 | The condensing surge is the sync point, pressing on a BGM accent; do not let the falloff reach 0, keep a soft-glow "residual warmth" |

## Known pitfalls
- The demo copy is `{ vmotion. Now Live }` -> condensing into the `vmotion` wordmark (all lowercase); when moving to another project's short mark, both `<text>` lines must be changed: the whole-line phrase `{ XX. Now Live }` and the short mark XX must refer to the same subject, otherwise the narrative breaks
- A longer short mark (>6 characters) needs the font size reduced or the selection box bw widened in sync, otherwise after condensing it overflows the box and the visual center of mass shifts. The demo's 15-character brand name shrinks the whole line from 33px to 26px and the short mark from 54px to 44px, and the landing range of the stray grains is widened in sync to the wordmark's letter faces
- `feDisplacementMap` performs poorly on Safari; this card is a 2s short beat so it is acceptable; if you lengthen the duration, measure the frame rate
- The selection box must exit (0.55-0.64) before condensing completes (0.71): leaving the box until after solidifying reads as "not finished selecting", the semantics reversed

## Reference implementation
demos/outro/grain-dissolve/
(GrainDissolve.tsx)
