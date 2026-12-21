---
name: glow-flyline-moves
summary: three dark-field glow orb and flyline forms: glow-orb-ambient (glow orb background noise), flyline-arc (flyline connection), orb-flyline-relay (a same-frame resonance combo)
Use for: atmosphere and data narrative in the video's one dark-field section: use A to lay the background noise, B to tell data flow direction, C when the background should answer the foreground; the feel of the Linear website
duration: A 170f (~5.7s) / B 140f (~4.7s) / C 165f (5.5s)
energy: A low (background-noise level) / B medium / C medium-high
tags: data
---

## Intent
This is the first card in the library that lives entirely in the **dark field**. The precedent of "brightening is invisible on a white base" read in reverse is: to play with light, go to the dark field first. A is the breathing of space: three large glow orbs drift organically over a dark base, swim behind a central frosted-glass card, their color tinting the card face through the glass, with the card edge glowing as the nearest orb approaches, so the background is no longer dead; B is the verb of data: a glowing arc "shoots" from card A to card B, a bright head leading and a fading light tail, the landing point's outline pulsing alight, and metric relationships have a direction for the first time; C is the weld of A+B: on the flyline's landing frame the neighboring orb surges brighter for a beat on the same frame, and the atmosphere layer and the event layer **resonate on the same frame**, answering each other rather than each performing alone (the combo's lifeline: if the resonance frame is pulled apart it degrades into two cards side by side).

## Choosing among the three forms
| Form | Method | Use for |
|----|------|------|
| A glow-orb-ambient | Three 760-1200px multi-stop radial gradient orbs (screen blending, no real-time blur), drifting on a double sine; a central 1100×600 frosted-glass card (backdrop blur + boosted saturation) lets the orbs show through; the card-edge glow is driven by taking the max of orb distance weighted [240,760]px -> [1,0] + a directional rim light toward the dominant orb | Laying the background of a dark-field section; the card's breathing feel |
| B flyline-arc | The dark-field dashboard is darkened as the base, a hand-written bezier from card center to card center sampled in 100 segments, growing with 22f out-cubic; a light head + comet tail mounted conditionally to lead, segment opacity fading by distance from the head and smoothed out 10f after arrival; the start anchor lights up and the landing node stays on; the landing card's outline pulses + a shock ring, and it can be relayed | Data flow direction / metric relationships; dashboard narrative |
| C orb-flyline-relay | A+B welded: three glass nodes each paired with an orb behind them, and the orb's surge and the node lighting share the landing frame constants, brightening by 1+1.6x surge and enlarging 12%, rising in 5f and dissipating in 15f; after the flyline arrives it dissipates into a fine dotted line | Dark-field highlight sections; closing a three-stop relay |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A orbs | teal / deep sea blue / coral, peaks 0.55/0.5/0.42; drift amplitude 280-300px, periods 96-150f crossed and unequal | Drift with the same period reads as the whole thing swaying, not "organic" |
| A glass card | backdrop blur 44px + saturate 1.5; no ancestor may carry filter / opacity<1 | When an ancestor becomes the backdrop root the orbs cannot be seen through the glass (put the entrance fade-in on the glass layer itself) |
| A card-edge glow | box-shadow 0 -> 90px in the dominant orb's color at 0.32 + a 1.5px directional gradient rim light | Without the glow the orbs and the card do not know each other |
| A convergence | 115-145f out-sine convergence then freeze (amplitude 60/π, start slope = 1, speed continuous), the last 25f truly still | A hard stop in one frame reads as a hang; only eased convergence gives true stillness |
| B line body | dark-field version (demo): white core 3.5px butt segments + two layers of indigo glow at 7px/18px; light-base version: white line 4.5px + a 9px dark backing | On a light base a white line without a backing simply vanishes (precedent); round caps on the segments pile into a string of beads on the fading tail |
| B light head | white dot r7 + r40 halo + a 9-point comet tail, mounted conditionally only during growth | Opacity going to 0 does not count as removing the cover, and it never becomes truly still |
| B pulse | outline spread out-cubic 6f / dissipation 12f to a residual 0.25; the dark-field version brightens (accent-color outline + outer glow + a very faint card-face brightening) + a 14f shock ring; fully still after f86 | Brightening is forbidden on a white base: the light-base version uses a darkening mask of 0.16 instead |
| C resonance | surge starts on the same frame as the landing (the same constants LIT_B / LIT_C); the node brightens to 1 in 8f + the outline pulse residual 0.35 + a 20f shock ring | Off by more than 2f and the resonance cannot read as "answering" |
| C timeline | actions finish before f98, orbs converge and freeze over 110-140f, the last 25f truly still | The atmosphere layer freezes last, and the event layer wraps up first |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- Switching between a dark-field section and a paper-and-ink light-base main visual is costly: at most 1 dark-field section per video, with entry and exit hidden by the shot-transitions cut-hiding family of cushions, never a raw cut between dark and light
- At the end of the orb drift it **must** ease-converge to stillness before freezing: clamping a constant-speed drift directly is a visible hard brake (the A-form out-sine convergence precedent)
- Real brand color version: the orbs use a pair of brand colors (such as blue-violet); the grayscale parameters only guarantee the brightness relationships, and the hue contrast must be re-tuned
- When there are 3 or more B relay lines, switch to C: back-to-back plain flylines read as a big-screen template, and only resonance gives an authored feel
- Sound: B/C one light tick at each landing, A silent (sound-design section 4.5)

## Reference implementation
demos/effects/glow-flyline-moves/
(FlylineArc.tsx / GlowOrbAmbient.tsx / OrbFlylineRelay.tsx)
