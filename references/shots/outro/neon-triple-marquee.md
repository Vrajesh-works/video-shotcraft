---
name: neon-triple-marquee
summary: A three-row counter-scrolling neon marquee recap. Giant hollow neon-tube letters of a three-word phrase fill an obliquely shot brick wall in top, middle and bottom rows, odd and even rows scroll endlessly in opposite directions at constant speed, the three rows light up in turn at 1/3 phase offsets, and at the end they cut power row by row.
use_when: A closing passage that repeats the theme words; the "afterglow" treatment of a three-word slogan; music passages with no narration
duration: 4-5s (demo 150f: 18f row-by-row ignition power-up + loop body + 18f row-by-row power-down + 8f lights-out hold)
energy: Medium-high (continuous flow + row-by-row pulses, no instantaneous impact)
tags: typography
---

## Intent
A single marquee row is just web decoration; stack three rows, run the odd and even rows in opposite directions, and then let the brightness
travel through the rows in phase, and it becomes "the theme words parading in formation before the viewer's eyes". The lifeline is the **light-dark round-robin**: at any moment
only one row is the neon star and the others are dimmed into thin-stroke background. All three rows lit is a signage accident,
and lighting in turn is the recap. Counter-scrolling creates a sense of "being surrounded": the top and bottom rows go right, the middle row goes left,
the eye is sandwiched in between, and words flow past from both sides without end, reading as "these three words can never be fully said".

## Motion core
- Gapless wrap-around: copies are absolutely positioned at equal intervals of a fixed unitW, translated by `(frame*speed) % unitW`
  modulo; constant-speed linear (marquee types are the library's linear exemption)
- Hollow tube letters in three layers: `-webkit-text-stroke`, color transparent. Dark-state glass tube (same hue at 0.3 opacity, always on, so the three-row structure is always there)
  -> energized colored tube body (stroke 6->10px + three layers of drop-shadow glow 9/36/90px) -> near-white hot core (2->3.8px); brightness also drives
  the same-color spill light on the brick wall behind (screen blend, lighting up the brick joints). Adjusting only opacity without the glow does not read as "neon powered on"
- Round-robin: period 42f, each row gets a 14f slot, slot length 16f (overlapping the next row by 2f for the handoff, so there is never an all-dark empty beat); inside a slot the first 2 frames are a strike flicker
  (0.6 -> 0.25 -> full), 3f ramp to full, a plateau, and the last 5f ease-in to off, guaranteeing "one lit, two dim" always holds
- Camera position: the whole wall sits in a 3D plane at perspective 1700 shot obliquely, rotateY -17 deg -> -9 deg with a very slow smooth swing closer over the whole shot + scale 1->1.05;
  a wet floor at the foot of the wall, the flipped reflection of the bottom row (blur 3px + fade-out mask) and each row's own floor color-light pool breathe with the brightness
- Three-row colors ice cyan / magenta / sodium-lamp amber (#38d9ff/#ff3d9a/#ffae34), blue-black brick wall #0a0b14; the middle row runs in reverse and slightly faster (9/11/9 px/f)
- Power-up / power-down: at the open the three rows run a deterministic ignition flicker sequence in order at 0/5/10f; from 124f each row from top to bottom, staggered 6f, flashes twice and goes out,
  landing on a lights-out poster with only the dark-state glass tubes left (not faded to dead black)
- Font Avenir Next Condensed Heavy 286px (fallback DIN Condensed / Impact), word spacing laid out by canvas-measured width, the separator is a hollow diamond (border the same color and thickness as the tube on the same layer)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Font size / line spacing | 286px condensed, line spacing 290px filling the wall | Row whitespace >80px reads as three banner ads rather than one word wall |
| Scroll speed | 9/11/9 px/f, middle row reversed | Condensed type is denser, one notch slower than wide type; >20 and the words cannot be read, only light bands; three rows at the same speed in the same direction read as a whole-sheet pan |
| Pulse period | 42f, each row 14f slot + 2f handoff overlap | A period <30f makes the three rows fight to flash and reads as a glitch; >70f and the round-robin feel breaks; without overlap an all-dark empty beat appears every 14f |
| Brightness range | dark-state glass 0.3 + energized stroke 6->10px + three layers of glow | Dark state <0.2 and the dim rows vanish, losing the "three rows" structure |
| Glow | three-layer drop-shadow, lit state 9/36/90px + wall spill 0.55 | A single layer or <20px reads as ordinary stroked text, not neon; without the wall spill it reads as "text on a screen", not "a light on a wall" |
| Oblique shot | rotateY -17 deg -> -9 deg, perspective 1700 | >25 deg and the far-end words crowd together unreadably; 0 deg goes back to flat and loses depth |
| Power-up/down | in: row-by-row ignition staggered 5f; out: from 124f row-by-row power-down staggered 6f | A hard-cut in/out reads as the footage not filling the frame; the whole group fading out together has no ceremony of "turning the lights off" |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Division of labor with page-waterfall-wall: that card is a vertical waterfall of page screenshots for a "sense of content volume",
  this card is horizontally counter-scrolling text rows for the "afterglow of the theme words": the material is words not pages, and the position is the end of the piece, not the middle
- Division of labor with outro-group-photo-launch: the group photo is the peak final shot (an elements group photo + launch-event close),
  this card is a recap setup before the final shot or a low-cost alternative final shot; the two can be chained (this card -> fade out -> group photo) but not layered
- The copy count has redundancy at `ceil(1920/unitW)+3`: for short words (<=4 characters) unitW is small,
  and with too few copies the right side shows a gap at the instant of wrap-around
- Production brand-color version: the three rows can share a brand color and be distinguished by brightness, but the glow contrast must be >= the demo's
  amplitude of dark state 0.3 -> energized full brightness + three layers of glow, otherwise the round-robin cannot be read
- The drop-shadow glow in a 3D oblique plane is not cheap (the demo takes about 7s to render 150f at 1080p); the reflection layer draws only the tube body and not the glow (cheap)

## Reference implementation
demos/outro/neon-triple-marquee/
(NeonTripleMarquee.tsx)
Source clip: clickup-30 61-64.5s
