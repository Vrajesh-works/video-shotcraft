---
name: brand-frame-snap
summary: brand-color frame grammar: a thick solid-color frame grows to wrap the full screen before the content, and the screen-recording window drops into the frame; on a mode switch the whole frame hard-flips color on the same frame as the in-window layout changes, and a single borderColor does three jobs: chapter navigation / status indication / brand exposure
Use for: the packaging layer of a whole dual-mode / dual-chapter product film (blue = mode A, green = mode B color coding); branded wrapping of real screen-recording footage
duration: a single color flip ~4.7s (140f); the frame itself can stay on for the whole video
energy: medium (high at the instant of the flip, a quiet packaging layer the rest of the time)
tags: transition
---

## Intent
Real screen recording laid straight across the full screen has no brand presence, and adding a logo watermark is cheap. This card "mounts" the recording with a thick brand-color frame: the frame **appears before the content** (erect the frame first and then place the picture, a sense of ceremony), and afterward the frame color becomes the semantic coding of the whole video: in the demo cobalt blue = Design, orange-red = Dev Mode (the original was blue/green; the key is hue opposition + a brightness difference). On a chapter switch the whole frame hard-flips color within one frame, with no gradient: the hard color cut is the visual equivalent of a "gear shift" sound effect; the in-window layout goes A -> B on the same frame and the corner tag and badge change text in sync: three things resonating on the same frame to slam the "mode switch" home. Division of labor with theme-switch-moves: that one changes the skin of the UI itself (with a sweeping boundary), while this card changes the "frame", the packaging layer (same-frame, no boundary), and its semantics are mode/chapter switching, not theme switching.

## Motion core
- The frame uses 4 solid color bands (not the border property), growing in thickness 0 -> 60px with snappy over 19f (a visible frame already at frame 2); the opening has 22px rounded corners (the four corners filled with color blocks), and the bands carry a thin glaze, bright on top and dark at the bottom; color flip = swapping the background on the same frame, frame-deterministic
- The product window (1560×864, native pixel layout) drops into the frame with spring(damping 15, stiffness 115) from 660px below + a forward tilt of 18 degrees -> 0 + scale 0.88 -> 1 (from frame 10, in the middle of the frame growing), with vertical motion blur on the fall by speed and the shadow tightening 70 -> 22 with height
- Motivation: the cursor slides along an arc over 56-80f to the Design | Dev switch in the title bar, presses at 80 and releases at 84 = the color-flip frame
- Four things on the color-flip frame at once: frame color change + in-window layout A -> B hard cut (right column light inspector -> dark CSS panel, left column layers -> tokens, blue selection box -> orange annotation) + the frame band's corner tag changes text (DESIGN -> DEV MODE, with the vmotion wordmark always on at the top right and the single-color white version of the mark on the band) + the switch state
- At the flip instant, 3 frames of radial white flash (stepped decay from 0.6, the frame band brightest) + a damped bounce of the frame thickness (exp(-0.24t)·cos(0.95t)·12px) + a ~1% hitch in the content, giving the "gear shift" a sense of impact; aftermath: annotation lines drawn staggered over 3f, value capsules popping with overshoot

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Frame thickness | 60px (1080p), corner tag 30px bold all caps | Too thin reads as an outline and the corner tag cannot fit a readable font size; over 64px it starts eating the content area |
| Frame growth | 19f snappy, 10f before the window | The frame must stand first: content arriving first with the frame wrapped afterward reads as a patch-up |
| Window landing | spring(damping 15, stiffness 115), y 660 -> 0 + rotateX 18 degrees -> 0 + scale 0.88 -> 1 | Landing "inside the frame" is the semantic key; the landing point must be entirely on the inner side of the frame bands |
| Flip moment | demo 84f (the cursor release frame); pause a beat (>=30f after the window settles) and then flip | Flipping before it has settled means the viewer has not yet established the coding of "blue = current mode" |
| White flash pulse | 3f, 0.6 -> 0.2 stepped, radial (brightest at the frame band) | Helps the eye register "this frame changed"; over 4f reads as a background strobe and steals the flip's moment |
| Thickness bounce | exp-decaying cos, initial amplitude 12px | A pure hard cut is slightly dry; the bounce is the mechanical feedback of "the gear clicking in" |

## Known pitfalls
- The demo was tuned with a hand-built design tool window (the frame band's corner tag is the vmotion mark + wordmark, and the canvas holds a vmotion promo card): the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- The color flip must be truly on the same frame: if the frame, the in-window layout and the corner tag text are offset by even 2f, the "gear shift" falls apart into three small animations
- The color coding must be honored across the whole video: no green main UI elements may appear in a blue-frame section; once the coding is diluted, the flip is merely a color change
- The frame is a packaging layer, not the star: at most 2 color flips per video, and more reads as a neon sign (the P4 principle of restraint)
- The brand colors of the two modes need enough contrast (demo cobalt blue #2F55FF / orange-red #FF5B1F, hue opposition + brightness difference); flipping between neighboring colors of equal brightness is the same as not flipping
- Keep the in-window UI a neutral ink color, with the accent color following only the mode (blue segment's selection state is blue, orange segment's annotations are orange), otherwise the coding is diluted by the UI's own colors
- Sound: pin one crisp mechanical click / gear-shift sound on the flip frame, with the white flash on the same frame as the sound; the frame growth segment can be silent

## Reference implementation
demos/effects/brand-frame-snap/
(BrandFrameSnap.tsx)
Original source: figma-devmode 0:28-0:32 + 0:43-0:47
