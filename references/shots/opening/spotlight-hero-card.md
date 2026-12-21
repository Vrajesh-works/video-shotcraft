---
name: spotlight-hero-card
summary: In a darkened theater a tungsten spotlight (with a volumetric light shaft) sweeps across the page and locks onto one card. After an oblique side push-in the card pops up and hovers, a champagne-colored beam runs two laps around its outline, and together with the 3D annotation it settles back into its original position.
use_when: "Single hero" style product openers; making one core object (a card/item/module) the star of the whole piece
duration: 172f (about 5.7s; lock at f34 -> touchdown at f142 -> 30f of true stillness hold)
energy: Medium (the highest-texture shot, slow and steady in rhythm)
tags: effects, camera
---

## Intent
The opener says only one thing: this one card is the atomic unit of the product. The spotlight guides the viewer's eye, the pop-up and hover give it volume and weight, the outline beam is a metaphor for "scanning/inspecting", and settling back into place at the end says it belongs to this page.

## Motion core
- **Lights out**: a real page screenshot (Q1) is multiply-pressed down to ~6-14% brightness over the whole page (warm black rgba(14,12,10), hue preserved), and only inside the light pool is the page its true color;
  lights on is a "slider push": f1-6 brighten -> flash back to 62% -> settle
- **Light pool**: a multi-stop near-Gaussian falloff (center transparent -> edge fully dark, not a hard-edged ring) + a low-intensity tungsten warm-white soft-light;
  it wanders through 3 intermediate stations (2-3f pause between stations, smooth in-out) and then locks onto the card center, the pool tightens + a 6% pulse at the moment of locking, and outside the pool it is dimmed one more notch;
  after locking (f38-58, along with the push-in) the screen-space round light pool cross-transitions into a **page-space card-shaped light**: under the same camera a whole-page dark field
  (translateZ 1px, 0.94 warm black) has a card-shaped soft hole cut at the card position (a tight hole sigma 22 + a ring of 15% wide spill sigma 60), and the card is higher than
  this dark field in z, so it is fully lit from edge to edge and keeps its native text contrast, with falloff happening only outside the card; the soft-light warm glow withdraws in sync (no bloom stacked on the card);
  a ring of warm-white hairline rim light around the card edge + a very faint outward spill lets the outline read clearly on the dark page; during the hold the dark field breathes very slowly by +-1.2%
- **Volumetric light shaft**: the light source is far above and slightly right of the frame, and a trapezoid shaft hits the light pool (outer layer blur 28px, inner layer clip-path, soft edges),
  with a layer of deterministic floating dust inside the shaft; after the push-in the shaft fades by 45%
- The camera pushes in from a full-page frontal view to an oblique side close-up (left-side camera position dominant), the focus shifts left so the card lands right of center and the left side is left for the annotation; after the push-in it is fully locked
- Card rise (with overshoot) -> hover sin bob -> reseat (landing micro-press + a ring of champagne-colored landing light); the floating drop shadow falls to the lower left (light comes from the upper right)
- An SVG rounded-rect outline beam runs two laps: the first fast and bright, the second slow and faint (champagne gold + white core)
- After the card takes off, a page-base-color patch + champagne stroke is laid at its original position, brightening and vanishing at the instant of landing
- 3D floating annotation (hover-3d-annotation technique, C3): on the left of the card, two lines of white bold sans-serif vmotion tagline "Your product, / in motion." (34px in page space,
  ~100px after the push-in), a champagne marker bar grows behind the keyword over 12f (the letters turn to ink), and a dark underlay beneath the annotation suppresses neighboring card text;
  the annotation layer is drawn separately above the lighting layer with the same camera math as the page (camAt), as it is self-luminous text and is not dimmed by the lights-out.
  On reseat the annotation settles back onto the page plane in sync (translateZ 92->4) without exiting early, so the ending is a complete poster

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Card choice | cards[3], center x exactly 960 (page center) | Choose the hero card by the "composition after the push-in" first, not just any card |
| Camera | static full page zoom 0.8 (0-40f) -> 18f push-in to zoom 2.6; rotY 34 deg dominant + rotX only 8 deg, persp 1200; focus at the card center shifted left 105px, up 10px; locked from the push-in to the end | A lateral horizontal camera position reads better than a top-down shot ("shot from the left side, not from below", Q6); the ending forbids tail drift like zoom 2.6->2.58, leave the breathing to the light, not the camera (R1) |
| Lights out | multiply outside the pool 0.90->0.94 (~6-10% brightness) | <0.8 reads as a "dimmed page", not a theater; >0.96 and neighboring cards vanish completely, losing the context of being "inside the page" |
| Spotlight | 3 intermediate stations (4->28f), pool radius 400->300, lock +6% pulse; soft-light warm white 0.24; after locking swap to the card-shaped light | A round pool over a card goes dark at both ends and blows out in the middle ("a flashlight on a page"); the hero card needs a card-shaped soft hole to light it from edge to edge; the intermediate stations make the "random sweep" believable |
| Volumetric shaft | light source (pool.x+420, -720), shaft width 0.6x the pool; screen 0.34->0.06 vertical gradient | A source too close reads as a flashlight; a shaft too wide smears into the pool |
| Action arc | rise 10f (bezier(0.2,1.25,0.3,1) overshoot) -> hover 58f (sin bob amplitude 4px period 40f, z=110px·lift) -> reseat 18f, landing press 0.997 | lock -> touchdown ~108f~3.6s: texture shots must be "slowed down to 3 seconds" (R3), and the first draft is almost always too fast |
| Outline beam | lap1 68->82f (strokeWidth 5+2.5 two layers), lap2 88->108f (3.5+1.75, overall opacity 0.62); strokeDasharray "0.16 1" running dashoffset | Two laps of different speed read as "continuous scanning", one lap is a blink; the beam is given only to the hero, once (Q4) |
| Two-layer shadow | offset to the lower left `-10·lift, 10·lift ..., -36·lift 48·lift 90·lift` growing with height | If the shadow does not grow with height the hover does not hold; the direction must match the light source |

## Sound
Lights-on slider push pins a deep light-clunk (f2), the pop-up pins whoosh-big (f56 in this demo; f127 in the template piece), the beam scan pins sparkle (f68), and the reseat pins transition-snap (f142). Pop-up, light effect and settle each have their own sound (S2, S4).

## Known pitfalls
- A multi-card group dance cannot carry the first impression of an opener (Q5). The opener was torn down and redone many times before converging on a single card; start drafting directly from a single hero + a complete action arc
- On the push-in close-up the text on the card goes blurry; the root cause is the texture rasterization resolution, not DoF. See aesthetic rule Q2 for the accompanying technique
- Per-card glint flashes were rejected twice ("not every card needs to flash", Q4); light effects strictly go to the hero only
- The dark field of the card-shaped light must be in page space (inside PageCam, translateZ between the page and the card); a screen-space mask cannot keep up with the perspective and the card's lift; the card's translateZ must be at least +2px, so that after the reseat it does not flicker coplanar with the dark field
- The right edge of the annotation's dark underlay must stop before the left edge of the card, otherwise it presses a dark wedge onto the left side of the card face
- If the annotation is drawn inside PageCam below the lighting layer, it gets pressed down to gray text along with the lights-out multiply; the annotation layer must be wrapped separately in the same camera and drawn above the lights

## Reference implementation
demos/opening/spotlight-hero-card/SpotlightHeroCard.tsx (from lines 82-220 of template/src/aifl/live/SceneOpen.tsx, second round changed to the dark-theater version)
