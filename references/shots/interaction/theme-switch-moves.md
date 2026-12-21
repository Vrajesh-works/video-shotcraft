---
name: theme-switch-moves
summary: Two forms of theme switching. theme-sweep diagonal sweep (the skin changes in place wherever the boundary passes) and the palette-ripple combo (the Cmd+K panel shrinks to a dot and a ripple spreads out from the dot to change the skin).
use_when: Narrative passages for dark-mode/theme features; the same UI "changing color before your eyes" rather than cutting to a new scene
duration: A 140f (4.7s) / B 156f (5.2s)
energy: A medium / B medium-high (the combo has a complete causal chain)
---

## Intent
Two ways to shoot a light/dark mode switch. A (the usual in Notion/Figma/Linear): a 15-degree diagonal
boundary band with a bright line sweeps across the whole frame (in the demo from the right side where the switch is, toward the left), and where the boundary passes light turns dark **in place**, the same layout
with both themes coexisting for an instant. Viewers see "the same UI changing skin", not a transition.
B (combo variant): type "dark" in the Cmd+K panel and press Enter, the panel shrinks to a bright dot,
and a dark ripple spreads **from that dot** across the whole UI, so the causal chain of "a command triggers the skin change" is complete and readable.
The combo's lifeline: the ripple's center must be the panel's shrink point, and its start frame must be the frame where the shrink completes.

## Choosing a form
| Form | Approach | Use for |
|----|------|------|
| A theme-sweep-toggle | Close-up of the top bar day/night switch (zoom 2.0): the pointer presses, the knob springs over to the moon (the sun retracts its rays and grows a crescent) -> the dark world's clip-path polygon with a 15-degree slanted edge sweeps from the switch side (64f, bezier(.3,0,.35,1)) while the camera pulls out to the full view over 30f; boundary = terminator: a white-hot core line + a sunset-orange twilight band on the bright side that widens with speed + a cold-blue glow on the night side; after the sweep "the lights come on" (a today pill / now line / window rim light light up in turn) to make it solid | Showing the theme feature directly |
| B palette-theme-ripple | The panel drops in on a spring -> typed letter by letter at a human-hand rhythm -> on Enter the panel collapses CRT-power-off style (first squashed vertically into a bright line, then squeezed horizontally into a bright dot) + the dot and its horizontal afterglow hold for 5f -> a circular clip with radius 6->1260px spreads out with a strong ease-out, a 3px white-hot ring + coral outer glow / white inner glow + an echo ring 4f later, the dark version settles 1.035->1 to make it solid, and the camera exhales and pulls back along with it | A highlight passage linking the command palette and the theme |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Making the dark version | Hand-map the palette key by key (set the dark values for bg/card/border each) | A dark version produced by filter inversion is wrong (images/avatars all inverted) |
| A diagonal overscan | The diagonal is extended 400px beyond world coordinates when computing the polygon, and the end point passes beyond the lower-left corner | Without overscan a light triangle is left in the corner |
| A causality | The sweep starts right at the switch, and ~6f after the press the boundary has swept past the switch; the camera pulls out from the switch close-up | If the boundary appears from far away or 10f or more late, "this switch caused it" cannot be read |
| A poster frame | The camera reaching the full view (40f) is earlier than the terminator crossing the midline (~44-50f) | Pulling out too late means day and night are never on screen together in the full view, and the technique is left with only the close-up |
| A making it solid | After the sweep, lights that only exist at night come on in turn (today pill / now line / window rim light) | More meaningful than scale 0.99; do not add a full-screen white flash on top |
| B causal pinning | The dot holds 5f at the shrink point (+ horizontal afterglow), the ripple center = that point's coordinates, start frame = the dot's end frame | A misaligned center or frame breaks the "command -> skin change" causality (the combo's lifeline) |
| B ripple radius | Final value ~ distance from center to the farthest corner x 1.1 (demo 1260px) | If the final value is too large (e.g. 2000+) the front part of the curve flashes by and the circle cannot be read |
| B light layer | Conditionally unmounted once the sweep completes | Prerequisite for a true standstill |

## Known pitfalls
- The demo was tuned on a vmotion UI designed for the shot (A release-week production schedule / B sample film gallery). The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- The two versions' layouts must match pixel for pixel: any layout discrepancy reads as "switched to another page",
  and the technique fails
- In production on real pages: take real screenshots of the light and dark versions separately (Q1), and do not fake a dark version with a filter
- At most 1 theme switch per piece: it is a feature narrative, not a transition, and repeated switching reads as a demo accident
- Sound: for A one long whoosh on the sweep; for B one confirm sound on Enter + a whoosh as the ripple spreads
  (S4 foley preferred)

## Reference implementation
demos/interaction/theme-switch-moves/
(PaletteThemeRipple.tsx / ThemeSweepToggle.tsx)
