---
name: card-flip-reveal
summary: Feature card 3D flip reveal. A card flips 180 degrees around the Y axis; as the front UI turns to the thinnest point at the side edge, a light that moves with the angle grazes across it, and the back reveals a large conclusion number. The cards sweep across the whole row one by one, staggered
use_when: "Feature -> result" paired storytelling: a row of feature cards flips out its metric / conclusion one card at a time; an element-level transition card
duration: 150f total (~5s, including hold); per card 4f anticipation + 16f flip + ~10f spring settle, three cards staggered by 12f
energy: medium-high
tags: data
---

## Intent
Among the "flip" cards in the library, wipe-transitions already has the venetian
blind (blades flip one by one, about changing pages). This card is a **semantic
flip**: the front and back of one card are a cause-and-effect pair. The front is
the feature UI and the back is the numeric conclusion it brings. The flip action
itself is the answer to "so what?", the standard grammar of Apple bento sections.
Sweeping across a row with a 10f stagger per card, three cards and three numbers
read as a "run of results".

## Motion core
- perspective 1600px + transformStyle preserve-3d; each face has its own
  backfaceVisibility hidden, and the back is pre-rotated rotateY(180deg)
- The flip has three phases: 4f anticipation (lean back -10 degrees in the opposite
  direction, ease-out) -> 16f bezier(0.55,0,0.3,1) accelerating flip to 194 degrees
  (14 degree overshoot) -> physical spring (damping 15) settling back to 180 degrees;
  during the flip translateZ lifts 60px (sin envelope)
- **Lighting**: faces are shaded by their angle off the front (`(1-|cos θ|)`
  darkens, dark face 0.55 / light face 0.4); over the side-edge range 56 deg -> 124 deg
  a narrow lit band sweeps from the card's left to right with the angle, its
  intensity a triangular envelope peaking at 90 degrees (the thinnest moment). The
  highlight tied to the angle is what reads as "light sweeping over a turning face".
  It is physical lighting, not an extra glint effect
- **Front and back inverted**: in the demo the front is a dark feature card
  (graphite dark field) and the back is a porcelain-white conclusion card. Flipping
  = going from dark to light, and once all three have flipped the picture changes
  from a row of dark cards to a row of white number posters. The 158px number on the
  back closes in from 1.08 -> 1 as it settles, the conclusion label rises 4f later,
  and the "before / after" comparison bar above it shortens after the settle
- Space: the cards stand on a dark mirror floor, each card has a vertical mirror
  reflection that flips in sync (mask fades out at 26%, opacity 0.22), and the
  contact shadow width grows and shrinks with the projected width |cos θ|
- Stagger delay 12f per card; after all have flipped, truly still for >=40f (demo
  holds 78f after 72f), and the camera pushes in very slowly from 1 -> 1.03 throughout

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Flip duration | 4f anticipation + 16f flip + ~10f spring | <14f and the side-edge moment cannot be seen; >28f reads as slow turning; cutting the anticipation reads as being popped open rather than "flipped" |
| Overshoot | 194 deg -> 180 deg (14 deg), spring damping 15 | Settling with no overshoot reads as a stiff stopwatch stop; damping <12 bounces twice and reads as jelly |
| Lighting | Face darkening <=0.55 + narrow side-edge band peaking @90 deg | A peak off 90 deg reads as a texture error; a sweep with no face darkening reads as a white stripe pasted on |
| Stagger | 12f per card, <=4 cards | Flipping at the same time reads as the whole wall flipping, and the one-by-one rhythm of the "run of results" is lost |
| Back content | Large number (150-170px class) + one label line + at most one comparison bar | A full UI crammed on the back cannot be read, since after the flip there is only one beat of attention; at numbers over 160px, wide text like "-41%" pushes past the card edge |
| Ending | Last card settles into true stillness >=40f | R1 |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- The two faces must be semantically paired (interface -> its result). If unrelated
  content flips out, the flip is just a flashy image swap
- When the front uses a real screenshot, watch the backface rendering cost, and
  split into Sequences for more than three cards
- Sound candidate slot: a light "pop" on the settle frame of each card's flip
  (sound-design section 4.5), and three pops in a row double the rhythmic feel

## Reference implementation
demos/transition/card-flip-reveal/
(CardFlipReveal.tsx)
