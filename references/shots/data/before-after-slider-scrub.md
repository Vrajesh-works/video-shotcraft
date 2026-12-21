---
name: before-after-slider-scrub
summary: before/after comparison slider: the "before" and "after" versions are stacked, the divider bar first whips across fast and then sweeps slowly, and the new version is "developed" into view as the bar passes
Use for: effect-comparison sections for AI enhancement / optimization / refactoring features ("before vs after" explained in one shot)
duration: 4-5s
energy: medium (the fast whip is the hit point, the slow sweep is the reading period)
tags: interaction
---

## Intent
The standard comparison grammar of AI image product launch films: the same picture "before" (low-contrast, hazy gray) and "after" (the clear version) are stacked, and a vertical divider bar with a round handle first whips from the left end to 70% (overshoot and bounce back), pauses for a beat, and then sweeps back at about 1/5 of the speed so the viewer can see the difference clearly. **The speed contrast of fast whip and slow sweep is the rhythm**: the fast whip announces "it changed", and the slow sweep proves "where it changed".

## Action phases
| Phase | Frame range (reference) | Content |
|------|------|------|
| 1 Rest | f0-14 | The bar rests at 8%, the picture is almost entirely "before"; f10-14 first winds up by pulling back left to 6.5% |
| 2 Fast whip | 12f | 8% -> 76% (out cubic) with overshoot |
| 3 Bounce back | 12f | 76% -> 70% |
| 4 Pause | ~18f | Let the viewer see the after clearly |
| 5 Slow sweep | ~48f | 70% -> 40%, showing the difference a second time |
| 6 Freeze | last >=40f | Truly still |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Speed ratio | fast whip 12f vs slow sweep 48f, about 5:1 | Under 3:1 the rhythm contrast is not perceptible |
| Reveal | the after layer's clip-path inset right edge follows the bar x | If the bar and the reveal edge are misaligned it is a visible glitch |
| Handle | round handle + a slight scaleX stretch driven by the speed difference (peak 1.18), automatically returning to 1 when still | The stretch gives the handle the weight of "being whipped" |
| Before treatment | low-contrast gray haze | A before that is too ugly is self-sabotage; the "bad" must be credible (a real old version / unoptimized state) |
| Corner tags | BEFORE/AFTER tags go inside the content area | Demo precedent: the first version covered the sidebar/avatar, which was a glitch |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- Both versions must share the same layout and camera position: with different layouts they read as two pages and the comparison fails (the same constraint as theme-switch-moves)
- In real use, both before and after use real screenshots (Q1): the before is a real state with old data injected / the feature turned off, not a fake before hand-made to be "deliberately ugly"
- The slow sweep ends at 40% rather than 0%, leaving a stretch of the after frozen on screen (the conclusion visible)
- Sound: one whoosh on the fast whip + a light tick on the bounce back, and the slow sweep is silent or a very light friction sound (S4)

## Reference implementation
demos/data/before-after-slider-scrub/
(BeforeAfterSliderScrub.tsx)
