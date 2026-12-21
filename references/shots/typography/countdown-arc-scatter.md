---
name: countdown-arc-scatter
summary: Nine equal-size numbers on a paper dial are arranged tangentially along a large arc, the whole dial sweeps 96 degrees then decelerates to a hard stop; "5" stops at the arc's apex and then translates into place as the first character of the title, while the other numbers scatter in place with blur, the title fades in word by word with blur, and the last word turns to the accent color
use_when: Countdown / duration promise copy ("5 min to install"); a data reveal beat; a short light-background shot that needs "dashboard" vocabulary
duration: about 3.3s (100f@30fps: sweep ~30f + settle 20f + title forms a sentence + hold 22f; can be compressed to a 33f single beat at minimum)
energy: high (a 96 degree big sweep squeezed into ~20 frames, pure impact)
---

## Intent
"Installed in 5 minutes" written as a static title card is something nobody believes. The
dial sweep puts the number inside a **range**: 45, 35, 28, 22, 17, 10 sweep past, stopping at 5.
What the viewer sees is "from a lot down to a little", and the number carries its own argument.
After it stops "5" does not vanish but **translates to become the title's first character**,
one element completing an identity switch from instrument to copy, which is the most valuable move of this card.

## Motion core
- Arc layout: 9 numbers hang on the same center (the demo draws in native 1920x1080: center (960,1150), R=700, arc apex y=450),
  `ang = (i-6)*24` deg, position `x = cx + sin*R`, `y = cy - cos*R`, and each is then `rotate(position angle)`, a **tangential layout**,
  with the numbers tilting along the arc as if engraved on the dial face; numbers 112px Helvetica bold tabular, equal size and weight
- Whole-dial sweep: first a 5f reverse charge-up +3 deg (anticipation), then a physical spring 99 deg -> 0 deg (damping 12 / stiffness 60,
  overshooting 0 deg by about 2 deg at ~24f, settling at ~34f): "decelerate to a hard stop + one needle rebound" is all of the force of "arriving"
- Fade in and out at the two ends of the arc: `op = clamp((70 - |pa|)/22)`, the position angle beyond +/-70 deg goes to zero and fades in from +/-48 deg:
  **no mask, opacity computed from the angle**, so the numbers "rotate into view"
- The "5" at `i=6` has its angle designed to be 0 (stops dead at the arc apex after the sweep), and takes off 2f before the rebound settles: a 20f asymmetric in-out (EASE.swift)
  translates to the title's first-character slot, with the same curve doing the 112 -> 150px enlargement and the rotation back to upright. The title's first slot is an empty space of fixed 0.6em width,
  and the flying "5" also uses a same-width centered box, so the landing point is strictly aligned with the slot center and no element swap is needed
- The other 8 numbers defocus and fade out in place over 28 -> 44f (`blur(out*6)`, **no displacement**, since displacement would fight the "5" translation), yielding
  4f before "5" takes off; during the fast sweep segment each number gets directional motion blur by tangential speed (zero once steady)
- Dial layering: a ring of fine ticks inside the numbers rotates at the same speed as the dial (one every 4 deg, longer at number positions); the accent-color needle hangs on `rot*0.35`
  and follows: **a 0.35x differential speed**, two rotation speeds producing the "dial face + needle" layering; an outer static hairline arc + a top accent-color readout mark,
  which remain on the poster at 35% after the dial face disperses (the title looks as if read off the instrument)
- The three title words each get `blur((1-p)*10)` + fade-in + 0.12em upward float, windows 42-56 / 46-60 / 50-66f (overlap = one sentence);
  the last word interpolates from ink to the accent color over 64-76f (demo vermilion), the only color event in the whole piece; below, a mono 34px command line adds a product fact (the demo uses vmotion's real install command `npx skills add Vrajesh-works/vmotion-studio`; top right is the vmotion wordmark)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Number sequence | `[45,35,28,22,17,10,5,4,3]`, spacing 24 deg | A decreasing unequal spacing (45 -> 35 -> 28...) feels like a real range; an arithmetic sequence reads as a ruler; "5" must be at slot i=6 (the first 6 sweep past, 2 are reserved after) |
| Arc radius | R=700px, center below the frame (apex y~450) | The radius sets the arc's curvature: <R/3 of the frame width and the numbers crowd into a small circle; when the arc is nearly straight the dial feel vanishes; the visible arc as a whole should span 60-70% of the frame |
| Sweep | charge-up +3 deg 5f -> spring 99 deg -> 0 deg (damping 12 / stiffness 60, ~2 deg overshoot) | An overshoot >4 deg reads as a spring toy; an in-out ease stop with no overshoot lacks an instrument's crispness |
| Visible angle window | `(70-|pa|)/22` (fully transparent beyond +/-70 deg) | 22 is the gradient width (about one notch); widen to 40 and the numbers enter and leave half-transparent, muddy; set to 0 and it is a hard-cut appearance |
| "5" landing | 32 -> 52f (20f, EASE.swift), 112 -> 150px, rotating back upright in sync | The landing follows right after the sweep stops with no stillness in between, otherwise it breaks into two actions; the landing point must be the title's first-character slot (fixed slot width guarantees alignment) |
| Other numbers fading out | 28 -> 44f + `blur(out*6)` | The fade-out starts **before** "5" takes off, yielding first; the blur makes the dispersal look like defocus rather than vanishing |
| Tick differential speed | needle `rot*0.35`; title word windows overlap about 10f, `blur (1-p)*10`px | The differential speed is the source of the "dial vs needle" layering, and 1.0 (same speed) reads as one whole texture rotating; overlapping word windows are "one sentence", queueing reads as three words each making its own entrance |
| Last word coloring | 64 -> 76f -> accent color | The only color event in the whole piece, and landing on the last word makes it the sentence's landing point |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- **33f is the extreme compression** (motion-lab original: sweep 17f, "5" landing 6f, three-word fade-ins about 5f each), with information density far above the readable limit;
  the demo has been stretched to 100f. When changing the duration again, scale all the time windows by **the same ratio** (the ratios were tuned), and do not stretch only the sweep segment
- **Re-estimate the title width when changing copy**: the demo uses `TITLE_EM` (the whole line's em width estimated from character widths) to center the title, and the "5" landing point
  is derived from the fixed 0.6em first slot. If the copy changes, only edit `WORDS` and `TITLE_EM`, and the landing point aligns automatically, but the centering of the whole line has to be re-estimated
- The dial numbers must be **equal in size and weight** (demo 112px/700): uneven sizes read as data visualization,
  not a dashboard sweeping past
- The angle design of "5" (i=6 -> ang=0) is the foundation of this card: whenever you change the length of the sequence or which number
  is the protagonist, the protagonist's `ang` must still compute to exactly 0, otherwise it is not at the arc apex when the sweep stops
- Light backgrounds first: warm white paper + ink numbers + a single accent color is the source of this card's clean feel; a dark-background version
  needs a whole retuning (and the blur used for the fade-out goes gray on dark)
- Sound: the sweep stop and the landing are two closely spaced rhythm points (only a few frames apart),
  so pair two short sounds with different timbres (a mechanical stop for the sweep stop, a light settle for the landing); the same sound fired twice in a row
  blurs into one sound; for the pairing discipline see sound-design.md

## Reference implementation
demos/typography/countdown-arc-scatter/
(CountdownArcScatter.tsx)
