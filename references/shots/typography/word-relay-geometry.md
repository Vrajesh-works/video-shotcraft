---
name: word-relay-geometry
summary: Three benefit words each carry a dedicated geometric relay: a dashed large circle decelerating spin + a comet arc racing -> three solid circles growing by trim in turn and then closing in tight -> a chrome metal sheen sweeping past and then settling to pure white a beat later; the old word shrinks to 0.86 and fades out, and the new word reveals outline -> fill
use_when: A three-point benefit statement (faster / better / stronger); a brand values section; a mid-section push that needs "one word, one world"
duration: about 6.0s (180f@30fps: three segments of ~60f each, with a 6f overlap between segments)
energy: medium-high (a three-beat push + geometric motion throughout + background particles, no still frames)
---

## Intent
A three-point benefit statement is most easily made into three title cards with hard cuts. The relay approach gives each word a set of
**geometry that belongs only to it**: a dashed circle is "spinning" (fast), three circles interlocking and closing is "biting into each other" (tight / good),
a metal sweep of light is "the material is hard" (strong): the geometry itself argues for the adjective. The third word
gets the promotion treatment (sheen sweep + settling to white) because it is the conclusion. Background dust, a shared stage light and a three-segment progress bar at the bottom
stitch the three beats into one continuous space, otherwise it is still three cards.

## Motion core
(demo version: a graphite dark-field cinematic title card, word list Faster / Tighter / Stronger, 1920x1080 native coordinates)
- The three segments are laid out by frame: Faster 2 -> 62, Tighter 56 -> 122, Stronger 116 -> 180; each entrance 14f (snappy,
  `scale 1.06 -> 1` + 10px defocus removed), exit 10f (strong ease-in exit, `scale 1 -> 0.86` + 12px defocus),
  with a 6f overlap at the handoff being a baton pass rather than a hard cut; the last segment has no exit, and holds 22f after settling to white
- Each word has three layers of text (230px/800, static font stack Helvetica Neue): the `outline` layer `-webkit-text-stroke:2px`
  + transparent fill, the `fill` layer pure white: **the outline arrives first and the fill is revealed after**; the three layers share `padding: 0.08em 0.1em 0.28em`,
  otherwise the mask / background-clip is drawn only inside the box, cropping the descender of g and the right edge of the last letter and exposing the outline layer underneath
- The fill of the first two words wipes in horizontally with a +/-7% soft-edge `mask-image` (starting 10f after the entrance, 18f, swift), and the outline layer's opacity
  drops in sync to 0.2, leaving a bit of ghosting
- Faster's geometry: a dashed large circle (r=400, `dash 10 16`) + an outer ring of 120 ticks (r=452, rotating slowly in reverse),
  entering over 22f growing from 0.4 to 1 with snappy while spinning an extra 160 deg and braking decelerating (a flywheel feel), then spinning slowly at constant speed and never stopping; a 16-segment
  fading white comet arc races along r=400 at 7.5 deg per frame: "fast" is read from the relative speed of the two rings + the comet's speed difference
- Tighter's geometry: three solid circles (r=218) `pathLength=1` + dashoffset trim growth, the pen starting around each circle's center
  `rotate(-90 cx 0)`, delays 0/6/12f, 22f each (out), a glowing dot at the pen tip extinguishing once fully grown; from 92f the spacing between the three circles
  closes 340 -> 300 over 14f (swift), and on settling the circle lines brighten once and the four intersection points light up with diamond rivet light dots (popping out with overshoot):
  "tight" is a closing action you can see
- Stronger has no geometry: from 120f the outline -> a vertical chrome gradient (bright top, dark waist, bright bottom); 124 -> 148f a narrow white band with a champagne warm tint
  (`100deg`, `background-size:300%`) sweeps from left to right; 146 -> 158f it settles to pure white + one bloom pulse,
  the horizontal light band underfoot expands snappy from 0.2 width, and the stage key light brightens on the same beat: a promotion treatment reserved for the conclusion word
- Below the word a 40px sub sentence gives product evidence (rising word by word, in the demo three promotional lines for vmotion), a mono counter "01 / 03" at top left,
  the shot-tick logo + vmotion lowercase wordmark at top right, a three-segment progress bar at the bottom (label-level texture);
  the camera pushes in very slowly 1 -> 1.025 smooth throughout (no shake)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Three segments' timing | ~60f each, overlap 6f | About 2s per word is the lower bound for "reading the word + seeing the geometry"; an overlap <3f reads as a hard cut, >12f the two words fight on screen |
| Entrance / exit window | in 14f snappy / out 10f exit | An exit shorter than the entrance is right (the exit must be decisive); an out curve for the exit reads as "reluctant to leave" |
| outline -> fill | 18f swift, +/-7% soft edge, outline keeps 0.2 | Keeping a bit of outline as ghosting is the source of the texture, and dropping it to 0 flattens the letters; a window >30f makes the wipe-in as slow as a loading bar |
| Dashed circle | r=400, `dash 10 16`, scale 0.4 -> 1, an extra 160 deg spin on entrance then brake | The braking is the first evidence of "fast"; a scale start >0.7 loses the "growing out" |
| Comet arc | 7.5 deg per frame, 16 fading segments | It must be more than 8x faster than the ring to read as a "speed difference"; fewer than 8 segments and the tail breaks into dashes |
| trim growth | delay 6f per circle, 22f each | The phase difference is the key to "interlocking in turn"; growing simultaneously reads as three independent circles |
| Closing in | Spacing 340 -> 300 (14f swift) + intersection rivets | A closing amount <20px shows no action; >60px the three circles crowd into a lump |
| sheen sweep | `100deg`, `background-size:300%`, 24f smooth | 300% ensures the white band occupies only a small stretch of the letter width (= a metal highlight); the chrome base layer cannot be omitted, otherwise before the sweep it is a block of gray text |
| Settle to white | 12f + bloom pulse + underfoot light band | This beat is the only "conclusion" treatment of the whole piece; delete it and the three words are equals and the third point has no landing |
| Font size and colors | Word 230px/800, sub sentence 40px, geometry `rgba(236,238,244,.42)`, graphite dark field | Geometry one step darker than the text is hierarchy; geometry brighter than the text steals from the protagonist |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- **The three words must be three points of the same syntax (in the demo all comparative single words, 6-8 letters)**:
  the segments are of equal length, and the geometry (circle radius, spacing) is hard-coded coordinates when the word lengths differ greatly,
  so a long word pokes out of the dashed circle or presses onto the interlocking circles: when changing the word list adjust r and the closing spacing in sync
- `-webkit-text-stroke` is a prefixed property: only in Chromium / WebKit, and in Firefox the outline layer
  is simply transparent (the word disappears). Remotion rendering runs on Chromium so no problem, but watch the preview environment
- The `pathLength=1` normalization used for SVG trim is not fully supported for `<circle>` in some older browser versions,
  and the degraded behavior is the circle being drawn in full at once (losing the sense of growth): when porting, first verify a frame on the target
  renderer
- The exit trim is directly "entrance trim minus exit seg": if the two windows are too close
  (segment length <40f) it starts retracting before it finishes growing, and the circle draws only a small stretch
- The sheen layer and the fill layer are two stacked DOM layers: switching relies on an opacity crossfade, and if the `white` window
  and the `sh` window overlap too little, for 1-2 frames both layers are semi-transparent (the letters go gray)
- The promotion treatment for the third word can be given only once: if all three words in the video get a sheen there is no sense of a conclusion
  (in the spirit of P4 technique deduplication); for sound the three entrances are three rhythm points, and the third word's settle to white deserves
  its own accent hit; for the pairing discipline see sound-design.md

## Reference implementation
demos/typography/word-relay-geometry/
(WordRelayGeometry.tsx)
