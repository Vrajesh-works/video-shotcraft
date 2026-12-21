---
name: value-stagger-gradient
summary: As 16 bars enter, the delay is the time stagger while height / hue / offset / blur each spread into their own numeric gradient from first to last. In the second beat the stagger origin switches to the center, and the pulse amplitude is respread with the center as maximum.
use_when: Showcase shots for technique demos and parametric capability; can also be used directly as the entrance for data / spectrum / equalizer interfaces
duration: about 5.0s (150f@30fps)
energy: medium-high (the first beat is a continuous spread, and the center pulse of the second beat is one clear peak)
---

## Intent
stagger is usually only used to offset time. This card wants to say it can also offset **values**: the same index decides both "when it moves" and "how far it moves". The two beats are a controlled experiment: in the first beat the origin is at the first position (the gradient spreads monotonically from left to right), and in the second the origin moves to the center (the gradient spreads symmetrically about the center axis). The viewer sees not two animations but one recipe with one parameter changed. The code caption on screen swaps to the corresponding stagger call in sync, stating this outright.

## Motion core
- The core tool is an 8-line `staggerVal(i, n, a, b, ease)`: it normalizes the index into `k = i/(n-1)` and then `lerp(k, a, b)`, equivalent to anime.js's `stagger([a, b])` value mode, with an optional ease making the gradient nonlinear.
- Static gradients (written in setup, computed once): hue `staggerVal(i,N,200,320)` and max height `staggerVal(i,N,92,32)`. The 16 bars are naturally a slope from blue to purple and from tall to short.
- Dynamic gradients (used every frame): offset `staggerVal(i,N,46,14)` and blur `staggerVal(i,N,8,2)`. The first bar travels 46px and is blurred 8px, while the last travels only 14px and is blurred 2px. **Within one entrance every bar has a different travel.**
- First-beat time stagger: `d = i*0.02`, `e = seg(t, 0.06+d, 0.28+d, E.outCubic)`. Starting from the first bar, the 16 are spread over a window of 0.3; `opacity = e`, `filter = blur((1-e)*b0)`, `translateY((1-e)*y0)` + height `hMax*e` (bottom-anchored growth by height, so rounded corners are not flattened by scaleY), all three driven by the same e.
- Second beat changes the origin: `distC = |i - 7.5| / 7.5` is the normalized distance to the center, `w = seg(t, 0.56 + distC*0.13, +0.18)`. The center bar moves first and the wave spreads to both ends; this is `from:'center'`.
- The second beat's amplitude is also a gradient: `amp = lerp(1-distC, 0.06, 0.42)`, with the center bar pulsing 42% and the ends only 6%; `pulse = sin(w*π)` is a pure pulse, layered into both the height `hMax*e*(1+pulse*amp)` and `brightness(1+pulse*0.55)`.
- The code caption is a syntax-colored code strip that swaps sentences by crossing up and down over about 5f at t about 0.52 (the old sentence moves up and fades out, the new one replaces it from below), changing from `scale: stagger([1, 0.35])  hue: stagger([200, 320])` to `pulse: stagger([.06, .42], { from: 'center' })`, landing right between the two beats.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Bar count | N=16 (`left: 8+i*5.4%`, width 3.4%) | 16 bars give the gradient enough steps; below 8 the gradient reads as "every bar different" and not a slope, above 24 the bar spacing must be recomputed |
| Time stagger | `d = i*0.02` (about 3f per bar, 0.3 total) | 3f is a flowing spread; above 0.05 it becomes calling out bar by bar and the "wholeness" of the gradient is lost |
| Single bar travel | window 0.22 (about 33f, outCubic) | Travel is 0.73x the total stagger, so ten-odd bars move at once for most of the time; with travel below the total stagger it becomes one bar after another |
| Height gradient | `stagger([92, 32])`px | A 2.9x difference between first and last is a clear slope; a ratio below 1.5 shows no gradient, above 4 the end bars are too short to see |
| Hue gradient | `stagger([200, 320])` | A 120 degree span (blue to purple); with a span below 40 degrees the hue is wasted, above 200 degrees it wraps to red and the slope reads as a ring |
| Offset / blur gradient | `stagger([46,14])`px / `stagger([8,2])`px | These two are the main evidence of this card's "value stagger": change them to constants and the motion instantly degrades into an ordinary stagger entrance |
| Second-beat origin | `from:'center'`, `distC*0.13` | 0.13 is the propagation delay from center to ends (about 4f); at zero the whole row pulses at once and the `from` parameter is meaningless |
| Pulse amplitude gradient | `lerp(1-distC, 0.06, 0.42)` | Center 42% / ends 6% is a 7x difference, making the waveform obvious; giving the ends large amplitudes too reads as the whole row swelling together, and a center origin cannot be seen |
| Brightness pulse | `brightness(1 + pulse*0.55)` | A 55% lift makes the pulse readable on a dark base; this term has no gradient (same amplitude for all bars) on purpose: with too many gradients stacked the viewer cannot tell which is the lead |

## Known pitfalls
- The first and second beats meet end to end: the last bar's entrance ends at `0.28+15*0.02 = 0.58`, while the center bar's pulse starts at 0.56. Adding bars or enlarging the time stagger lets the entrance eat into the pulse section and the two beats blur into one thing; when adding bars push 0.56 later.
- The end bars' second-beat window is `0.69 to 0.87`, after which there is about 0.13 (20f) of complete stillness until t=1. This is the time for the viewer to see "the end-state gradient" clearly, not blank space.
- The denominator `C=(N-1)/2` of `distC` divides by zero when N=1; `staggerVal` already guards with `n<=1 ? 0`, but `distC` does not: changing the bar count to 1 gives NaN.
- The bar position `left: 8+i*5.4%` and the width `3.4%` are hand-fitted for N=16 (right edge of the last bar 8+15*5.4+3.4 = 92.4%). Changing the bar count means recomputing both percentages, or the bars overflow or crowd into the left half.
- The caption is an anime.js API call string, essentially a **technique note** and not content. In a real film either replace it with a title that has meaning or remove it; otherwise the viewer reads code.
- The 16 small dots at the bottom (`bottom:17%`, opacity .35) are static decoration and take part in no animation; their `left` offset of `+1.2%` is a hand-set centering amount against the bar width 3.4%, so changing the bar width means changing it too.
- The dark base (`#0a0b10`) + highly saturated bars (85%/66%) + 12px glow are a set; on a light theme both the glow and the brightness pulse fail, and the pulse must be expressed with saturate or shadow instead.

## Reference implementation
demos/ui-entrance/value-stagger-gradient/
(ValueStaggerGradient.tsx)
