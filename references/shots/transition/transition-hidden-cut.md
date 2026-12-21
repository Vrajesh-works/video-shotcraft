---
name: transition-hidden-cut
summary: Three hidden-cut transition styles: foreground occlusion invisible cut, head-on collision opening, warm light leak. The hard cut is hidden in 1-3 frames of occlusion / impact / light peak, and the viewer never sees the scissors
use_when: When a seam between two shots needs a "traceless scene change" or a "ritual opening screen" (technique card, chosen at the same level as the three shot-transitions styles)
duration: n/a (technique card; the frames each style takes are in the parameter table, carved from the adjacent shots' budgets)
energy: n/a (technique card, takes no energy slot)
---

## Intent
In the same family as shot-transitions style A flash-cut: flash-cut covers the hard cut
with a layer of white flash, and these three styles swap in three kinds of "decoy": a
foreground card sweeping past (A), the impact frame of a head-on collision (B), and a
light leak climbing to its peak (C). The shared principle is magician's misdirection: the
hard cut is done in the 1-3 frames when the viewer's eyes are drawn away by a big motion
or strong light, and by the time they look back the scene has already changed, with "the
scissors never seen" throughout. Flash-cut is the plainest option; choose A for a sense of
direction, B for a sense of ritual, C for warmth.

## Three-style selection
| Style | Approach | Seam it suits |
|----|------|----------|
| A invisible-cut foreground occlusion | An out-of-focus foreground object skimming close to the camera (oversized, soft edges = defocus + motion blur) sweeps across, and background A -> B hard cuts inside the occlusion frame that fills the whole screen; after the foreground sweeps out the viewer thinks it is still the same shot | Page -> page where the scene change should leave no trace at all; the workhorse for faking "one take" |
| B versus-slam head-on collision opening | Two half-screens (two comparison posters) with slanted cut edges accelerate in from off screen and collide; the impact frame has white flash + screen shake + a VS stamp, and the cut point is the impact itself | An opening screen or chapter header with comparison / matchup semantics (old vs new plan, two products, before/after) |
| C light-leak-burn warm light leak | Warm light leaks in three color temperatures sweep diagonally, a hard cut to the new picture when the light peak frame swallows over 70% of the old picture, and the new picture is already in place by the time the light recedes | A chapter transition that wants a warm tone / film feel; softer than white flash, with direction and warmth |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A occluder | Dark brown defocused foreground drawn purely with gradients: solid core 2600px + 340px soft edges on each side (3280 total), a terracotta rim light on the leading edge; right -> left 14f (32-46f), bezier(0.3,0,0.7,1); cut point = the frame where the solid core fully covers 0..1920 (f39 in the demo, with the soft edges covering one frame on each side) | The soft-edge gradient is itself defocus + motion blur, so CameraMotionBlur is not needed (12x sampling is too expensive); the light/dark overlay on the occluder must be limited to the solid area with a mask, otherwise a hard edge is drawn on the transparent soft edge |
| A close-object shading | A 640px soft cast shadow ahead of the occluder (0 -> 0.38 -> 0.5) sweeps across the page with it | Sells the sense of distance of "skimming close to the camera" |
| A one take | Throughout, the content moves slowly sideways +40 -> -40px (smooth) across the cut point; before the cut A is dragged left 28px (ease-in), after the cut B settles back from 28px on the right over 14f (ease-out); B page's layout is shifted right 40px as a whole to cancel the end point of the sideways move | Sells the illusion that "the same shot got caught by a gust of wind", and it is half the credit for the traceless feel; the sideways move eats safe margin, so reserve for the end point |
| A cause and effect | 24f pressing Render (0.96 scale + dimming + Rendering... spinner) -> sweep -> B "That's a wrap." render-complete ticket stub + stamp spring-settling, checkmark drawing | Give an action before the occlusion and a result after the cut, and the viewer reads "done in a blink" |
| B slanted seam geometry | clip-path polygon slanted edge about 78 deg (seam top x=1075 -> seam bottom x=845); the two half-screens collide into place from +/-1240px with ease-in(cubic) in 10f (18-28f), with horizontal motion blur by speed (capped at 36px) | The ease-in acceleration is what gives the "smash" feel; a vertical seam reads as a PPT split screen |
| B impact trio | On the impact frame (28f) fire together: paper white flash 0.85 -> 0 over 3f + whole-frame shake 16px*e^(-t/1.7) settled in about 5f + a VS round stamp pressed out with a spring (damping 12 / stiffness 260, scale 1.9 -> 1, one visible overshoot); plus a shock ring 16f + 12 radial speed lines 7f | The three must start on the same frame, and offsetting by one frame breaks them apart; the shake amplitude must pass the naked-eye threshold (perceptibility ruling) |
| B layout | The two sides are made into color-block posters: ink black "The old way" vs vermilion "With vmotion", each with one 340px big number (14 days / 1 prompt) + 44px description + 32px checklist; after the collision the numbers rebound 1.05 -> 1 (2f late), and the description staggers left first then right; from 54f a bottom conclusion bar (shot-tick logo + brand slogan) presses onto the slanted seam | The numbers themselves are the comparison conclusion; put a rhetorical question in the establishing segment, and an ink line foreshadows the slanted seam (leave the seam area empty with no text) |
| C light layers | 3 radial gradient ellipses stretched along the diagonal (1.35:1, rotated -34 deg) (#c2311a / #ff5a1f / #ffb347, major axes 3000/2300/1700px, screen, no blur filter) + a linear light band of shutter-gate spill light at the top-right edge, sweeping from top right -> bottom left over 71f | Offset the light blobs trailing along the sweep direction to avoid a perfectly concentric "flashlight feel"; the gradient is already soft, saving a 90px heavy blur |
| C light intensity envelope | ease-in (t^2) rise 28f (24-52, charging) -> the peak frame hides the cut -> ease-out convergence 43f (afterglow); at the peak overlay a 40% full-screen warm veil + a near-white hot core (opacity=intensity^3) + a light 2f lift at the cut point | A slow rise with a fast convergence reads as a faulty flash; the hot core only burns up near the peak |
| C washout | At the peak the page filter: brightness raised 85%, contrast lowered 50%, saturate lowered 25%; the old picture's title fades to ~25% with the light intensity | This is the source of the "burned through" feel: if light is only layered and does not wash out, it reads like a sticker pasted on; if the title does not burn out with it, the words suddenly changing is visible at the cut point |

## Known pitfalls
- The demo was tuned on programmatically drawn pictures (A warm sand vmotion render
  page / B paper comparison poster / C dark-field vmotion viewfinder, night -> dusk,
  with the brand phrase "Frame motion. / Craft the shot." cut in half by the light peak).
  The parameters are a tuning starting point, not a production-final setting. The first
  real use must be re-verified against real assets
- Style C is the first lighting-effect technique admitted to the library after the Q4
  lighting-effect ruling was lifted. Strictly observe the three Q4 constraints:
  single-point use (one place per video, not scattered), it only passes if it looks good on
  a self-check at normal-speed playback, and the lighting serves the cut point and is not
  decoration; mixing it with flash-cut in the same video counts as two light-effect hidden cuts
- The style A occluder must truly cover everything: in the demo only the 2600px solid core
  leaves a full-cover window of about 1 frame (mid-segment speed ~530px/frame). After
  changing the sweep duration or width, first calculate / check frame by frame whether the
  cut-point frame exposes the background edge, as one exposed seam gives the whole trick away
- The style B VS block's semantics only fit "comparison / matchup" content. Without a
  confrontation between two sides, do not use it as a generic transition; remove the VS and
  keep only the collision and it degrades into a slanted-seam wipe, with the semantic
  requirement dropping likewise
- Transitions do not stack (same rule as shot-transitions): one seam uses one style; these
  three styles are chosen at the same level as the three shot-transitions styles, so do not
  use both flash-cut and style C on seams of the same kind in one video
- Mark each seam already at the storyboard table stage (write it into the "key motion"
  column), and carve the frame budget from the adjacent shots (R3)

## Reference implementation
demos/transition/transition-hidden-cut/
(InvisibleCut.tsx / LightLeakBurn.tsx / VersusSlam.tsx)
