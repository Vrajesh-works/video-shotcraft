---
name: icon-field-colorize
summary: A dot-matrix of grayscale small icons surfaces staggered to fill the whole screen, holds one beat, then several brand-color horizontal bands sweep very fast down across the whole field in ripples. An opener/closer card of "lay out the full feature panorama first, light up the brand in an instant".
use_when: An opener that lays out the breadth of product capability (icon = feature universe) and then stamps the brand color on it in one stroke; feature-collection pages, ecosystem/integration scale showcases, a pad before the title logo
duration: surfacing ~45f staggered + rest ~10f + recolor 12-45f + final rest; the whole passage 3-6s (demo 170f: recolor on the 30f setting + title landing + final hold 1s)
energy: Medium (the surfacing is the setup, the recolor instant is the only burst)
tags: ui-entrance, outro
---

## Intent
First use grayscale to lay out "many" in full: over a hundred small icons float in staggered to fill the frame, with grayscale guaranteeing
they read as background texture and do not steal the scene; hold one beat so viewers realize "it's all laid out", then the brand color
sweeps across the whole field very fast in the form of horizontal band ripples, and the gray world is lit up in an instant. The lifeline is that **the recolor is not
a same-frame hard flip**: measured on the source clip, several color waves sweep down in order within ~0.5s (blue first covers the whole field,
then orange/green/red in turn cover lower row bands), and the final state is four-color horizontal bands in layers. The ripple feel gives the "lighting up"
a direction and a speed, while a hard flip just reads as swapping in another picture.

## Motion core
- Icon field: 150-200 small icons laid out on a grid (rows offset by half a cell), grayscale in 3-4 levels
  randomized; mulberry32 decides grouping/gray level/shape; the demo puts the icons into keycap-style rounded squares. On a dark stage
  grayscale = a dark keycap that is "not yet powered" (warm black base, hairline edge, lit top rim, dark gray glyph),
  and the recolor = powering on: the whole block becomes a glowing color block + dark glyph + same-color bloom
- Surfacing batches are grouped by distance from the frame center (75%) + noise, reading as spreading outward from the center
- Surfacing: fades in over 10 staggered batches (4.4f between batches + <=3f jitter within a batch), each carrying
  a 0.6->1.06->1 micro bounce (overshoot once and fall back) + 10px float up
- One rest beat (~18f): lets "it's all laid out" be read; during the last 10f the whole field dims 12% as a wind-up (an inhale) and returns to full when the first wave arrives
- Recolor: several color waves advance by row, row offset ~1.4f + column slight tilt 0.25f + per-icon <=1.5f
  jitter (a slanted wavefront, not a whole row on the same frame); each wave covers downward from its own start row,
  and later waves cover lower row bands -> a multi-color horizontal band final state
- Single-icon recolor 4f: the new color **fills the keycap top-down by clip** (consistent with the wave direction, no opacity blending) + a 1.22x sine pop,
  after filling a 5f screen white flash + bloom overshoot gives the wavefront the "powered on" texture
- Light spill: after each row lights up, the stage behind it is tinted with a horizontal band of the same-color light (intensity = the fraction of that row already lit), so the whole field really lights up
- Landing: once the light stabilizes a radial dark scrim rises at the center (it presses only the center, light around the edges is kept), the vmotion wordmark (eyebrow position) + two lines of 132px title "Every shot, / one place." rise word by word; the second line must not exceed the scrim's width, otherwise the text edge lands on lit keycaps

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Icon count | 170 (17x10 @1080p, cell pitch 108x106, keycap 66px) | <100 does not read as a "field"; >250 and individual icons are too small for the recolor pop to be seen |
| Total surfacing length | ~48f (10 batches x 4.4f + last batch fade-in 7f) | Too fast reads as a flash-in; >60f and viewers cannot wait for the burst |
| Total recolor length | source clip ~12f for the whole field; demo ~30f | The faster the bigger the burst; only stretch it for teaching / slow-paced occasions |
| Wave count and colors | 4 waves, a same-hue sunrise gradient (gold -> amber -> orange -> coral red) | 1 wave = a single-color light-up also works; four colors spanning hues (blue/orange/green/red) read as a rainbow, while same-hue segments look more like a brand |
| Row offset | 1.4f/row + column 0.25f slight tilt | A row offset >3f makes the wave read as a row-by-row scanner; 0 = hard flip |
| Recolor pop | 1.22x sine 4f + clip fill | Without the pop the wavefront cannot be read; >1.4x and the icons collide with each other |

## Known pitfalls
- The demo was tuned on hand-drawn stick icons. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Do not recolor with an opacity cross-fade: a warm semi-transparent color over a dark base passes through an olive/plaster tone (precedent), so wipe in with a clip;
  the white flash must also start only after the new color has fully covered, otherwise a white flash on a semi-transparent overlay turns gray
- **The recolor must not be a same-frame hard flip**: dense-frame verification of the source clip shows several fast-sweeping ripples (bear-app
  25fps dense frames: blue -> orange/green/red completed within about 0.5s), and a hard flip reads as swapping the picture with no "light-up" feel
- Icons need recognizable solid stick shapes (heart/star/lightning/check...); abstract color blocks cannot read
  the "feature universe" semantics
- Division of labor with theme-switch-moves: that card is a light/dark theme switch of a UI interface; this card
  is a brand-color light-up of a decorative icon field, carrying no interface semantics

## Reference implementation
demos/opening/icon-field-colorize/
(IconFieldColorize.tsx)
Source clip: bear-app.mp4 ~0.0-3.0s
