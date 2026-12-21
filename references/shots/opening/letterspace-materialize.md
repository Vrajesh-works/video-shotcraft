---
name: letterspace-materialize
summary: A wide-letterspaced wordmark crystallizes with all characters drawn in parallel and continuously. Every letter starts its stroke on the same frame, strokes grow continuously like handwriting, and all finish into the word on the same frame; a brand wordmark developing over an ambient background.
use_when: Brand wordmark entrances at the end/start of a piece (a wide-letterspaced thin skeleton wordmark; the demo is the all-lowercase vmotion); chapter title cards; closing frames that need a quiet, premium feel
duration: rest ~15f + draw ~50f + final rest >=30f; the whole passage 3-4s
energy: Low (quiet ceremony, completed in a single breath)
tags: typography, outro
---

## Intent
The wordmark is neither a fade-in nor a typewriter, but a "crystallization": the strokes of all letters
start growing continuously at the same moment, like an invisible hand writing all the letters at once, and finish into the
word at the same instant. Two lifelines: **continuity** (strokes must be a continuously drawn process, and mask
segmenting is not allowed, since doing one half and then the other half gets read through; any intermediate frame should look "half written");
**synchrony** (all letters start on the same frame and complete on the same frame, because per-letter staggering is typewriter semantics,
and here it is the ceremonial feel of the whole word as one).

## Motion core
- Each character uses a skeleton stroke SVG path (single-line glyph), pathLength normalized +
  strokeDashoffset from 1->0 for continuous drawing
- All characters share the same progress p: starting on the same frame, and pathLength normalization guarantees letters of different stroke
  lengths finish together on the same frame (no per-char delay/jitter)
- Glyph proportions: square and slightly wide (glyph aspect ratio ~1.07, measured precedent: tall narrow glyphs were
  ruled "too tall and narrow"); thin strokes + wide letterspacing (letterSpacing ~0.6em). The demo wordmark is
  vmotion (brand guidelines require all lowercase): geometric lowercase single-line type, bowls are perfect circles,
  in a 64-high viewbox baseline 59 / x-height 22 / ascender 5, the whole scaled up x1.3 with strokes inversely scaled to keep 5.5px
- Draw curve: overall ease-in-out, slightly faster in the middle and slightly slower at both ends (the feel of putting the pen down and lifting it)
- Background: an ambient gradient / real-footage empty shot (a dusk mountain scene or similar), and the wordmark is the only action in the frame

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Draw duration | ~50f (starts f16, ends f68 @30fps) | <30f and the process of "drawing" cannot be read; >80f drags |
| Synchrony | all characters start and end on the same frame, zero stagger | Precedent: the per-letter staggered version was ruled "all letters should finish being written at the same time" |
| Continuity | pathLength grows continuously, no segment jumps | Precedent: the mask-segmented version was ruled "it should be continuous strokes being drawn" |
| Glyph | skeleton single line, glyph aspect ratio ~1.07, thin strokes | Tall and narrow (ratio <0.8) was ruled out; thick strokes lose the crystallization feel |
| Letterspacing | ~0.6em | Wide letterspacing is this card's identity; <0.3em, use an ordinary draw card instead |
| Final rest | >=30f | After crystallization completes, viewers must be given time to read the whole word once |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Division of labor with draw-svg-trace: that card is general-purpose drawing (icons/illustrations/single elements);
  the lifeline of this card is the whole-word crystallization ceremony with **all characters in sync**, and it is limited to brand wordmark contexts
- Division of labor with type-assembly-moves: that card is glyph-block assembly (displacement and joining);
  here strokes grow from nothing, and the characters do not move
- Skeleton glyphs need hand-drawn paths (stock font outlines are double-line outlines, and the draw look differs);
  the demo's 13 lowercase glyphs (v i d e o - s h t c r a f) each carry their own width w,
  and in production prefer reusing the demo's glyph library; letters with multiple sub-strokes (the dot of i, the crossbar of t/f) are placed at the end of the path in
  drawing order, and after pathLength normalization they still finish together on the same frame
- The source clip's (superhuman-promo) background is a real dusk mountain scene + water reflection; the demo uses a
  gradient approximation, and in production real footage or a code-rendered empty plate is recommended

## Reference implementation
demos/opening/letterspace-materialize/
(LetterspaceMaterialize.tsx)
Source clip: superhuman-promo.mp4 ~4.5-6.5s
