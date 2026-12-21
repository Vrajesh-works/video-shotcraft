---
name: gauge-readout-moves
summary: two gauge-readout forms: needle-sweep-selftest (ignition self-test: the needle whips through the full arc and then falls back to the true value) and tape-scroll-fixed-pointer (the pointer stays still while the scale tape scrolls past, with a sprint and braking)
Use for: dashboard opening rituals / performance metric reveals; A has a multi-gauge power-on feel, B is a single metric with a big jump
duration: A 140f (4.7s) / B 150f (5s)
energy: medium-high (a mechanical ritual type)
---

## Intent
Turn "reporting a value" into a physical action of an instrument: A is a car's ignition self-test: three side-by-side gauges in a card, the needles first whip through the full arc (270 degrees) with a "swoosh", the ticks they sweep past light up in turn, and then spring back to settle on the real value; multiple gauges stagger into a wave, and on the settling frame the values under the dials pop out: first the range lights up, then the value is reported, a sense of an opening oath; B is the grammar of an aircraft airspeed tape: a readout window + a pointer pinned at the vertical center line of the frame, and a scale tape running the full height of the picture scrolls past behind the window as a whole, first creeping against the old upper limit, then sprinting once upgraded (peak ~100px/f), with a spring brake at the end swinging back with overshoot: "the world moves, the needle does not", turning the size of the value into a visible displacement distance.

## Choosing between the two forms
| Form | Method | Use for |
|----|------|------|
| A needle-sweep-selftest | Dial face and outer ring light up -> needle outbound 12f ease-out whips through the full arc (swept ticks light up in turn, falling back within 24f) -> spring return with ~8 degrees of overshoot swinging back to the true value; three gauges staggered by 4f; on the settling frame the values under the dials pop with overshoot and the metric names fade in, and after all have settled a self-test capsule Running self-test… -> Ready to render | Dashboard opening / system-ready ritual |
| B tape-scroll-fixed-pointer | The full-height scale tape translates: slow creep against the old upper limit line -> the limit line breaks -> wind-up pull-back 5 -> sprint 22f (peak ~100px/f, vertical motion blur) -> spring brake overshoot swinging back to a stop, the new upper limit badge stops into the pointer; the readout in the window refreshes in sync | A single metric with a big jump (performance doubled / quota raised) |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A whip amplitude | full scale 270 degrees, return as soon as it reaches the top | Whipping only to the true value = no self-test ritual feel; the full arc and then falling back is the "first light the range"; the ticks swept on the outbound trip (including the red zone) light up in turn |
| A overshoot | ~8 degrees of swing-back on the fall (spring damping solved backwards from the travel) | No overshoot reads as a digital watch; overshoot is the mass of a mechanical needle |
| A stagger | 4f per gauge (left -> center -> right) | Whipping together reads as copy-paste; staggering forms a wave |
| B sprint speed | 5px per unit, peak ~100px/f (the big-jump segment) | Too slow reads as a constant-speed climb and "the world moves" does not hold; the longer the tape, the more it needs vertical motion blur |
| B brake | spring overshoot (overshoot and bounce back to the stopping position) | The swing-back in the original vocabulary is the source of the "clunk", and a straight stop would be a waste |
| Truly still | after stopping, lock everything for >=30f (A's last gauge settles ~66f, B locks constants for 110f) | Pointer types most abhor end drift |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- The ring-close-overfill (ring closing overfill) from the same batch was reworked and viewed again with no note: ring progress types are to be redone, and should not rush in as a third form
- A's dials are hand-drawn SVG (arc ticks + needle); when pasting onto a real dashboard in real use, first look for an existing gauge component on the page to close-up, and only build one if there is none
- Sound: A a "swoosh" on the needle whip + a "tick" on settling (one each per gauge, staggered); B low-frequency rolling sound in the sprint, one dull "clunk" on the brake

## Reference implementation
demos/data/gauge-readout-moves/
(NeedleSweepSelftest.tsx / TapeScrollFixedPointer.tsx)
