---
name: outline-word-fill
summary: A hollow word (thin warm-gray outline, weight 500) shrinks into place from 3.2x with a fast-then-slow curve, a large dashed circle then closes in from 2.8x around the word and slowly spins, horizontal dashed lines on the left and right extend inward from the frame edges; the outline brightens slightly first, then a solid white-hot word is hard-cut lit within one frame, and one flash of glow settles it
use_when: The hammer-blow beat of a single-word benefit / slogan; a "nail" shot on a rhythm hit point; an emphasis frame in a dark-base brand video
duration: about 3.0s (90f@30fps, a short single beat + 36f settle)
energy: high (3.2x shrink + instant lighting, short and high impact)
---

## Intent
To hammer a word in like a nail, it is not a slow fade-in but **two settlings** that do it: first a giant hollow word
shrinks rapidly into place (the settling of size), then the outline turns solid white within one frame (the settling of texture). The 1.5s in between,
the dashed circle closing and the horizontal dashed lines extending inward, is the "aiming" process: technical
drafting vocabulary that makes the lighting beat read as "confirmed". The fill **must be instantaneous**: a slow sweep fill turns
the nail into a slow beautifying animation.

## Motion core
(The demo is calibrated in native 1920x1080 coordinates and frame numbers; look = ember warm black / orange)
- Hollow word fast-then-slow shrink: `scale = mix(3.2, 1, ramp(f, 2, 11, EASE.snappy))`, fading in over 2-8f:
  **the shrink window is only 11f**, so fast it is almost an impact; instantaneous defocus by scale speed (zero once steady)
- Two-layer word: `outline` (`color:transparent` + `-webkit-text-stroke:2px` warm gray) and `solid`
  (white-hot #fff5ee, initial opacity 0) stacked, 220px / **weight 500** Helvetica Neue
  (a medium weight, not the title's 800: a hollow word that is too heavy smears into a block)
- Large dashed circle (r=410, `dasharray 22 18`) + inner ring of 72 tick marks (a long tick every 30 deg, rotating slowly in reverse) + four registration ticks:
  fading in over 8-18f, `scale 2.8 -> 1` closing slowly over 8-52f (EASE.out, **44f, the slowest curve in the whole piece**); the main circle spins at 0.22 deg/f,
  braking to a stop at the moment of lighting ("lock"), and the inner ring keeps rotating slowly so the picture still breathes during the hold
- Left and right horizontal dashed lines (`dasharray 14 12`): over 28-46f they extend inward from the frame edges to 28px outside the circle edge, with a crosshair dot at the line end;
  above the lines mono readouts "BEFORE 1 week" / "AFTER 4 hrs" tell "faster" as a set of before / after data (hand-keyed one week vs vmotion finishing in one afternoon)
- Outline warm-up: 44-53f warm gray -> bright orange-white with a little outer glow, giving the hard cut a "charging" prelude
- **Instant fill**: at frame 54 `lit = frame >= 54 ? 1 : 0`, the solid and outline opacities hard-cut, with no intermediate state;
  on the same frame the circle / horizontal lines lock to orange and the right-hand readout turns orange
- A fleeting glow: `flash = lit * (1 - ramp(f, 54, 8))`, two text-shadow layers white 14px + orange 60px, after decaying in 8f
  only a very faint orange halo remains; a shock ring expands 160px from the circle edge and dissipates in 14f (only once); the stage key light pulses once in sync
- Settling: over 56-70f the eyebrow inside the circle (a small vmotion logo + lowercase mono wordmark) / sub line (40px, "One prompt to a finished promo.") rise, 70-90f hold, and the whole piece pushes in very slowly 1 -> 1.015

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Shrink | `scale 3.2 -> 1`, 11f window, snappy | 3.2x is the amount of "stepping back from in front of the face"; <2x reads as an ordinary scale; a window >20f becomes a slow zoom and the impact is lost entirely |
| Weight and size | 220px / **500**, about one third of the frame width | A weight of 700+ on a hollow word makes the thin outline wrap a big blank, reading as a balloon letter; 500 is the sweet spot for hollow words |
| Outline | 2px warm gray (138,118,104), warmed up to bright orange-white before lighting | A thin outline is "drafting" vocabulary; >4px becomes a doodle; delete the warm-up step and the hard cut seems to come from nowhere |
| Dashed circle | r=410, `dash 22 18`, scale 2.8 -> 1 (44f), spin 0.22 deg/f, braking at lighting | The 44f slow closing is the "breathing" of the piece, contrasting fast and slow with the 11f word shrink; squeeze the window to 20f and the two collide |
| Horizontal dashed lines | `dash 14 12`, extending inward over 28-46f to 28px outside the circle edge | The extension end must stop outside the circle edge (not entering the circle); extending the full width reads as a crosshair, which is overdone |
| Instant fill | Hard cut at frame 54 (decided by frame, not a normalized time window) | **This beat is the whole purpose of the card**: any slow sweep (>3f) downgrades the nail into a beautifying animation |
| Glow | White 14px + orange 60px, decays in 8f; shock ring 14f | A fleeting flash is what feels like "lighting up"; a sustained glow reads as a glowing font and the texture instantly looks cheap |
| Duration | 90f (3.0s): hold 36f after lighting | With <20f after lighting the viewer has no time to read the sub line and readouts |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- **Only suitable for a single short word (demo `Faster`, 6 letters)**: font size 220 and dashed circle r=410 are a hard-coded
  set of coordinates, and a longer word pokes through the circle and the inward extension end of the horizontal lines also presses onto the word: switching to
  two words or four Chinese characters requires adjusting `SIZE` / `R` / the extension end point in sync, all three
- `-webkit-text-stroke` is a prefixed property that works only in Chromium / WebKit; in Firefox
  the outline layer is fully transparent (the word suddenly appears only at the lighting frame). Remotion runs on Chromium, so no problem
- The instant fill must hard-cut by **frame** (demo `frame >= POP`). An early version used a normalized time window `seg(0.742, 0.762)`,
  and once the piece was lengthened the window turned into a visible gradient of several frames: when changing the duration only move the `POP` frame number
- Dark base only: warm black base + thin outline + glow are the whole effect; on a light base the hollow word
  is almost invisible and needs a whole retuning
- Sound is heavily relied on: the lighting frame must have a short accent hit (metal / switch / low-frequency thump),
  which is half of the card's "nail" feel; for the pairing discipline see sound-design.md; division of labor with
  word-relay-geometry: that card is a three-word relay (this card is the independent, upgraded version of its first segment),
  and the two are not placed side by side in the same video

## Reference implementation
demos/typography/outline-word-fill/
(OutlineWordFill.tsx)
