---
name: vertical-word-roll-blur-cycle
summary: The sentence-end word becomes a vertical roller, with 3 word changes of 0.55s each (70% outQuint + 30% outBack, fast at first then very slow with a slight overshoot), adjacent rows get vertical blur and grayscale by distance, and at the instant the center word settles it is tinted from gray to the accent color
use_when: One-sentence selling points like "Crafted for ___" / "Built for ___", a stem + a list of audiences / objects; a clean beat in a light-base brand video
duration: about 5.0s (150f@30fps: rest -> 3 word changes -> the whole group fades out at the tail)
energy: medium (a steady three beats, no peak)
---

## Intent
The best solution for changing the sentence-end word is a roller rather than fade in and out: a roller has built-in **direction** (turning pages upward),
and the viewer knows "there is a next one". This card's two identity markers are the **vertical blur** on adjacent rows
(roller depth of field, simulating the defocus of a mechanical drum) and the **tinting** on settling (gray -> accent color,
"this is the answer"). The stem (demo `Crafted for`) stays dead still throughout: the eyes are pinned on the roller,
and if the stem wobbles the listing feel falls apart.

## Motion core
- The position value `p` accumulates over 3 windows: `STEPS = [0.16, 0.36, 0.56]`, each window 0.11
  (about 16f, about 0.55s), with 0.09 of rest between windows for the viewer to read the word
- Each window's easing is a **blended curve**: `0.7*E.outQuint(u) + 0.3*E.outBack(u)`:
  outQuint gives the "fast at first, very slow after" mechanical deceleration, and the outBack 30% gives the settling a slight overshoot and fall back
- Reel positioning `translateY(ROW - p*ROW)`, ROW=44px, mask height `ROW*3`=132px
  (three rows showing): the center row is always the second row of the mask
- Three distance-driven channels, `d = |i - p|`:
  - blur: `3d` when `d<1`, `3 + 2*min(d-1,1)` when `d>=1` (5px at the farthest); the demo uses SVG
    `feGaussianBlur stdDeviation="0 b"` blurring only vertically, and while turning adds <=4px of vertical motion blur by roller speed (0 at rest)
  - opacity: `1 - 0.65d` when `d<1`, otherwise `max(0.1, 0.35 - 0.23(d-1))`
  - color: `mixHex(ACCENT_DIM, ACCENT, clamp01(1 - 2.4d))`: **at d>0.42 it is fully
    the dim color**, so only the moment of truly settling is the accent color, and it is gray throughout the scroll
- Ending `seg(t, 0.9, 0.985)` fades out the whole group (stem + roller), leaving no afterimage for the next shot

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Word list | 4 words (Launches -> Demos -> Promos -> Every Shot), 3 word changes | The last word is the conclusion (the widest one) and the first three are examples; >5 words and viewers start counting, <3 words cannot be read as a "list" |
| Beat points | `[0.16, 0.36, 0.56]`, window 0.11 (~16f) | The 0.09 (~13f) rest between windows is for reading the word, and a beat that cannot be read is as good as no change; a window >0.18 leaves old and new on screen together too long |
| Easing recipe | `0.7*outQuint + 0.3*outBack` | outQuint is the source of the mechanical deceleration; the outBack 30% gives the settling a "click", and pure outQuint reads as an electronic screen sliding |
| Row height / viewport | ROW 44px, mask `44x3`px, word width 190px | Three rows showing is what gives the drum feel (one row reads as fade in and out); the hard-coded width 190 is to avoid crowding the stem, and for longer words add to it in sync |
| Adjacent row blur | Adjacent rows 3px, farthest 5px, **perceived only vertically** | The blur is the identity card of "roller depth of field"; delete it and it degrades into word-tag translation; >8px the adjacent rows smear into gray bars that cannot be read as text |
| Settle tinting | `1 - 2.4d` mapping ACCENT_DIM -> ACCENT | The coefficient 2.4 makes the tinting happen only at the instant of settling; <1.5 colors it mid-scroll and the sense of an answer falls apart |
| Font size and weight | The stem and roller are both 30px/800, `letter-spacing:-.5px` | They must be exactly identical: a roller word larger than the stem reads as two elements, not one sentence |
| Ending fade-out | `seg(t, 0.9, 0.985)` whole group | About 40f of rest after the last word settles, then fade out; without a hold the listing was in vain |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- **The mask width is hard-coded at 190px**: when changing the word list the longest word (demo `Every Shot`, and a phrase with a space needs `white-space: nowrap`) must fit in,
  otherwise the text is clipped; conversely if all the words are short a big blank is left on the right and the sentence's center of mass leans left: when changing the word list
  re-measure the width once
- The word length difference should not be too large: the mask width is fixed (this card does no width adaptation; that is
  pill-chip-slot-cycle-handled's job), and when the length difference is >2x the short word looks isolated in the frame
- The stem must be pinned: the demo uses `flex + gap:14px` because the constant mask width does not push the
  stem; once changed to an adaptive-width roller it must be switched to absolute positioning anchored at the left end,
  otherwise the stem swings left and right with the word width
- `p` is **accumulated** from the three windows, so the three windows must not overlap: overlap lets p
  cross a whole row within one frame and the roller "skips a notch"
- Division of labor with pill-chip-slot-cycle-handled: that card is a dark capsule + adaptive-width push-apart
  (the word is a badge), while this card is a bare-word roller (the word is a sentence component): keep only one in a video
- Sound: each settle is a rhythm point, paired with a light mechanical / switch sound; for three in a row alternate two samples
  to avoid a machine-gun feel; for the pairing discipline see sound-design.md

## Reference implementation
demos/typography/vertical-word-roll-blur-cycle/
(VerticalWordRollBlurCycle.tsx)
