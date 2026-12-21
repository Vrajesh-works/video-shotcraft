---
name: riso-print-hits
summary: misregistration impact frame: riso-misregistration-hit, a single shot: at the instant the title hard-stops it splits into two-color riso plates, shakes twice and "snaps" into register
Use for: hit emphasis on a title/card, the paper-and-ink aesthetic version of the "glitch flash"; a single-shot climax once or twice per video
duration: 4s (120f, single shot)
energy: high
tags: typography
---

## Intent
The RGB chromatic glitch flash (part of impact-feedback form C) is a phosphor-screen language and clashes with a paper-and-ink tone. This card gives a printing equivalent: the element splits into two single-color riso plates (demo: fluorescent pink x blue; a multiply ink feel rather than a screen fluorescent feel, and when the two plates register they stack into a dark ink), like a risograph with misaligned plates, shaking a few times and "snapping" into register: the same impact, with the imagined medium switched entirely to ink on paper. Single shot: the plates split at the instant of the hard stop, oscillate and decay, and hard-cut into register, stamping a hit. The demo is a vmotion two-color riso promo poster ("CRAFT IT / LOUD." + three columns of selling points, with the single-color plate shot-engraving mark at the center of a round stamp).

## Method
| Form | Method | Use for |
|----|------|------|
| misregistration-hit single shot | The title slams in over 8f and hard-stops, splitting into two plates misaligned in opposite directions by ~40px, and after 44f of decaying oscillation hard-cuts into register + a scale pulse + an "ON REGISTER" round stamp comes down | A hit stamp once or twice per video; the instant a title/big type lands |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Two plates | two-color riso inks: fluorescent pink #ff4fa3 + blue #1f5fc4 (stacking into deep purple on register). `mix-blend-mode: multiply` over recycled paper (#f3eee2 + static paper fibers / ink grain), displacements in opposite directions; registering means both plates return to zero and coincide | The ghosting stacked by multiply is "the ink not lined up"; screen blending immediately becomes a fluorescent glitch; choose complementary hues for the two plates, ideally stacking to near black on register, and avoid pure gray (it reads as a shadow) |
| Misregistration envelope | `offset = A·cos(2πt/18)·exp(-t/60)`, A=(20,8)px with the two plates in opposite directions (300px title); hard cut to zero at frame 72 | The lifeline: registration is a **hard-cut jump**, not a gradual convergence: dropping to zero with a snap while still at ~11px residual gives the "snap"; a pure gradual convergence cannot read the beat of registration |
| Slam in | 8f Easing.in(cubic) slamming from off-screen to a hard stop, and the plates split on the hit frame | The split must be on the same frame as the hard stop: 2f late and it reads as two events |
| Registration pulse | on the zero frame a 4f scale 1.03 -> 1; on the same frame the round stamp comes down at scale 1.5 -> 1; on the hit frame the whole page hitches 1.2% and falls back over 10f | The stamping beat; omit it and the registration has no weight |
| Scope | the misregistration applies only to the title, while the background (sun / colophon / info column) stays in register | Splitting the whole picture reads as a glitch rather than printing |
| Ending | truly still for >=40f after registering | R1 |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- **Precedent on perceptible misregistration amplitude (real renders of this batch)**: the vocabulary's original ±5px is almost invisible to the naked eye at normal speed in a 1920-wide frame: start at 16px per plate / 32px total separation to be perceptible (for a 200-300px big title use 20px/40px); when the amplitude is in doubt, make an extreme version to show the user (perceptibility first)
- This card overlaps semantically with impact-feedback C (the negative impact frame): use this card for films with a paper-and-ink tone, use form C for game/anime tones, and never both in one video (P4)
- A mix of horizontal and vertical misregistration directions (mostly x, a little y) looks more like misaligned plates; purely horizontal reads as a side-to-side wobble
- With 300px big type at −0.045em negative letter-spacing, the horizontal strokes of adjacent glyphs can happen to meet exactly (such as the top bar from F to T in CRAFT), and the anti-aliasing on both sides stacks into a hairline bright seam: tighten the preceding glyph by another ~0.01em so the two strokes overlap

## Reference implementation
demos/effects/riso-print-hits/
(RisoMisregistrationHit.tsx)
