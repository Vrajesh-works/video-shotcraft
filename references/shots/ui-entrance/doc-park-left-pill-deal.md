---
name: doc-park-left-pill-deal
summary: The document does not fade out. It slides left until only about 35% of its width shows and shrinks slightly to 0.92. On the right, three white outlined pills are dealt slowly at the narration's pace (outBack spring-in). After each lands, the caption below it deepens word by word, and the whole line fades out before the next pill arrives. The left document auto-scrolls very slowly throughout to stay "being read".
use_when: Narration-driven segments where "analysis conclusions are given one by one"; the core explanation shot for document understanding, recommendation reasons and review comment products
duration: about 5.8s (174f@30fps)
energy: low (slow deal rhythm, no peak in the whole piece; the auto-scroll keeps it alive)
---

## Intent
Conclusions need to be given one at a time for viewers to remember them. But if the source document fades out, the conclusions become castles in the air, and viewers do not know where the statements came from. This card's answer is to **keep the source on screen**: the document parks at the left showing only a slice, still scrolling slowly (a sign it is being read), and every conclusion on the right grows out of this document. The deal rhythm is deliberately slow to leave the narration time to finish a sentence.

## Motion core
- Parking is not a fade-out: `seg(t, 0.06, 0.24, E.inOutCubic)` drives `translateX(0 to -55%) scale(1 to 0.92)`. `transform-origin: 0% 50%` anchors the scaling on the left edge, so the document does not leave the left side of the frame as it shrinks. In the end only about 35% of its width shows.
- Resident auto-scroll: `translateY(-t * 120)` at continuous constant speed (about 0.7px/f), with content more than 140px longer than the container. The old formula `-(t*3 % 1) * 40` used a modulo, and with non-periodic content the whole page jumped back 40px every 1/3 of the piece, visible to the naked eye, so it was dropped.
- Slow deal: the three pill start points are hardcoded as `T0 = [0.26, 0.48, 0.70]`. The interval of 0.22 (about 38f / 1.27s) is the length of one short narration sentence, not a conventional UI stagger.
- Each pill runs two curves in parallel: `o = seg(t, f, f+0.035, E.outQuad)` for opacity (fast, about 6f) and `b = seg(t, f, f+0.062, E.outBack)` for `translateY(14 to 0) scale(0.94 to 1)` (slow, about 11f with overshoot). Seen first, settled after, which feels more like "catching" than a single curve.
- The caption is choreographed in four segments: the start is `cs = f+0.05` (about 3 frames after the pill settles), `show` appears quickly with a 0.02 window, `inn` deepens word by word spread over `(ce-cs)*0.7`, `ce` is the next pill's start minus 0.03 (for the last one ce=0.98), and `out` fades out over `ce-0.05 to ce`. Each caption is cleared before the next pill enters, so there is always only one line on screen.
- The pills' end state is a static list (`top = 54 + k*48`); after all three land they stay on screen, reading as "the conclusion list has taken shape".
- Evidence linkage: after each pill settles, the corresponding supporting sentence in the document is swept by a highlighter from left to right (f+0.06 to 0.13), and a thin accent line connects from the end of that sentence's line to the pill's left edge (f+0.04 to 0.11 draw-on), fading out with that sentence's caption.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Deal starts | `T0 = [0.26, 0.48, 0.70]`, interval 0.22 (about 38f) | The interval is the narration sentence length; below 0.12 the caption's "word by word deepening" cannot finish and reads as a caption that flashes and vanishes |
| Park window | 0.06 to 0.24 (inOutCubic) | Must finish before the first pill (0.26); overlap gives a muddy "document still sliding while pills are already dealt" |
| Park amount | `translateX -55%` + `scale 0.92`, about 35% showing | Showing too little (under 25%) turns the document into decoration and loses the "source" meaning; too much and there is no room for the 172px wide pills on the right |
| Pill opacity window | 0.035 (about 6f, outQuad) | Shorter than the move window on purpose: solid first, stable after; equal windows read as an ordinary fade-in |
| Pill move window | 0.062 (about 11f, outBack), y 14 to 0, scale 0.94 to 1 | The outBack overshoot is the "card dealt onto a table" feel; swapping to outCubic becomes a dull float-up |
| Caption delay | `cs = f + 0.05` (about 9f) | The caption starts only after the pill settles (0.062); earlier and the caption appears before the conclusion |
| Caption deepening travel | `(ce-cs)*0.7` | Takes 70% of that sentence's visible time, and the last 30% is fully solid reading time; at 1.0 the caption is faded out right after it is read |
| Auto-scroll | `-t x 120px` continuous constant speed | About 0.7px/f over 5.8s, a hint-level speed for "being read"; above 3px/f it steals attention and becomes a scrolling showcase |

## Known pitfalls
- The auto-scroll is a continuous displacement and not a modulo loop (modulo avoids a jump back only if the content itself is strictly periodic). When changing duration or travel, make sure the document content is longer than the container by at least the whole travel, or the last part scrolls out into blank space.
- The last caption's `ce = 0.98` means it fades out from 0.93 to 0.98, so the last frame shows only the three pills and no caption. To keep the last sentence to the end, change the last `ce` to above 1 and remove the out.
- The pill positions are hardcoded as `left:214px, top:54+k*48` with width 172px, a set of numbers that matches the parked document (about 87px showing) on a 480-wide canvas. Changing the document's park amount means changing PX too, or the two overlap.
- The three pill texts (in the demo they are the three shot cards recommended by the vmotion promo brief: Crash Zoom / Deck Deal / Logo Sting) and the three captions are illustrative, and caption length directly affects how fast "word by word deepening" feels. After switching to real copy, retune the `inn` travel for the new sentence lengths.
- The pill count is hardcoded as 3 (the length of `T0`). Going to 4 runs out of time: the last start passes 0.9 and the caption cannot finish. For 4 or more, shorten each sentence rather than squeeze them in.
- The caption's `ce` depends on `T0[k+1]`, so changing any one start also changes the visible time of the previous caption. This linkage is intentional (the caption always fills up to just before the next pill), but be aware while tuning that it is not an independent parameter.

## Reference implementation
demos/ui-entrance/doc-park-left-pill-deal/
(DocParkLeftPillDeal.tsx)
