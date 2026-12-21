---
name: space-camera-moves
summary: two spatialized 3D camera moves: exploded-view (components blast apart along Z and reassemble) and drone-dive-landing (a drone dives and lands)
Use for: highlight sections that shoot a flat page as a 3D object; both forms are "big moves", so at most 2 in total per video
duration: A 170f (5.7s, the whole run of blast-apart, hover, reassemble and closing title); C 105f (3.5s, dive 69f + landing hold 36f), one-way dive
energy: high
---

## Intent
The depth-layer card adds depth to a pan: the layers move but the page is still a page. These two forms go further: the whole page is treated as a 3D object, and the camera (or the world) performs a live-action-grade maneuver around it. Each form takes its own narrative meaning: A says "see what it is made of" (a teardown display, the language of Apple launch films); C says "slam from the overview onto the hero" (a god's-eye view diving straight into a hero close-up, wide -> focus).

## Choosing between the two forms

| Form | Method | Section it suits |
|----|------|----------|
| A exploded-view | The whole page lies flat in a 3/4 axonometric view, components blast apart along the page normal in a stagger and hover (with numbered callouts), then after a beat reassemble in reverse order and land with a hammer-blow to close | Architecture/composition display: "what is in this product"; module overview sections |
| C drone-dive-landing | Hover at a near-vertical top-down angle -> dive sharply -> an air cushion decelerates and stops on a hero card close-up | Opening establishing shot -> topic entry; a chapter start that slams a global map onto a single point |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A spatial base | perspective 2400 + `translate·scale·rotateX(54°)·rotateZ(−34°)` axonometric + preserve-3d; on blast-apart the camera pulls back 0.56 -> 0.47 and shifts down to leave room for the layer stack; during the hover it orbits rotateZ +10 degrees and the pitch tightens by 4 degrees | A slight frontal tilt (18 degrees / -12 degrees) only reads as "floating up"; only a flat axonometric lay-down looks like an exploded diagram; the orbit during the hover lets the parallax between layers read as depth |
| A blast-apart | 5 layers translateZ 150/270/400/520/640, spring (damping 15, stiffness 120), staggered 5f | Layers farther toward the far end of the page (top) must be higher, otherwise a lower layer rising blocks the layer above; identical depth for all reads as the whole page floating |
| A reassembly | callouts retract first (ease-in 8f), layers return in reverse order with ease-in 14f, staggered 3f; on the landing frame the whole group sinks 8px with a damped bounce + the tabletop contact shadow tightens, then a sweep of light crosses the whole page | The hammer-blow is required: without it the reassembly reads as a limp fade-in; but no screen shake (Q3), the sink bounce + shadow tightening gives the same "click" |
| A depth anchors | the shadow of each layer on the base plate drops, blurs and fades with height + a thickness edge behind each layer + the base plate shows dashed slots for the components | Missing any of the three cues blurs the relationship between layers |
| A callouts | anchor = 3D projection of the midpoint of the layer's outer edge (computed by hand with the same matrix as the CSS), two columns left and right, a horizontal leader line with a bend in front of the column; title 44px + caption 30px, line draws 8f + rises 12f, staggered 6f | Leader lines drawn from the middle of a layer cross other layers; callout text under 32px is hard to read |
| C travel | one p drives rotateX 72 degrees -> 0 + scale 0.42 -> 1.35 + translate closing in; origin pinned to the hero card center (for example 518,335); the page is laid out at the end magnification of 1.35 + rasterized with CSS zoom and scaled back, so close-up text is not blurry | One p = one camera, one maneuver; driving them separately reads as three animations fighting |
| C speed curve | 0-24f god's-eye establishing + lift wind-up (travel reverses 2.5%) -> main dive 25f Easing.in(cubic) eating 82% of the travel -> air cushion 20f Easing.out(poly(5)) covering 18% -> landing hold 36f | The abrupt speed drop at the switch frame is the feel of the air cushion holding; the 82/18 ratio matters more than the frame counts |
| C atmosphere | the scene is wrapped in CameraMotionBlur (shutterAngle 220, samples 12), with background and grain outside the blur; the page hovers above a dot-matrix ground in the same 3D world (starting lift 150), and the dots surge toward the camera during the dive; the ground's same-shape contact shadow tightens and solidifies as it lands and fades to 0 before touchdown; after landing a light darkening ring around the hero tightens the focus | The soft shadow sells "hover height"; blur sells speed; missing either dimension looks fake; large gradient areas put into multi-sampling quantize into color rings, so keep the background outside the blur |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- Both forms need real layered screenshots / high-resolution textures: A needs the page screenshotted in component slices (top bar / sidebar / cards each as an independent image; a single whole-page image cannot be blasted apart); C ends on a close-up, so first process the material with the high-resolution rasterization technique of aesthetic rule Q2
- Easy mistake in C: Remotion has no Easing.quint, so write Easing.poly(5) (a pitfall hit in this batch of real renders)
- A's component layout must replicate the original page grid with absolute positioning (the demo has 5 layers: sidebar / chart / assistant / metrics / command bar); a flow layout cannot do per-component translateZ

## Reference implementation
demos/camera/space-camera-moves/
(DroneDiveLanding.tsx / ExplodedView.tsx)
