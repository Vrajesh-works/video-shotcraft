---
name: scanline-assemble-flyin
summary: the page opens as a blueprint board with only a grid and dashed slots, and a bright scan line sweeps from top to bottom; as it reaches each slot, the component for that spot flies in from off-screen, overshoots and snaps into place, with a directional afterimage blur and a bite-in corner mark on landing: by the time the whole page is scanned, assembly has just finished
Use for: "the page generates itself" openings; core demos of AI site-building / auto-layout products; capability narratives from blank to finished
duration: about 5.2s (156f@30fps)
energy: medium-high (the scan line is steady, but each component flying in is a burst, with density increasing)
---

## Intent
Give "the page being generated" a credible construction order: the scan line is the construction progress bar, and the components flying in from off-screen to snap into place are the construction actions. The key is that **the last block is installed exactly at the moment the scan finishes**: if the scan line finishes early or a component drags behind, the cause and effect of "the scan drives the assembly" falls apart.

## Motion core
- Frame 1 is already a complete "construction drawing": a full-screen blueprint grid (24px fine lines alpha .045 + 120px major lines alpha .085), a 1640×860 board dashed outer frame with a width annotation, and a dashed slot for each component (with small labels like `H1 820×250`): the viewer first sees "what is to be installed and where"
- The scan line runs **strictly at constant speed** over 8 -> 92f across the board y −20 -> 880: a white core + three layers of electric blue glow, fading out 60px beyond the board at each end; the 180px of grid behind the line is lit, and **the page base color is "brushed" out** (the board surface mask moves down with the scan line)
- Landing frames are computed backwards from the slot's lower edge: `land = frameAtY(y + h)`, sorted by lower edge and clamped to a minimum spacing of 4f; the 14f flight **takes off early**, so the component and the scan line arrive together. The demo measured NAV 19f · BADGE 29f · H1 55f · BODY 66f · MEDIA 75f · CTA 79f · STATS 88f
- The 7 components each have an off-screen start point: the nav from the top (0,−260), the badge / H1 / body from the left (−620 ... −980), the media card from the right (+900,+80, 6 degrees), the CTA / stats row from the bottom (+420 ... +460); `EASE.overshoot` overshoots ~8% to snap into place, with ±2-7 degrees of rotation returning to zero in sync
- While moving, speed is computed from the pose-center difference, and `SpeedBlur` smears along the flight direction (0.32x speed, <=18px), cleared 4f after landing
- Landing: the slot's dashed line disappears within 4f; four electric blue L corners (arm length 22px) bite in from 20px outside to 10px, lighting up over `land+1→+4` and settling over `+5→+14`; the full-width nav gets none
- The status row `BLOCKS 0n / 07` + a stopwatch running in real time; after the last block lands it switches to `✓ BUILT` with the stopwatch frozen, the blueprint grid recedes to 30%, the media card (a Milky Way sample film shot) lights up a notch, and the ~50f hold follows

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Scan line | 84f constant speed, board y −20 -> 880 | The finishing moment should be slightly later than the last block's landing to read as "scan complete = assembly complete" |
| Trigger conversion | land = SCAN0 + (y+h−Y0)/(Y1−Y0)·(SCAN1−SCAN0) | To change the scan window only change the four constants; the flight duration FLIGHT is the early-takeoff amount, and removing it becomes "moving only after the scan has passed" |
| Minimum spacing | prev + 4f | MEDIA / CTA, whose lower edges are close, would land together; only after clamping is there the density of "one block at a time" |
| Fly-in displacement | 260-980px from off-screen, set by the component's position | A displacement under 200px reads as "a shake into place", not coming from off-screen |
| Fly-in rotation | ±2-7 degrees | Over 12 degrees it reads as "tumbling", and it does not sit flush when snapping in |
| Fly-in easing | EASE.overshoot, 14f | The overshoot is the feel of "snapping on"; pure ease-out becomes a slide-in |
| Afterimage blur | directional SpeedBlur 0.32x speed, <=18px, cleared on settling | Isotropic blur reads as out of focus rather than speed; not clearing leaves a permanent blur layer |
| Landing corner marks | expand 20 -> 10px, arm length 22px, lit 3f / settled 9f | The corner marks are a visual substitute for the sound of "biting shut"; a full-outline flashing frame reads as a debug box, and 7 of them in a burst violates Q4 |

## Known pitfalls
- **The trigger moments are bound to the slot boxes in PLAN**: after changing the page template, re-measure each component's box, otherwise a component flies in before the scan line arrives
- Components are absolutely positioned in `Fly` with the slot as origin; the corner-mark layer is an SVG inside the component (overflow:visible), and if the component itself has `overflow:hidden` it clips the expanded corner marks: put the media card's clipping on an inner layer
- The page base color "brushed out" uses a linear-gradient mask on the board surface (following the scan line y), and the blueprint grid is a separate layer; both layers follow the scan line, and do not mask the grid too, otherwise below the scan line it becomes dead black
- It shares the logic of "the scan line is the cause" with `scanline-annotate-focus`; the two cards can be chained (assemble first, analyze after), but the scan line must change direction or leave a gap, otherwise it reads as a repeat
- The page content is the vmotion landing page (nav with the shot-engraving mark + wordmark, the "Shoot the / launch film." H1, a sample film shot card), and the accent color (electric blue / cyan) is taken from LOOKS.midnight; to reskin, change L

## Reference implementation
demos/effects/scanline-assemble-flyin/
(ScanlineAssembleFlyin.tsx)
