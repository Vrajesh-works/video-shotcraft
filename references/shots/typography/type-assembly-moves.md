---
name: type-assembly-moves
summary: Three text assembly styles: split-text-stagger (letters split and rise one by one), letterform-drift-assembly (drift and converge), text-on-path (flow in along a line)
use_when: Entrances for big titles / slogans; in the same big title-entrance category as type-entrance-moves and document-typewriter-reveal, at most 2 kinds per video
duration: single style 4-5.5s (action segment A ~56f / B ~104f / C ~110f; demo full length including hold: A 130f / B 150f / C 160f, each exporting `*_DURATION`)
energy: A medium / B medium-high / C medium
---

## Intent
Title entrances already have the "in-place morph family" (characters falling / typewriter, where letters change form in place). This card adds the "assembly family": characters
**converge into** the title from elsewhere, and the motion trajectory itself has drama. A piano-key style: each letter slides up from beneath an invisible crop line, rational and crisp, the most
general-purpose; B title-sequence style: characters drift in scattered with blur and lock in one by one, deepening, the
ritual feel of Stranger Things, suited to a brand name reveal; C semantic style: characters file in along a rising curve
then straighten up, and the curve can trace exactly along a chart's growth line, so text and data tell the story in the same frame.

## Three-style selection
| Style | Approach | Use |
|----|------|----|
| A split-text-stagger | Each letter does translateY(115% -> 0) inside an overflow box with 10% overshoot, delay i x 2f, with the baseline growing in sync (demo: bright-field 136px brand phrase "FRAME MOTION.") | General default; crisp and rational |
| B drift-assembly | Characters drift in from a seeded direction +/-260-360px + blur 8px + rotation +/-24 deg + depth 1.22, staggered into place, with a deepening pulse on the lock frame, and the whole word breathing 1.04 once assembled (demo: bright-field 148px brand name "Vmotion") | Brand name / title-sequence level reveal |
| C text-on-path | The whole string advances rigidly along the arc length at true step (the last letter leading, rotating to the tangent angle, readable in transit), and after arriving the letters rise one by one along the arc to the top-left title position (demo: midnight dark-field revenue growth line + a value badge) | When the curve has semantics (growth line / process line) |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A overshoot | 10% (14f out-cubic rising to -10% then 6f settling back; the original plan's 6% was measurable but not perceptible, so it was raised in real renders) | At normal speed the settle-back beat should be visible; add y-direction blur to the fast rising segment by vertical speed |
| B lock pulse | Text color deepens to #000 + stroke 0 -> 3px -> 0 / 8f | On a white base deepen + stroke, no glow (ruling) |
| B drift binding | Displacement (1-p), rotation, depth scale, blur 8(1-p), opacity 0.35 -> 1 share one p (Easing.out(cubic), 45f per letter, 3f stagger) | On separate curves the letters "arrive but are still blurry" |
| C straighten | Stop 8f on arrival, then left to right with a 1.1f stagger, 18f rise: y uses a fast curve with ~4% overshoot, x uses in-out, rotation converges 2f later -> the trajectory is an arc; end positions typeset by measured letter widths | If not straightened it is forever "hanging on the line" and cannot be read as a title; when the rise travel is large, an overshoot >5% pushes into the eyebrow |
| C curve | evolve (dashoffset proportional to arc length) grows in sync with the lead character; the demo makes it a chart growth line (electric blue 5px stroke + outer glow + gradient area under the line + a cyan lead light dot and top-reach pulse + grid ticks + quarter markers) | If the curve is fully drawn before the letters move, it reads as two animations |
| Ending | All settled and truly still >=30f | R1 |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- The title-entrance category now has five styles (this card's three + type-entrance-moves + document-typewriter-reveal),
  and the iron rule **at most 2 per video** (P4) is unchanged
- Styles B and C are both high-attention entrances, so do not stack camera moves on top: while the letters fly the camera must be steady
- For style C do not let the characters each start on their own: later letters would overtake earlier ones, and the low part of the curve inevitably bunches up (the original version stepped on this);
  advance rigidly by arc length and take the letter spacing from the true step to read the whole sentence; at font sizes >80px the letters gnaw at each other's corners at the curve's turn,
  so for large text use a gentler curve or fewer letters

## Reference implementation
demos/typography/type-assembly-moves/
(LetterformDriftAssembly.tsx / SplitTextStagger.tsx / TextOnPath.tsx)
