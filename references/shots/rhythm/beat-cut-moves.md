---
name: beat-cut-moves
summary: Hard cuts as a percussion instrument. A burst-flash freeze: three white flashes each hard-cut to a different crop of the same picture (wide -> card -> close-up), the shutter afterglow settles, and it comes to rest on the close-up.
use_when: Highlight passages where the "cut" itself is played as a drumbeat; the ceremony of an awards-style burst, the coronation of key information
duration: whole piece 140f ~4.7s (live footage 30f + three flashes + hold 70f)
energy: High
tags: transition
---

## Intent
The library's rhythm vocabulary has only ever covered the rate "within a single motion" (speed-ramp-freeze freezes and then unfreezes within the same take)
and "how long to stay after settling" (the R-series breathing precedent); no word covers **how to arrange the cut points between multiple shots**.
This card fills that gap: a hard cut has no transition at all, and the interval between cut points is itself the score:
three white flashes with a tightening interval (22f->18f), reading as a shutter burst (A). It does not conflict with the R series:
R governs the stay after settling, this card governs the arrangement of cut points, and when the cut string ends it must be followed by a sufficient hold to
give the breathing back. Note that this is a deliberate exception: the rhythm preference precedent is one-way "slow down", and the harder
the cut string cuts, the longer the hold after the cuts must be than usual.

## Choosing a form
| Form | Approach | Use for |
|----|------|------|
| A paparazzi-flash burst freeze | Three white flashes each hard-cut to a different crop of the same footage (wide -> card close-up -> "Take 1" close-up); before each flash a focus frame locks onto the next crop, the shutter afterglow settles, and the third flash rests on the close-up (demo: the vmotion "Shot of the Year" award card, with a backdrop of tiled vmotion marks / wordmarks) | The ceremony of a highlight moment: an awards burst, the coronation of a key number / key sentence |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Three flash cut points | 30/52/70 (interval 22f->18f tightening), before the flash a 30f slow push on "live footage" (small flashes of other cameras on the backdrop) sets off the post-flash freeze | The part before the flash must be alive; three flashes over dead footage the whole piece cannot read as a "freeze" |
| White flash layer | each flash opacity 0.95->0 decaying over 4f ease-out; on the flash frame +-2px seed-hash full-screen jitter | Starting at 0.95 gives the burst of a flash bulb; a decay >6f becomes a soft-light transition and loses the shutter feel |
| Shutter afterglow | the cut-in view scale 1.03->1 settles back over 6f ease-out + a -16px sink to zero | The afterglow is "got shaken when photographed"; remove it and the three flashes read as slideshow page turns |
| Three crops | the same picture with a CSS zoom focus change: 1.0 wide / 1.6 card / 2.8 close-up ("Take 1") | Closing in layer by layer has a narrative direction; out of order (close-up -> wide -> close-up) reads as a cutting error; crop edges must not slice a line of text in half |
| Focus preparation | 8f before the next flash the focus frame tightens from 1.3x to the next crop range (screen-coordinate projection), turning champagne color and locking 3f before the flash | This is the "get ready to shoot": viewers know in advance where the next shot is taken, so the flash feels like a pressed shutter |
| Final-segment settle | after the third flash the close-up holds 70f, with only a very slow push 1->1.015 + the HUD "SAVED" fading in | The three flashes are heavy blows, so the hold must be at least twice the usual; the freeze is a photograph, so add no in-picture motion |

## Known pitfalls
- **The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production**
- This technique is **strongly dependent on sound**: the cut points must be pinned to the beat points of the audio track, one shutter click per flash,
  and a silent version is just the picture jumping around; pin frames relative to the shot start per sound-design.md section 4.5, not to absolute frames
- The three crops must be "the same picture closing in layer by layer", not three unrelated pictures: viewers must always recognize
  who this is throughout the burst; do not use this form with footage across products/scenes
- At most 1 cut string per piece (P4 restraint principle): this is the loudest hit of the piece, and when it appears a second time
  the first was wasted
- The rhythm preference precedent is one-way "slow down", and this card is a deliberate exception: the hold after the cuts (70f)
  is a floor, not a suggestion, so err on the side of more
- A true hard cut = the frame falls in an interval and renders the corresponding view, with no transition frames at all; if you slip in a 2f cross-
  fade it is no longer a hard cut and the beat feel blurs immediately

## Reference implementation
demos/rhythm/beat-cut-moves/
(PaparazziFlash.tsx)
