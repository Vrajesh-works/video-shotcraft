---
name: scroll-brake-moves
summary: two long-scroll hard-brake forms: changelog-scroll-brake (basic: a high-speed long scroll with exponential deceleration stopping precisely, and the target lifts) and brake-reticle-lock (combo: reticles bite in on the same frame as the hard brake)
Use for: changelog / release history / long-list sections: "we keep shipping, and today's is the biggest"; use B to give the stopping point a stronger hit
duration: A 4-5s / B 5s
energy: high opening, medium close (a speed-contrast type)
tags: rhythm
---

## Intent
The Linear changelog video grammar: a whole year of update logs sweeps past as a long scroll at high speed (blurred into a color band), brakes hard with exponential deceleration and stops exactly on this release's entry, and that entry lifts off the surface highlighted while the rest recede into darkness: the density says "we keep shipping" and the hard stop says "today's is the biggest". B is a combo variant: on the hard-brake frame, four L-shaped corner marks fly in from off-screen **on the same frame** and bite shut to lock the entry at the stopping point: the "clunk" of the hard brake and the "click" of the bite overlap and resonate in the same frame (the combo's lifeline: the corner marks' takeoff frame = the first stopped frame of the list; staggering them degrades into two tricks side by side).

## Choosing between the two forms
| Form | Method | Use for |
|----|------|------|
| A changelog-scroll-brake | translateY sweeps ~2400px (cubic-bezier(.45,0,.06,1): full speed in ~5f and then a long tail of exponential deceleration, 50f in all), with vertical directional blur driven by the frame-to-frame displacement difference (x0.32, capped at 30px, clearing to zero automatically once stopped); the stopping row lifts with scale 1.03 + shadow + a 2px accent-color outline, and the other rows fade to opacity 0.38 | The basic form for changelog sections |
| B brake-reticle-lock | scroll in three segments: sin-in acceleration -> cubic-out hard deceleration overshooting by +30px -> bounce back to settle; vertical directional blur = v x 0.15 capped at 32px; corner marks fly in from off-screen at ±620/±320 with Easing.back(2.4) and bite shut, the highlight completes within 6f, and the label pops with back(2.6) | Highlight sections where the stopping point needs a stronger hit |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Deceleration curve | A fast start + long-tail deceleration (bezier .45,0,.06,1); B adds "overshoot 30px and bounce back" | Constant-speed scrolling reads as a ticker; B's overshoot bounce is the source of the "clunk" |
| Blur drive | frame-to-frame displacement difference `|p(f)-p(f-1)|` x a coefficient | Hand-placed blur keyframes inevitably do not match the speed; the difference method is frame-deterministic (the pattern has been extracted as assets/lib/helpers/motion.ts velocityAt) |
| Row height rhythm | three alternating tiers 72/94/116 | Equal-height rows sweeping at high speed give a color band with no rhythm |
| Stopping position | target row stops at the vertical center of the frame | Stopping off-center reads as an accident |
| B resonance frame | corner marks' mount / takeoff frame = the list's first stopped frame (strictly the same frame) | The combo's lifeline; off by more than 2f and it falls apart |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- Division of labor with timeline-travel: this card brakes a vertical list to stop on the "latest", while that card travels a horizontal timeline to see "history": when using both in one video, put them in different places and each at most once
- In the high-speed segment the entry content does not use real readable text: it blurs into a color band anyway, so placeholder gray blocks will do; the entry at the stopping point must have publication-grade real content (Q10)
- Fading the other rows to 0.38 after the stop is a composition move: do not fade to 0 (the context disappears)
- Sound: a low-frequency riser builds up in the high-speed segment, one impact on the hard brake; on B's bite frame add one more "click" (same frame as the impact but a different voice)

## Reference implementation
demos/data/scroll-brake-moves/
(BrakeReticleLock.tsx / ChangelogScrollBrake.tsx)
