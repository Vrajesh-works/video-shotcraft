---
name: bottom-push-stack-wipe
summary: Bottom-edge push chapter change. The new scene, background color and all, pushes up from the bottom edge and physically shoves the old scene off screen. Several chapters are pushed in a row, each with its own saturated background, and the content is pinned to each chapter's colored coordinate system so it travels with the color
use_when: Chapter-change skeleton for multi-chapter product videos (one selling point and one background color per chapter); section changes that need a "page-turn rhythm" running through the whole video
duration: demo has three pushes in a row, 170f (~5.7s); a single push-in is 26f + ~1.2s hold within the chapter
energy: medium
---

## Intent
wipe-transitions sweeps one boundary across while neither page moves; page-turn
splits the old page like double doors and slides it away. This card is a third
kind of physicality: **the new chapter pushes the old one out**. Two screens make
rigid contact and move at the same speed in the same direction, like a vending
machine stacking. The crux is "the background color travels with the whole screen":
the background, the window card and the decoration strips are welded into one slab
that pushes in from the bottom edge, so the viewer reads "a different world" rather
than "a different card". A heavy ease-out (fast in, slow stop) gives the push a
"clunk" as it lands; the 40px seam shadow on the top edge is the evidence of
physical contact between the two screens. Three pushes in a row with fully saturated
backgrounds make the chapter change itself the metronome of the whole video. The
original slack video uses this one trick as its entire skeleton.

## Motion core
- Each chapter is a full-screen layer: `translateY` goes from +1080 to 0, and the
  old chapter is pushed to -1080 in sync. The two layers' displacement must be
  strictly synchronized with the same easing, since any speed difference reads as
  "sliding clipping through"
- Push-in easing = heavy ease-out `cubic-bezier(0.12, 0.9, 0.2, 1)` (fast in, slow
  stop), finished in 26f (~12f already at 95%); chapter i's y = (1 - its own push
  progress) x H - next chapter's push progress x H, one expression handles both
  entering and leaving; the whole stack gets a vertical directional blur according
  to speed
- The top edge of the new chapter carries a 56px gradient seam shadow (the new
  chapter's hue-tinted dark color 0.42 -> transparent, pressed onto the old chapter)
  plus a 2px lit edge on the new chapter's top, both reset to zero after landing.
  The physical "shoved out" contact feel depends entirely on this
- The demo is a "Swiss poster" style (product vmotion, one selling point per
  chapter): chapter 0 is a near-black opener, then three chapters in cobalt blue
  #2d4cff / vermilion #ff4d1f / acid lemon #cdf23a (dark text), hues spread about
  120 degrees apart. Each chapter has an eyebrow title on the left column + a 116px
  extra-bold two-line headline + 40px description, and on the right column one
  large-type UI card designed for the shot (chat with the agent / beat-sync timeline
  / delivery pipeline). The color field is lit from the top left and darkened toward
  the bottom right, the same light direction as the card shadows
- All in-chapter animation is staggered after the push-in: the headline only rises
  from below the line 12f after the push starts (already at 95%), and the small UI
  actions (typing -> message pops in / waveform hands off to the current shot /
  delivery steps tick off one by one) are placed in the hold
- Push interval ~44f (demo pushes start at 22/66/110f); layers that have left the
  frame are unmounted promptly; the tail segment does a 28f very slow 1.5% push-in

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Push-in duration | 26f, heavy ease-out | <20f reads as a flash cut; linear constant speed reads as a roller shutter and the "clunk" is gone |
| Hold between chapters | ~18f still + the tail of the push, ~44f total per chapter | The chapter is the content performance zone; <25f and the viewer is pushed away before reading |
| Seam shadow | 56px on top edge, chapter color dark tone 0.42 gradient + 2px lit edge | Without it the two screens look like ghosted overlays sliding; >80px reads as the new chapter having its own black border |
| Background color | One saturated color per chapter, adjacent chapters' hues spread apart | Adjacent chapters in the same color family make a "chapter change" read as a "tweak"; grayscale chapters can only serve as chapter 0 |
| Content pinning | Window card / decoration strips use in-chapter absolute coordinates | Content positioned relative to the viewport will "float" over the push animation and break the illusion |
| Number of pushes | 2-4 chapters | 1 push makes no rhythm; >4 and viewers start counting background colors, fatigue |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- Division of labor with wipe-transitions: that card has neither page moving and one
  geometric boundary sweeps to hand off (neutral, usable anywhere); this card has
  both pages moving and a rigid shove (physical, brings its own chapter rhythm).
  Use that card for a single seam, this card for the skeleton of the whole video
- Same-tier choice against the three styles in shot-transitions: this card is
  mid-energy with a fixed upward direction. For seams that need a big energy drop
  (such as going into the outro), yield to the white flash
- Uniform direction is the source of the skeleton feel: every chapter in the whole
  video pushes from the bottom edge. If it switches to a left push / top push
  midway, the metronome falls apart. If you want to vary direction, do not use it
  as the skeleton
- While a push is in progress both chapters are on screen at once as full-screen
  layers. Keep in-chapter animation (card entrances etc.) out of the 26f push
  window (wait at least until it has landed at 95%), otherwise both chapters move
  and the eye has no anchor
- In production use the saturated tier of the brand palette for backgrounds. If the
  background is not saturated enough, the subordination of the window card "pinned
  to the colored background" cannot be read and degrades into "cards each changing
  their own background"

## Reference implementation
demos/transition/bottom-push-stack-wipe/
(BottomPushStackWipe.tsx)
Original source: slack-promo 22-27s
