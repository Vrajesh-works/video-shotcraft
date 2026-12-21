---
name: scan-bracket-sweep
summary: a document pops to the center, L-shaped viewfinder brackets drop onto its four corners, and a scan light band dragging a gradient trail sweeps back and forth over the document 5 passes: the document stays still throughout, and only the light is reading it
Use for: process shots of "this content is being parsed / verified"; capability demos of document products; the middle of an upload -> analysis chain
duration: about 5.0s (150f@30fps)
energy: medium-low (mechanical and restrained, with the rhythm all in the breathing of the back-and-forth sweep)
---

## Intent
Let the viewer see that "this thing is being read line by line by a machine". The viewfinder brackets first frame the target (announcing the object of inspection), and the scan light band then travels back and forth through the whole piece (announcing the process of inspection). The lifeline is that **the document itself is completely still**: once the document also moves, the viewer cannot tell whether it is "being inspected" or "loading".

## Motion core
- The document pops from scale 0.86 to 1 with `seg(0→0.11, outCubic)`, with opacity running `dp*3` to full brightness early, landing before the scale finishes: first "it's there", then "it's steady"
- The four 34px L-shaped corner brackets land in turn with `i*0.022` stagger, each finishing in 0.055, closing in from outside along the diagonal with an 8px displacement (overshoot easing, about 8% light overshoot before settling)
- The scan window `t 0.17→0.95` is cut strictly linearly into 5 passes, and within a pass `inOutSine` is slow at both ends and fast in the middle, with 12% left fully paused at the end (`local=(raw-pi)/0.88`)
- Light band = a 1.2px indigo core + a 10px symmetric soft glow + a trail; the trail is up to 82px long, `SCAN .2→0` multiply blend, with the length scaling with scan speed (collapsing to 0 at the paused end of a pass, so it does not jump on reversal); the direction flips with `dir`: going down it hangs above the band, going up it hangs below, with the gradient reversing in sync
- Table rows the light core passes are lit slightly (row background SCAN 9%, Gaussian falloff): the light reads, the document does not move
- The whole light band is clipped inside an `overflow:hidden` layer with the same 10px corner radius as the document, fading in `0.16→0.20` and fading out `0.93→0.99`

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Document pop-in | scale 0.86 -> 1, t 0 -> 0.11 outCubic | A start value below 0.8 becomes "flying in from afar"; the pop-in should be small to feel like UI |
| Viewfinder brackets | arm length 34px, round-cap stroke 1.6px, expanded outward −7px; stagger 0.022 / 0.055 each | All four corners appearing together reads as a static border; a 0.022 offset is enough to read "dropping in one by one" |
| Scan passes | PASSES=5, window t 0.17 -> 0.95 linear | 3 passes are not enough to read as "back and forth"; 7 or more are each too fast within 5s |
| In-pass easing | inOutSine + a 12% pause at the end | The pause is the breathing spot of "I saw this pass clearly"; remove it and it becomes a constant-speed swing |
| Light band | 1.2px core + soft glow + a trail of <=82px SCAN .2 -> 0 (multiply) | A line that is too thick (>4px) reads as the edge of a mask rather than light; a black-gray trail reads as dirt |
| Trail direction | going down top:−tail / going up top:0, with the gradient flipped together; tail follows speed | Flipping only one: the trail runs ahead of the motion and reads as "the light being sucked back"; a fixed-length trail jumps wholesale to the other side on reversal |
| Clipping layer | the same 10px corner radius as the document, overflow:hidden | Leaking outside the document makes it "scanning the picture" rather than "scanning the document" |

## Known pitfalls
- The light band must be clipped inside the document's bbox, with the same corner radius as the document: any leak loses the semantics of "scanning this document"
- The trail's `top` and the gradient direction are two independent places in the code; when changing the scan direction, change both, and missing one gives the anti-physical look of "the trail in front"
- The brackets' 34px arm length and −7px outward expansion were set for a 300×178 document size; when switching to a real screenshot recompute for the new size, and an arm longer than 1/4 of the short side covers the content
- Two color variables: INK (brackets + body text) and SCAN (light core + soft glow + trail + row lighting); to reskin, change only these two

## Reference implementation
demos/effects/scan-bracket-sweep/
(ScanBracketSweep.tsx)
