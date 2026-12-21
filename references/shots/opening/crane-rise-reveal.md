---
name: crane-rise-reveal
summary: Crane-lift reveal. The opening sits tight on a close-up of one data row, the camera rises along the Y axis with deceleration and then pulls back, rows flood in, until the whole dashboard fills the full frame.
use_when: An establishing opener of "from detail to whole"; the reverse counterpart of drone-dive-landing (whole -> dive onto a single point)
duration: 5.5s (165f: close-up hold 24f + lift 102f + settle/aftermath/stillness 39f)
energy: Medium-high (continuous one-way motion, no impact beat)
tags: camera, data
---

## Intent
The library already has drone-dive-landing for establishing openers: slamming from a god's-eye view into a hero close-up,
"whole -> focus". This card is its mirror: "focus -> whole". It first sticks tight to one real row of data
so viewers see clearly "what this is", then lifts and backs away crane-style, row after row of content floods into frame,
and finally the whole product fills the frame: "the row you saw is just one cell of this wall".
Suited to openers that sell product scale / content richness; use only one direction when both cards share a piece.

## Motion core
- transform-origin fixed at top-left, linked formula `translate = screen center - target point x scale`;
  the target point moves along (left part of the tracked row)->(page center) and shares the same progress with scale 3.0->1.0:
  **one asymmetric easing bezier(0.2,0,0.25,1)**. One p = one camera making one maneuver (same as the C-form precedent)
- The deceleration curve (fast then slow) is the feel of a "crane": energetic at the start, easing to a stop at the top; it starts at zero speed and peaks at 19%
  (~2.3x the average speed), never jumping from the hold straight to top speed; during the hold the camera first "takes a breath" by pushing in 1.5% as anticipation
- Focus pulling: during the close-up hold only the tracked row is solid (cobalt fill + a breathing tracking dot at the row head), the other rows are pressed to 38%,
  and they return to full ~26f after liftoff: let viewers see "this one shot" clearly first, then see everything
- Per-row wash of light: the first time the camera's visible upper edge `visTop = fy - 540/s` crosses a row's top edge,
  an accent-color wash of light sweeps that row from head to tail (starts at 3f, lands 18f after 6f, with a 1px accent-color stroke),
  which is the source of the "flood in" readability; trigger frames are solved frame by frame and strictly in sync with the camera move
- Sense of volume: the page header KPI (frames rendered today) counts up from 0 to 48,210 during the lift (expo-out, finishing on the same frame as the camera move), the window shadow rises with the pull-back
  from close to floating height, and the stage dot grid drifts slowly at 0.35 parallax, so the window finally reads as a physical object on a stage
- Aftermath: after settling, the tracked row's status pill flips from "Rendering" to "Rendered" (spring damping 16 + checkmark draw + progress bar filling up),
  the one small event inside the hold segment
- On a white base "brightening" is invisible, **darkening/coloring is what is perceptible** (precedent: brightness brightening on a white card is as good as not done)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Start close-up | scale 3.0, aimed at the left part of the tracked row (shot number / transition 63px large text; the lower edge of the framing stops above the window's bottom edge, not exposing anything outside the window) | hold >=20f so that "this is a row of data" is readable before liftoff |
| Lift | 102f bezier(0.2,0,0.25,1), scale 3.0->1.0 | Faster than 80f and the row washes cannot keep up; slower than 130f and the middle drags |
| Focus pulling | non-tracked rows 38% -> 100%, 26f after liftoff | Without dimming, every row in the close-up has equal weight and viewers do not know which row to watch |
| Row wash | triggered on line crossing, accent color sweeps from row head + thin stroke, ~24f | If the wash cannot keep up with the camera (triggered at fixed intervals) it gives the game away immediately |
| Ending | no further push after full frame, keep the hold alive with a status flip, stillness >=30f | R1; the full-frame frame is the standard composition |

## Known pitfalls
- The demo was tuned on a hand-built product window with fictional data (the vmotion render queue). The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- The start close-up = one row of content magnified 3.2x and stared at; real assets must first go through
  the high-resolution rasterization technique of aesthetic rule Q2, and a low-magnification screenshot is blurry from the opener
- The fast lift segment can be wrapped in CameraMotionBlur (parameters in the motion-blur row of deck-deal-flyin),
  but wrap only the fast first half: wrapping the slow near-top segment smears the text soft (round #8 precedent);
  do not put semi-transparent wash overlays inside CameraMotionBlur (multi-sample stacking produces vertical-bar artifacts), put them in a separate layer on the same camera
- Do not use it together with drone-dive-landing in one piece (one rises and one dives, mirror images, and viewers read it as the same trick);
  tilt-reveal, the closest to crane in meaning, is not in the library, so do not mix up the names

## Reference implementation
demos/opening/crane-rise-reveal/
(CraneRiseReveal.tsx)
