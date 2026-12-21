---
name: spotlight-sweep-moves
summary: three dark-field spotlight reveal forms: A wake-and-sleep sweep (lit when the light arrives, dark when it leaves), B edge glow pan (purple light hugs the UI edge and seeps in + a spotlight moves right at constant speed), C corner constant-speed reveal (a radial spotlight expands at constant speed from a corner and lights up the whole screen); "light as narrative" UI showcases in a black field
Use for: introducing UI panels / feature areas one by one in a dark-toned brand film; opening on black and "lighting up" the interface for its debut; light transitions between sections
duration: 3.5-4.5s per form; A/B can be chained into a tour section
energy: medium-low (restrained and mysterious, with the burst at the moment of "lighting up")
tags: ui-entrance, transition
---

## Intent
In a black field the viewer can see only what the light shows: a spotlight is at once lighting, camera movement and editing: wherever the light goes things debut there, and when the light leaves they take their bow. The three forms share one identity element, the "purple glowing light line hugging the edge" (the line of light runs along the UI border / logo / top edge, and the glow must be bright and blurry, so that the light is "caressing" the interface rather than an outline animation). The lifeline is **constant speed**: the spotlight's movement / expansion is strictly linear: easing would give the light an "intention", and only constant speed reads as the mechanical sweep of a searchlight (precedent of form C: linear but with the final radius too large = saturated within the first 1/4, and the look still is not constant speed).

## Motion core
**A wake-and-sleep sweep** (glow-wake-sleep-panel): a radial reveal mask follows the light head moving left to right at constant speed, with everything outside its range black; the purple light line hugging the top edge (three layers of glow: blur26 wide haze + blur9 mid layer + a bright core + a pink offset layer) moves in sync with the sweep, outlines the logo with a boxShadow as it passes, and lights a vertical residual glow at the right edge; in the tail segment the light leaves the panel and it sinks back into darkness: there is waking and sleeping.
**B edge glow pan** (slide-spotlight-pan): the light line is anchored to the panel edge (first around the vertical edge at the top left corner, then running horizontally along the top edge after turning the corner), with the purple glow bleeding into the inner side of the UI top (light seeping from the edge into the interface); the spotlight head moves right at constant speed to reveal, while the panel slides left at constant speed at the same time = the feel of the camera panning right.
**C corner constant-speed reveal** (corner-spotlight-reveal): a radial spotlight at the top left corner whose radius expands strictly linearly, revealing what it lights and sinking into black what it does not, finally fully lit (light as transition).

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Spotlight movement / expansion | linear throughout, zero easing | **Constant speed is the lifeline**: zero easing throughout; adding an ease reads as the light having a subjective intention |
| C final radius | covers the full screen exactly at the end of the clip (1300@1080p/100f) | A final value that is too large = early saturation and a fake constant speed: the brightness samples must climb smoothly throughout (measured 8/46/101/.../238) |
| Edge light-line glow | 3-4 layers (blur26+blur9+bright core+pink offset) | Too few layers reads as a thin outline; the glow must be bright and blurry enough to be "light" |
| Light-line anchoring | strictly hugging the UI edge / top edge / logo | A light line drifting away from the edge loses the "caressing the interface" semantics (A-form rework precedent: positioning was lost and the purple light ran to the bottom edge) |
| Reveal mask | radial gradient with a slightly soft hard edge (feather ~15%) | Too hard an edge looks like a circular mask; too soft and there is no boundary of "lit / unlit" |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- Division of labor with light-play-moves: that card is gloss on elements/text (sheen / glow breathing); in this card the light is **camera movement and editing** (revealing / bowing out / transitions), and the light decides what the viewer looks at
- Redo precedent for the three forms: the spotlight sweep must travel with the edge-hugging light line (v1 had only the reveal mask and was cut as "revise and look again": a bare spotlight has no identity, and the purple edge light is the signature of this technique)
- In the original (clickup-30) the light line has a moment of rainbow chromatic dispersion at the corner turn, which the demo did not do; in real use add a 1-2f dispersion layer on the corner frames for more texture

## Reference implementation
demos/effects/spotlight-sweep-moves/
(CornerSpotlightReveal.tsx / GlowWakeSleepPanel.tsx / SlideSpotlightPan.tsx)
Original source: clickup-30.mp4
