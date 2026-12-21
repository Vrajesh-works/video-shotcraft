---
name: stroke-segment-build
summary: Broken strokes forming a word. The title is split into a dozen or so unconnected stroke segments that light up one by one out of order, unreadable for the first 70%, and at the instant the final segments land the meaning suddenly clicks into place.
use_when: A product name / big number reveal that hangs suspense in an opener; at most once per piece; division of labor with type-assembly/draw-svg-trace: those are "watch the text being assembled/drawn", this card is "meaning revealed late"
duration: 165f (5.5s; reveal at f105 then hold 2s)
energy: Low start, medium finish (a suspense type, the landing frame is the energy point)
tags: typography
---

## Intent
Precedent from the Alien title sequence: the title is not drawn, it is "developed". It is split into discrete
stroke segments that light up out of order, so for the first 70% of the time viewers see only mysterious fragments, and at the instant the last few segments land
they suddenly read what the word is. "The moment of recognition" is the hook, and the strength of the hook depends on
how long the unreadable period lasts and how late the key segments are held back.

## Action phases
| Phase | Frame range reference | Content |
|------|------|------|
| 1 Dark stage | f0-12 | Deep purple wall + very faint wall light at rest (not dead black) |
| 2 Out-of-order light-up | f12-72 | The start points of the first 13 segments are distributed by ease-out (spacing 9f getting denser down to 3f); each segment is a 7f neon strike flicker (on - off - on - half - on), then holds at 0.58 brightness |
| 3 Held breath | f72-86 | 14f with no new segment added, only the faint hum of tube current: the tightest beat of suspense |
| 4 Key segments | f86 / f93 / f99 | S lower spine -> H crossbar -> P bowl bottom, three beats falling in |
| 5 Reveal | f105 | All tubes 0.58->1, the current surges up to 1.25 and falls back (the sign's own wide bloom surges once), the whole word scale 1->1.02, the wall and floor are lit |
| 6 Freeze | f113-165 | The subtitle rises and then holds, the camera pushing in very slowly 1->1.035 throughout |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Segment granularity | 4 letters 16 segments (single-line geometric glyphs 260x400 per glyph, tube line width 30, round end caps, a 4% electrode gap at each end) | Too few segments and the suspense period is short; too fragmented reads as noise. S is split into two reverse arcs of 3 segments each |
| Order table | Hand-ordered: jumping across letters, with the "readability key segments" (S lower spine / H crossbar / P bowl bottom) pressed to the last 3 segments | Lighting in sequence = no suspense; key segments appearing early = leaking the answer early |
| Light-up rhythm | sparse -> dense (9f->3f, `stagger(.., EASE.out)`) -> held breath 14f -> three beats 7f/6f | Even uniform spacing has no tension; a held breath <8f is not felt, >20f reads as stuck |
| Unreadable period | The first 13 segments (about 60% of the duration) cannot be read as a word | QA: sample a mid-way frame and ask "can I guess it?", and if you can, reorder |
| Half-bright -> full bright | suspense period 0.58, reveal 1.0 + surge 1.25 | A suspense period that is too bright (>0.8) leaves no "powered on" contrast at the reveal |
| Landing pulse | scale 1.02 + a surge of light | Neon is an object hung on a wall, and a big scale looks fake; leave the impact to the light |
| Wall lighting | ambient light = 0.12 + 0.5 x fraction of segments lit + reveal/surge | The more tubes the brighter the wall, physically believable; a constant wall light makes the light-up lose weight |
| Floor reflection | mirrored along the floor intersection line, blur 5px, opacity 0.42, fading the farther from the floor | The mask is written in local coordinates before mirroring, and above the intersection line it must be fully transparent |
| Unlit segments | conditionally not rendered (not opacity 0) | Prerequisite for true stillness at the end and for "not leaking the answer" |

## Known pitfalls
- The demo is a neon sign version (aurora dark stage); when changing to another material (LED segment display, glowing outline), the strike curve and half-bright value must be re-tuned
- Use light gray for auxiliary text on a dark base: the demo's first version had the top title in dark gray on a deep background, invisible (caught by the P1 self-check)
- Do not draw a separate radial light spot for the reveal bloom: it forms a dirty bright spot in the middle of the word; let the sign's own wide bloom (shaped like the text) surge once
- The reflection renders the whole sign twice (two layers of SVG Gaussian blur each pass), doubling the render cost of a single shot; when performance is tight, cut the reflection first
- Letter count limit: 4-6 letter words are best; with long words the unreadable period is hard to control and the segment count explodes
- This card lives on the "moment of recognition", so the title must be a word viewers know (a product name / SHIP/LIVE type),
  a coined word has no "recognition" to speak of
- Sound: light each segment with a short neon-strike current tick (sparse, volume stepping down), keep only a low-frequency hum during the held breath, one impact on the landing frame + optionally a riser underneath

## Reference implementation
demos/opening/stroke-segment-build/
(StrokeSegmentBuild.tsx)
