---
name: trailer-grammar-moves
summary: Trailer grammar, form one. trailer-bumper, a front-loaded rapid-cut hook: three shots at 9f rapid cut + one beat of black-stage silence, then the opening title.
use_when: The opening hook of a trailer (cold open): stuff in the three most eye-catching shots before the main feature, then one beat of silence for the formal opening
duration: A ~4.7s (140f)
energy: A high
tags: opening, transition
---

## Intent
The rhythm cards in the library each govern one segment: beat-cut governs the arrangement of cut points, rhythm-interrupt governs interruption.
This card governs the **structural moments of a trailer**: not how a single
shot moves, but how the joints of the whole piece connect. A is the opening hook: 0.9 seconds before the main feature stuffed with
the three most eye-catching shots in rapid cuts + one beat of black-stage silence before the opening, the "preview" of a trailer.

## Choosing a form
| Form | Approach | Use for |
|----|------|------|
| A trailer-bumper | Three shots of equal 9f length with hard cuts (0/9/18), a slight push scale 1->1.04 inside each shot to keep it alive; 27-33f pure black silence, and from 33f the title fades in over 16f + a 44px out-cubic slight rise (the demo title is the vmotion wordmark + the brand tagline) | The hook before the main feature opens; cold open |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A rapid cuts | three shots of equal 9f length, zero transitions; shot 3 focuses on the center column Top pages card enlarged 2.2x as a face-filling close-up (CSS zoom, text not blurred) | The beat feel comes from equal lengths; the three shots' compositions must be clearly different |
| A slight push | scale 1->1.04 linear inside each shot | Three still frames in a row read as a slideshow: the lifeline |
| A black stage | 27-33f pure black #000 empty div, 6f | Putting anything in the black stage ruins the "beat of silence" |
| Ending | A rests for 77f (>=40f) | After the letterspacing finishes tightening (63f) the whole frame freezes, truly still |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- A's black stage must be pure black with nothing in it (the same family as the drop-blackout precedent): the black stage is a breather,
  not another text card
- A's three-cut string gets one hit per cut, and the black stage is completely silent (sound-design section 4.5)

## Reference implementation
demos/rhythm/trailer-grammar-moves/
(TrailerBumper.tsx)
