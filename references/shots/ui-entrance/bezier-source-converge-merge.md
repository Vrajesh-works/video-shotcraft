---
name: bezier-source-converge-merge
summary: Four source nodes on the left each have a thin bezier curve to one convergence point on the right. The curves draw on left to right in a stagger, each node slides along its own curve to the convergence point and shrinks to nothing in three accelerating stages, accent-colored data packets glide along the paths throughout, and once the merge completes the curves erase backward from the left end, leaving only the brand mark (demo: a white porcelain disc carrying the vmotion lens mark)
use_when: The core mechanism shot for "many sources, one integration / unified access / data convergence"; explainer segments for integration, aggregation and single-entry-point products
duration: about 5.6s (168f@30fps)
energy: medium (a long shot that advances slowly and relies on gliding packets for life; the merge moment is the only small peak)
---

## Intent
"We unified four sources" is an abstract sentence. This motion turns it into a visible physical process: first establish four independent paths (the draw-on reads as "connected"), then let the four sources actually travel down their paths into one point and get absorbed (shrinking to 0 reads as "merged"), and finally erase the paths and keep only the brand mark ("now there is only one"). Each of the three beats has a clear start and end, so viewers read the cause and effect without narration.

## Motion core
- Path geometry: each `d = "M -22,y L 74,y C 186,y 214,120 332,120"`. The start is -22, outside the frame; 74 is the resting position of the source node; after that a cubic bezier curves toward the convergence point (332,120). The four paths differ only in start y (36/92/148/204), so their curvature and entry angle naturally differ.
- Draw-on uses `stroke-dasharray = len` + `dashoffset = len*(1-draw)`, with `seg(t, 0.04+i*0.045, +0.17, E.outQuad)`. The 0.045 stagger makes the four lines look connected one after another instead of lighting up together.
- Nodes are placed with `getPointAtLength`: x=74 is exactly the end of the straight segment, so the path fraction is calibrated directly as `f0 = 96/len` (the earlier 40-step scan was too imprecise and the four nodes would not line up in a column). At runtime `frac = f0 + (1-f0)*conv`, with `conv = seg(t, 0.34, 0.74, E.inOutCubic)`. Nodes move **along the real curve**, not by interpolating between two points.
- Three-stage shrink: when `conv < 0.75`, 44 to 15px (slow slimming); when `conv >= 0.75`, 15 to 0px (the last quarter of travel drops everything). The size change rate in the later stage is more than 4x the earlier one, which creates the "sucked in" acceleration. The font size shrinks with `size*0.26` so labels never detach from nodes.
- Data packets: `pkCycle = (seg(t, 0.1, 0.74, E.linear)*2) % 1` runs two whole cycles, with a phase offset of `i*0.13` per path. Opacity uses `1 - |cycle-0.5|*0.6` so a packet is brightest mid-path and faint at both ends, which avoids packets popping into existence at the start.
- Erase: `erase = seg(t, 0.78, 0.9, E.outQuad)` pushes dashoffset negative (`-erase*len`), so the dash retreats from the **start** end, opposite to the draw-on direction, and reads as "the path pulls back".
- Badge: `seg(t, 0.16, 0.26)` fades it in while scaling from 0.7 to 1. At the merge moment it does one receive pulse (0.7 to 0.78 outBack adds 12%, 0.78 to 0.86 outQuad returns). The `endCap` caption at the end fades in after 0.84.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Source count | 4 paths (y=36/92/148/204, spacing 56) | 4 is the sweet spot with clearly different curvature and no tangles; above 6 the middle beziers nearly coincide and entry angles are indistinguishable |
| Draw-on | start `0.04+i*0.045`, window 0.17, outQuad | A 0.045 stagger is about 7f; zero reads as four lines flashing on together and loses the "connected one by one" meaning |
| Converge window | 0.34 to 0.74 (inOutCubic) | 40% of the whole piece, the main segment; the slow start of inOut is "launch" and the slow end is "arrival", and swapping to linear instantly becomes a constant-speed conveyor belt |
| Three-stage shrink | 44 to 15px (first 75%), then 0 (last 25%) | The later the 0.75 break point, the more abrupt the absorption; moving it to 0.5 turns it into "shrinking all the way" and loses the gulp |
| Packet cycle | 2 whole cycles (0.1 to 0.74 linear) | Must be whole cycles or the last frame leaves a packet mid-path; going up to 4 reads as an urgent data stream and overlaps nodes more easily |
| Packet phase offset | `i*0.13` | Staggers the four packets so they do not line up and arrive together; 0 shows four packets merging in formation, like one departure |
| Erase | 0.78 to 0.9, dashoffset negative | Finishes in 12f; erasing must happen after all nodes are gone (conv ends at 0.74, nodes finish fading before 0.92), otherwise the lines vanish first and the nodes hang in air |
| Badge pulse | outBack +12% (0.7 to 0.78), then fall back (0.78 to 0.86) | 12% is the "received" magnitude; above 25% it steals attention from the convergence itself |

## Known pitfalls
- `getTotalLength` / `getPointAtLength` only work after the SVG is attached to the document and laid out. The code does this in the first-frame `prime()` guarded by a `ready` flag. When ported to Remotion the first frame may not get a length (the fallback is `|| 380`). The safe approach is to compute after `useEffect`/layout, or precompute a constant table; otherwise the first frame shows a one-time misplacement jump.
- `f0` is calibrated directly from the straight segment length 96 (`96/len`). The old version used a 40-step linear scan with only 1/40 precision, so the node rest positions drifted from 74 and the four nodes did not line up in a column. After changing the path (especially the straight segment length), update this calibration too.
- Node opacity only starts fading after `conv > 0.92`, but conv reaches 1 at t=0.74, so nodes disappear when their size hits 0 rather than fading out. This is deliberate (something being sucked in should not fade), but if you move the three-stage break point later you will see nodes vanish abruptly while they still have size.
- The nodes are grayscale line icons (demo: four materials: page screenshot / shot card / code / sound) on white porcelain placeholder discs (the gray layers only distinguish the four paths); in production swap in real source logos. Keep the accent color for the packets and ripples only; do not color the nodes or the visual weight of the convergence point is stolen. The convergence mark must sit on an opaque disc: path ends and packets all land at the center of the convergence point, and an open-shaped mark (such as the lens viewfinder) placed directly there would show line ends through its gap.
- The convergence point (332,120), the SVG viewport 440x240 and `overflow:visible` are one bound set of coordinates. Changing the canvas ratio means re-measuring the whole set, and the path start of -22 relies on `overflow:visible` to show the part outside the frame.
- The caption "From screenshot to showreel" (the vmotion tagline) appears after 0.84. If you add narration, line this caption up with the spoken word rather than with an animation node.

## Reference implementation
demos/ui-entrance/bezier-source-converge-merge/
(BezierSourceConvergeMerge.tsx)
