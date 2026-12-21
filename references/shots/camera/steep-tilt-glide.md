---
name: steep-tilt-glide
summary: with a fixed camera, an upright page stands at a strong 60 degree perspective (near on the right, far on the left) and slides along its own 3D lateral direction past the lens (the object moves, the camera does not); the slide carries speed ghosting, text components float and drop onto the page, and it reveals from dark to bright
Use for: showy tours of long pages / multi-block UIs (content slides past a fixed camera in turn); dark field neon tone; a "side sweep" camera position that complements the surface-hugging camera card
duration: 4s (120f), a single shot; can be extended for a wider page
energy: medium-high (showy perspective + continuous motion, but the rhythm is even)
tags: ui-entrance
---

## Intent
Stand the page up as a slanted wall: the camera is nailed in place, the strong 60 degree perspective puts the right edge in your face while the left edge vanishes at the vanishing point, and the page slides laterally along its own plane: the content passes by in turn like train cars. The lifeline is **the object moves, the camera does not**: perspective/origin/rotY are constant throughout, and the only moving quantity is the page's local translateX. The moment the camera moves, the meaning turns into camera showmanship, whereas the point here is "the page showing itself off". The angle was converged over three rounds to exactly 60 degrees (-45 degrees "not right" -> -53 degrees "a bit more" -> -60 degrees chosen).

## Motion core
- Camera constants: perspective 1100, origin 30% 58%, rotateY(-60°) + rotateZ(-2°), transformOrigin left top, with not a single number changing throughout
- Page: an ultra-wide panel (6200×2400 in content coordinates) sliding along the local X axis from +60 to -4100, bezier(0.3,0.12,0.72,0.9): a soft start and then nearly constant speed, with the slope of the tail segment not going to zero (it must not settle into a dead stop)
- Speed ghosting: trail layers = reprojections of the local position at past times (three layers at f-1.6/-3.2/-4.8, weights decreasing), with opacity proportional to slide speed (denser ghosts when fast)
- Floating drop: page elements are in FloatWrap, floating 230-280px with a same-shape soft shadow, and drop in a stagger as the slide progresses (tour grammar)
- Brightening reveal: the panel starts darkened to 0.7 and reveals to full brightness over about 1.4s; the left-edge gradient shadow recedes along with it

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Tilt angle | rotateY **-60 degrees** (an exact value set by the user) | -45 degrees was cut as "wrong angle", -53 degrees as "a bit more"; beyond -70 degrees the content cannot be read |
| Motion model | camera all constants, the page moves itself | **The lifeline**: the camera-pan version was cut as "the camera is fixed, the page itself moves along the lateral direction of its 3D space" |
| Slide curve | bezier whose tail slope does not go to zero | A dead stop midway was caught (v4 rework); all linear loses the breath at the start |
| Ghosting | opacity proportional to speed, three layers f-1.6/-3.2/-4.8 | Constant ghosting reads as a double-image glitch |
| Page width | content of at least 3 screens | Too narrow and the slide is over in two seconds, which cannot carry a shot |
| Floating drop | staggered (tour grammar) + shadow follows height | For the semantic precedent see the three-card family graze-face-tour/orbit-drop |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- Angle precedent: the perspective angle is this card's identity; the suggested range for fine-tuning in real use is 55-65 degrees, and going outside that range amounts to switching technique
- Division of labor with graze-face-tour: that card has a moving camera (surface-hugging tour) and a still page; this card has a still camera and a moving page. Pick one per section
- An ultra-wide page is costly to draw by hand; in real use a real long screenshot can stand in (the slide logic is unchanged)

## Reference implementation
demos/camera/steep-tilt-glide/
(SteepTiltGlide.tsx)
Original source: clickup-30.mp4
