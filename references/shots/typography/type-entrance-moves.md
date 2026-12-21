---
name: type-entrance-moves
summary: One title text entrance style: letter-drop-physics (characters fall under gravity, bounce, settle crooked, and on the last beat all snap upright into place together)
use_when: Entrances for big titles / chapter title cards; the same category as type-assembly-moves (assembly family) and document-typewriter-reveal (typewriter), chosen mutually exclusively
duration: single style 5s (including hold and still ending; action segment ~116f, demo 150f)
energy: medium-high (physical fun)
---

## Intent
The title-entrance library already has the typewriter (a steady document feel) and the assembly family (letters converging from elsewhere), and this card adds
physical comedy: characters fall from the sky, smash into the ground and bounce, settle crooked and wobbly, and on the last beat
all snap upright into place together, suited to a relaxed-tone opening ice-breaker (the demo has the brand name "Vmotion" slam down and settle,
with the subtitle "Every shot lands on the beat." floating out on the beat of the snap into place). At most 2 title-entrance kinds per video (P4).

## Approach
| Style | Approach | Use |
|----|------|----|
| A letter-drop-physics | Characters slam down staggered from the top, with gravity acceleration + two decaying bounces + settling crooked on landing, and on the last beat everyone straightens up together | A relaxed-tone opening; an ice-breaker title with a "living thing" feel |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Fall | Character i jumps in at frame 4+36*(1-(1-i/(n-1))^1.5) (first and last characters fixed at 4f / 40f, with intervals getting denser; demo 9 characters 6.5 -> 1.6f); y = -DROP + DROP*(t/24)^2 (gravity) -> 4u(1-u) parabolic bounce 30% -> second bounce 9% | The bounce decay ratio 30%/9% is the sweet spot for "springy but not rowdy"; three or more bounces read as jelly |
| Tilt | At the landing instant rotate to the seed hash +/-6 deg and hold | The tilt angle is half of the "physical feel"; everyone landing straight reads as an ordinary displacement entrance |
| Snap-into-place beat | After everyone settles (e.g. frame 110), 6f ease-out all rotate -> 0 + scale 1.06 -> 1 together | The collective snap is the full stop: snapping in place staggered breaks up the ritual feel of "standing at attention" |
| Ending | Truly still >=20f after the action finishes | R1: all properties locked during the still period (including after the tilt angle returns to zero) |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- The landing thud is a candidate slot heavily dependent on sound (sound-design section 4.5): pinning frames letter by letter doubles the sense of weight,
  and a silent version also works but loses half the punch
- There is no true collision between characters (in the demo each character has an independent trajectory): just space them out by letter spacing;
  for "knocking each other crooked" the trajectories would need pre-baking, with high cost and thin payoff
- Pick words that avoid letters with descenders (g/j/p/q/y) or calibrate the ground per glyph: the demo sits on the baseline,
  and descenders would "stick into" the ground
- A title entrance already carries high attention: do not fight for the stage with other high-energy entrances on the same frame

## Reference implementation
demos/typography/type-entrance-moves/
(LetterDropPhysics.tsx)
