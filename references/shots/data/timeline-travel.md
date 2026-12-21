---
name: timeline-travel
summary: timeline pan: the camera accelerates sideways along a horizontal scale axis past version ticks, a card springs upright and pauses briefly at each tick passed, and the last tick brakes hard with a push-in
Use for: changelog / milestone / history sections (another way of shooting "we keep shipping"); division of labor with scroll-brake-moves: that card is a vertical list hard brake, this card is a horizontal time journey
duration: 4-5s
energy: medium-high (an accelerate-then-brake rhythm shot)
tags: camera
---

## Intent
Shoot a product's version history as a journey along a timeline (the Kingdom opening-title precedent): the camera makes a three-stage variable-speed sideways move of slow start -> sprint -> hard brake, the v1.0/v2.0/v3.0 ticks sweep past in turn, and as each one passes its card springs upright off the tick line: history flashes by outside the window, and the camera brakes hard on "today" and pushes in. The speed itself says "development is fast", and the hard stop says "now is what matters most".

## Action phases
| Phase | Frame range (reference) | Content |
|------|------|------|
| 1 Rest | f0-12 | Empty axis + the first tick held in place |
| 2 Accelerating pass | ~f12-100 | World layer translateX with segmented easing: slow start -> sprint -> hard brake over the last 12% |
| 3 Card pops | during the pass | Each card starts springing 6f before the camera sweeps its tick (spring damping ~11 with clear overshoot), standing up with scaleY from the bottom edge as the axis |
| 4 Hard stop and push-in | 10f from the stop frame | scale 1 -> 1.28 pushing in on the last tick (out cubic), followed by stillness >=30f |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Speed curve | input breakpoints [0,0.15,0.88,1] -> output [0,0.055,0.9,1] | If the middle is not fast enough there is no "journey feel"; constant speed throughout is a cheap PPT |
| Spring-up timing | starts springing 6f before the camera reaches the tick, looked up backwards from camXAt | Springing only on arrival means the viewer has already missed it; much too early reads as a teaser |
| Tick density | 3-5 major ticks + a number of minor tick dots | The minor tick dots are the reference objects for the sense of speed; delete them and the speed is not felt |
| Hard-stop push-in | 1 -> 1.28 / 10f | Without the push-in the hard stop is merely "stopped"; the push-in is "arrived" |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- When the mid-section sprint is so fast the cards blur, CameraMotionBlur can be stacked (wrapping only the fast segment, round #8 precedent)
- Budget the stillness after the hard stop up front: the demo's first version had only 25f of stillness, which fell short, and only moving the stop frame earlier was enough: when laying out the timeline, first reserve >=30f for the final segment and then work the travel backwards
- Each popping card is an information slot: in real use put a real screenshot of a version highlight / one line, and the passing speed must guarantee that at least the last two can be read (same source as Q6)
- Sound: a light tick on each spring-up, one impact on the hard stop (same source as S2)

## Reference implementation
demos/data/timeline-travel/
(TimelineTravel.tsx)
