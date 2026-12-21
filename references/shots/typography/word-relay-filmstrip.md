---
name: word-relay-filmstrip
summary: The left column's equal-height page cards in alternating black and white scroll in steps (the focus card fully lit, neighbor cards defocused and dimmed), and the right-side serif big word relays in place (a constant noun + a rotating verb). It scrolls one notch only at the instant the word switches, with the word block's vertical center precisely aligned to the current page card's midpoint
use_when: An enumeration section of "one subject x many capabilities" (Vmotion frames/builds/ships...); portfolio / case-stream showcases; a multi-scenario tour of a product
duration: each word period ~1.5-2s x 3-4 words; demo 180f (6s)
energy: medium-low (editorial temperament, with the rhythm coming from the "click" of word switches)
tags: ui-entrance
---

## Intent
The left is evidence (a filmstrip of page screenshots) and the right is the argument (the big word): each time the verb changes,
the filmstrip steps one notch to give new evidence, with text and picture footnoting each other. The crux is the **stepping system**:
the left column is completely still most of the time and scrolls one notch only at the instant of a word switch (scrolling = the mechanical action of changing evidence);
continuous scrolling would reduce the left column to background decoration and the word switch would lose its "click". The second crux is
**alignment**: the big word block's vertical center must be precisely aligned to the current page card's midpoint (pixel level),
and if it is off the whole layout's "editorial rigor" collapses.

## Motion core
- Stage: a graphite near-monochrome dark field + gold accents; left column: equal-height page cards (940x530, spacing 105) arranged vertically,
  alternating black and white (dark and light) by force to show the scroll stepping; within the word switch window an 18f asymmetric in-out (EASE.swift) scrolls exactly one card height,
  with zero displacement the rest of the time, and vertical motion blur layered on the fast segment
- Depth of field: by distance from the focal point `dist = |card top - 275| / 635`, neighbor cards are dimmed `0.68*dist`, scaled to 0.94 and blurred <=3px:
  when stepping the new evidence "comes into focus"
- Right side: a serif face (Didot class, 140px) in two lines: the subject noun "Vmotion" in upright secondary ink constant, the verb in italic white relaying in place:
  the old word grays out for 10f -> from the switch point an 8f ease-in rises out from the mask's top edge (leaving first), the new word from the switch point +7f rises letter by letter from the mask's bottom edge
  (1.2f stagger, the gold period arriving last, entering after): leave first, enter after, with no ghosting allowed (ruling: in v2 the ghosting "resebuilds" was caught)
- Gold leader line: from the focus card's right edge pointing at the word block's center line y=540, retracting for 6f from the word switch and redrawn over 16f after switch point +10f;
  the mono index 01/03 above the word block and the 32px evidence footnote below relay in sync with the verb
- Alignment: the word block's two lines each have a 154px row box, `top = 540 - 154`, with the total height center = current card top + card height/2 = y540@1080p
  (exact to the single pixel)
- Scrolling is synced to the word switch: scroll start = the old word starts graying out, scroll end = the new word settles

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Page cards | Equal height (530px@1080p), alternating black and white, about half the screen wide | Unequal heights / the same color family cannot read the stepping; cards that are too narrow lose the weight of "evidence" |
| Word period | ~45-60f per word | <40f the word cannot be read and the filmstrip cannot be seen clearly; word periods need not be even |
| Scroll window | ~16-18f asymmetric in-out, exactly one card height | Continuous scrolling = a crux violation; overshooting / undershooting reads as a mechanical fault |
| Word relay | After the old word grays out, 8f rise out -> switch point +7f the new word rises letter by letter (16f per letter, 1.2f stagger) | Crossing on the same frame inevitably ghosts; a gap >10f reads as a dropout |
| Vertical alignment | Word block center = current card midpoint (pixel level) | A single-point user opinion: "the text height should align with the midpoint of the page in the middle"; a difference >8px is perceptible |
| Font | Serif Didot class, the verb in italic white / the noun in upright secondary ink | A sans-serif loses the "editorial" temperament; the verb must be brighter than the noun, since it is the one that changes |
| Neighbor card defocus | Dim 0.68*dist, scale 6%, blur <=3px | Without dimming the neighbor cards fight the focus card; a blur >5px cannot be read as a page |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- Division of labor with text-column-converge: that one is a reveal drama of a left-right standoff closing together;
  this card is a vertical evidence stream + in-place relay, with no closing and no reveal
- Division of labor with pill-slot-cycle: that one is a capsule slot cycling UI element;
  this card is a layout-level picture-text alignment system
- Production assets: the page cards should use real screenshots (the demo uses hand-made fake pages: storyboard script / render pipeline / finished-cut PR review, each verb stopping on
  its corresponding evidence card, with the remaining gap known); the screenshot brightness must be manually sorted into tiers to ensure the alternation is readable

## Reference implementation
demos/typography/word-relay-filmstrip/
(WordRelayFilmstrip.tsx)
Original source: perplexity-promo.mp4 ~76-90s
