---
name: gradient-transition
summary: The background transitions smoothly among three types of CSS gradient (linear, radial, conic), interpolating angle, color stops, center and radius parameter by parameter, with a cross-fade between segments to switch type
use_when: Continuous variation of an ambient base / chapter background color; gives static typography sections a "living" background layer
duration: about 6.7s (200f@30fps; linear 0-2.3s / radial 1.9-4.4s / conic 3.9-6.7s)
energy: low (pure background motion, yielding to the foreground content)
---

## Intent
A gradient is not a static texture but a set of animatable parameters: any parameter
inside a gradient of the same type can be interpolated into a silky change, and across
types a short cross-fade bridges them. Used as a background layer, it gives sections
with "no subject motion" a continuous layer of low-speed energy.

## Motion core
- Three layers each hold one gradient type, only one layer dominates at any moment, the
  cross-fade window is very narrow (12-14f) and both layers are moving inside the window
- linear segment (0-68f): angle 18 deg -> 198 deg (swift in-out), three lightness color
  stops (64 -> 40 -> 7) interpolated across three channels in HSL space (`mixH` lerps
  h/s/l separately and does not go gray the way RGB does). The lightness is spread
  apart so that the light band's direction shows that "the angle is sweeping"
- radial segment (56-132f): center (24%,72%) -> (68%,38%) migrating diagonally + radius
  expanding 48% -> 80%, outer ring near-black, so the light spot looks like it wanders
  through the frame and focuses
- conic segment (118-200f): A -> B -> C -> A three-color ring (purple / magenta / ice
  blue, same color at head and tail) with `from` rotating 0 -> 250 deg, slow start and
  long tail with ease so it turns slower and slower and settles; the center sits behind
  and to the right of the subject at (64%,54%), and the outer ring and the text side are
  darkened further
- **Draw on a small canvas**: the three gradient layers are drawn on 480x270 and then
  `transform: scale(4)` to fill the frame. Upscaling at compositing time naturally
  softens it, the conic's blur(9px) is done on the small canvas (about 36px at full
  resolution), the per-frame cost is 1/16 of a full-screen real-time blur, and grain is
  overlaid on top to prevent banding
- Demo foreground: one large line (180px) per segment, with verbs describing that
  segment's parameter motion (Bend light. / Focus it. / vmotion wordmark + a
  brand tagline), the line change and the type change on the same beat; the mono note at
  the bottom reads out in real time the gradient parameter being interpolated

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Segment window overlap | An adjacent segment starts 12f before the previous one ends | The overlap ensures both layers are moving during the fade; with no overlap you see "a still moment at the takeover" |
| Cross-fade | 56-68f / 118-132f (smooth in-out) | Widening it shows two gradient structures fighting on screen at once; a narrow fade + parameters moving together is the key to "change the type without changing the breath" |
| HSL interpolation | h/s/l three channels lerped independently | When the hue difference is >180 deg it takes the long way round (e.g. 340 -> 160); when you need the short path add +360 to the start |
| Color stop lightness difference | linear light 64 / mid 40 / dark 7 | With a lightness difference <20 the angle sweep cannot be read, leaving only a flat base changing color |
| radial migration | Center moves diagonally + radius 48% -> 80% | Expanding only the radius with a fixed center reads as "breathing", not "wandering" |
| conic rotation | from 0 -> 250 deg (not a full turn, ease-out long tail) | A full 360 deg turn ends on the same frame as the start, use it when joining a loop; for a single playthrough leave a gap to avoid the "back to the origin" feel |
| Color stop set | All three segments use the same purple / magenta / ice blue set | When changing to a project color, keep the "light color + dark color" pairing structure; the radial outer ring must be dark (a precondition for the light spot to work) |

## Known pitfalls
- This is a background card: when putting typography / UI in the foreground, overlay a
  dark scrim on the text side (the demo has a linear darkening on the left + outer-ring
  vignette), otherwise the bright colors of the conic segment eat the foreground contrast
- The R in `radial-gradient(circle R ...)` accepts only lengths: writing `circle 45%`
  invalidates the whole gradient and that segment renders as pure black. Either convert
  the percentage radius to px (the demo takes the small canvas width of 480px as 100%),
  or switch to `ellipse X% Y%`
- Rewriting the CSS gradient string every frame triggers a repaint rather than a
  composite. For a large frame size + low-end devices, test it for real; Remotion
  server-side rendering has no such concern
- The conic segment uses a three-color cycle (A -> B -> C -> A); a seven-segment rainbow
  color ring is a "show" kind of thing, so do not use it in branded scenes
- The three segments can each be used independently: the linear segment alone (0-68f
  renormalized) is a minimal base with an "angle sweeping across"

## Reference implementation
demos/transition/gradient-transition/
(GradientTransition.tsx)
