---
name: rhythm-interrupt-moves
summary: Interrupting the rhythm. jump-cut-punch-in, a three-level jump-cut push-in: the same composition hard-jumps larger three times with no tweening, closing in on the target level by level.
use_when: Using "interrupting continuity" itself as a rhythm device: a staccato push-in (A); complementary to beat-cut-moves (arrangement of cut points)
duration: A 135f ~4.5s
energy: A medium
---

## Intent
The rhythm cards in the library all govern "how to cut and how dense to cut"; this card governs **how to break**: viewers expect
continuity, and you interrupt it instead, so the way of interrupting is the expression. A is a spatial break: the same composition jumps larger
three times with no tweening (1x->1.6x->2.6x), the staccato of a Godard jump cut, which has more of a command feel of "look here, closer,
that's it" than a continuous push-in. Suited to forcing focus on a metric.

## Choosing a form
| Form | Approach | Use for |
|----|------|------|
| A jump-cut-punch-in | transform-origin pinned to the target center, a three-step scale ladder jump (zero tweening), with a 2f deepening pulse on each jump serving as the tick | Closing in on a core metric level by level; documentary-style staring |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A jump gears | 1.0->1.6->2.6, each hold >=35f | A gear difference <1.5x reads as the picture shaking for a moment |
| A tick | from the jump frame a 2f brightness 0.92 full-frame pulse | A jump cut without a tick reads as dropped frames |
| Ending | the last gear is truly still for >=45f | For interruption types the hold afterward is given heavier |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Like speed-ramp-freeze it manipulates the "timeline"; one shot can have only one time
  manipulator
- The three gears' compositions must share the same origin (target center pinned): recomposing at each gear makes
  three shots, not a jump cut
- Strongly dependent on sound: one tick per jump (sound-design section 4.5)

## Reference implementation
demos/rhythm/rhythm-interrupt-moves/
(JumpCutPunchIn.tsx)
