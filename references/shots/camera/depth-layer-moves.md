---
name: depth-layer-moves
summary: layered depth camera move: a multi-layer parallax rail where a 3-layer speed gradient pans sideways to create depth, and the hero rises when the rail settles
Use for: sections where a flat screenshot needs "thickness": sideways tours of a card deck / list / whole page
duration: 4-5.5s sustained (demo 165f)
energy: medium (a texture-type move)
---

## Intent
Panning a whole page is "looking at a page"; layered depth is "being inside the page's space". A parallax rail adds depth to the sideways move (the Disney multiplane camera principle, the same texture as the Linear video).

## Motion core
- **Parallax rail (3 layers + a 0x type layer)**: the same drive displacement is multiplied by each layer's coefficient: far layer is the whole page (0.35x + one notch larger + blur 5px + desaturated 0.7 + a same-color air haze, dense on top and light on the bottom, receding into environment), mid layer is the real card deck (0.7x, the main reading layer, no blur, two soft shadows falling on the "tabletop"), near layer is floating blocks (1.4x + blur 7px + a deep, distant drop shadow + a horizontal drag trail by speed, sweeping past the lens). The demo (MultiplaneReal) uses sand warm beige: the near layer is 5 enlarged terracotta / ink label capsules (taken from the real labels on the cards), and a stationary title is pinned over the frame (0x: the vmotion mark + wordmark eyebrow, "Your page, in depth." at 120px): the type stays still while the world moves, which makes the parallax easier to read
- The rail has an end point: the total drive is solved backwards from "card4 sits exactly at screen center when the mid layer settles", with asymmetric in-out (bezier 0.45,0,0.18,1) over 130f; after settling the hero rises (elevation 6 -> 26, 1.035x, about 8f later than the position converges) + a terracotta outline + an "In focus" corner tag, and the last frame is a poster; the near-layer capsule world coordinates are arranged so that "only two remain pressed against the bottom edge of the frame when it settles"
- Do not take the real page layout apart: the whole page is one layer, and independent elements are sliced out into their own layers: the relationship between layers is "depth of field", not "the page torn open"

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Parallax layer coefficients | 0.35 / 0.7 / 1.4 (+ 0x type layer) | A gradient of at least 2x between layers is needed to be distinguishable; at most 4 layers to avoid overload |
| Layer anchors | front and back blur + background desaturation + air haze | Without the blur/saturation anchors it reads as "stickers flying around" |
| Rail end point | drive solved backwards to center the hero | A constant-speed pan with no end point reads as a screensaver; give the hero a beat of rising after settling |

## Known pitfalls
- The main reading layer must be a high-resolution texture with no blur: the viewer is reading it
- A full-screen live `filter: blur()` on a whole layer that changes every frame is expensive (measured at over 3x the render time): put the blur on small elements inside the layer, not on a layer container that fills the frame
- The combination of parallax with PageCam rot 3D (oblique parallax) is unverified; render a still first to confirm in real use
- Parameters were tuned on placeholder material and promoted, not final from real use; re-verify after the first real use

## Reference implementation
demos/camera/depth-layer-moves/
(MultiplaneReal.tsx)
