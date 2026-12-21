---
name: radial-wave
summary: A 17x9 grid of dots lights up in a stagger by Euclidean distance to the wave source. Each dot's scale overshoots to 1.5 and settles to a steady lit state; after the first wave sweeps through, a second bright blue pulse contracts from the outer ring back to the center.
use_when: The "system powers on" beat in a product / brand opening; also the establishing shot for narratives about data grids, node maps and coverage
duration: about 3.8s (114f@30fps)
energy: medium-high (one burst at the start, then after the wave front passes it becomes a steady lit low-energy base)
---

## Intent
It rewrites the static fact "many dots exist at once" into the dynamic fact "energy spreads from one source to everything". What the viewer sees is not a dot matrix but a power-on: the center lights first, the brightness pushes outward like a ripple, and when it is done the whole array stays in the steady lit state, laying the ground for what comes next. The second, reversed wave is an acknowledgment, telling the viewer this system responds.

## Motion core
- The array is 17x9 for 153 dots in total; dots are positioned by percentage (`left:(c+0.5)/COLS`), so changing rows and columns needs no coordinate recalculation. Each dot stores a normalized distance `dist = hypot(c-cx, r-cy) / maxD` (maxD = hypot(8,4)).
- First wave: `seg(t, dist*0.35, dist*0.35+0.18, E.outCubic)`. The start is delayed linearly by distance (the outermost ring is delayed 0.35), and each dot's own travel is a constant 0.18; the wave front is "staggered starts" and not variable speed.
- Each dot's scale is not a simple 0 to 1 but `w1*(1+0.5*sin(w1*π))`: it swells to about 1.5 midway then returns to 1, and the sine envelope puts the overshoot in the middle of the travel instead of at landing.
- Second wave: `seg(t, 0.62+(1-dist)*0.25, +0.15)` flips the sign of the offset (outer ring first), uses `sin(w2*π)` as a pure pulse, adds a scale increment of 0.8 and an opacity increment of 0.25, and leaves no state after it passes.
- At the pulse peak (`pulse2 > 0.3`) the color hard-cuts to `#b9f2ff` and gets a `0 0 12px #7fd8ff` glow. Only the second wave glows, and the first wave stays the constant `#6c8cff` throughout, so the two waves never visually merge into one thing.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Array size | COLS=17 / ROWS=9 (153 dots) | The dot count sets the wave front's "resolution"; below 8 columns the distance bins are too coarse and the wave reads as three or four concentric rings hopping |
| Wave speed factor | `dist*0.35` | This 0.35 is the inverse of wave speed: larger means a slower wave and a longer tail; above 0.5 the outermost ring does not light until more than half the piece has passed |
| Single-dot travel | 0.18 (about 21f) | Sets the wave front thickness; below 0.1 the front is sharp like a scan line, above 0.3 the whole field lights almost together and the spreading feel disappears |
| Overshoot amount | `1+0.5*sin(w1*π)` to peak 1.5 | A coefficient of 0.5 is the amount of "a bounce"; removing the sine term gives a dull 0 to 1 fade-in, above 0.8 the dots overlap at the edges |
| Second wave | start `0.62+(1-dist)*0.25`, window 0.15, amplitude 0.8 | 0.62 is the breath between the waves; moving earlier than 0.5 overlaps with the tail of the first wave and reads as a chaotic flash |
| Steady lit base | `opacity = 0.25 + w1*0.5 + pulse2*0.25` | 0.25 is the presence of an unlit dot; at 0 it is all black outside the wave front, and the "scale" of the array cannot be conveyed |
| Highlight threshold | `pulse2 > 0.3` switches color + glow | The lower the threshold, the longer the glowing segment; this is a hard cut and not a gradient, and with the threshold near 0 an obvious on-off jump shows |

## Known pitfalls
- The wave source is hardcoded at the geometric center (`cx=(COLS-1)/2, cy=(ROWS-1)/2`). To start the wave from a corner or a "node", change cx/cy and maxD together, or the normalized distance exceeds 1 and the outermost ring's start is pushed beyond t=1 and never lights.
- The last frame is not completely still: the second wave window for the center dot (dist=0) is 0.87 to 1.02, so at t=1 it has only reached 87% and `pulse2` is about 0.41, still highlighted. For a loop or a clean ending, pull the second wave's start to within 0.85.
- The dot's `width:10px` and `margin:-5px` are a bound pair (centered by negative margin); changing the dot diameter must change the margin too, or the whole array shifts half a dot diameter to the lower right.
- There are only two color levels (steady `#6c8cff` / peak `#b9f2ff`); changing the brand color means changing these two plus the glow color, three places in all. The background `#0a0b10` is a precondition for the glow, and on a white background this brightness pulse is basically invisible.

## Reference implementation
demos/ui-entrance/radial-wave/
(RadialWave.tsx)
