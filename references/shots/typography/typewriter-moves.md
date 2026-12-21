---
name: typewriter-moves
summary: Typewriter error-retype, a three-act drama of "correcting yourself" by deleting and retyping: type a mediocre word -> hesitate -> backspace to delete it -> type the selling-point word faster
use_when: Slogan / selling-point title cards, negation-style copy; text entrances with built-in temporality
duration: ~5.3s (160f)
energy: medium-low
tags: opening
---

## Intent
Typing is the only text entrance with built-in temporality: characters arriving one by one is itself the rhythm,
with no extra motion needed. Style A treats typing as a **monologue**: type the mediocre word character by character
(in the demo "just a slideshow" under the eyebrow Introducing vmotion) -> pause and hesitate
-> backspace to delete it -> type the selling-point word faster ("your cinematic crew"), a three-act drama of
hesitation, negation and declaration, with all the drama in the difference among three speeds.

## Styles
| Style | Approach | Use |
|----|------|----|
| A error-retype | Type at 2f/character -> pause 16f with the cursor blinking twice -> delete at 1.5f/character -> retype at 1.5f/character with no hesitation; the cursor stays solid while typing and deleting and blinks only during the pause | The "correcting yourself" drama on a slogan title card; negation-style copy |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Character rhythm | substring(0, floor((f-start)/step)), frame-deterministic with no interpolation | Any eased typing reads as a loading animation |
| Three speeds | Type 2f/character, delete 1.5f, retype 1.5f with zero hesitation | The difference among the three speeds must be perceptible: a correction at constant speed reads as a bug rather than drama, the crux |
| Cursor three states | Solid while typing / deleting = decisive; blinking twice at a 4f half-period during the pause = hesitant; after the finished text blinks twice it is conditionally removed | The cursor is the actor's face; blinking at constant speed throughout has no "hesitation" |
| Layout | Per-character fixed-width spans (60px monospace slots), anchored on the left edge | Variable-width fonts / measuring the whole string reflows and jitters frame by frame |
| Ending | Still >=50f | Even a cursor remnant at 0.05 opacity ruins true stillness |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- Heavily sound-dependent: keystroke sounds aligned character by character, with a lower pitch for the backspace (sound-design
  section 4.5); a silent typewriter is only a subtitle machine
- At most 1 time in the whole video: a correction is a one-off dramatic turn, and correcting yourself twice is stuttering
- Either a monospace font or per-character spans must be used, one of the two, otherwise when a character arrives
  the whole line reflows and the typing becomes a twitch

## Reference implementation
demos/typography/typewriter-moves/
(TypewriterErrorRetype.tsx)
