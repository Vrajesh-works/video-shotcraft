---
name: panel-grid-moves
summary: Panel rhythm. comic-panel-split: comic-style slanted panels slice out three camera angles of the same subject, click-click-click three panels freeze, and then the last panel's slanted edge eats the screen to become a poster.
use_when: Using the "panel" as a rhythm device: multiple camera angles of one subject freeze side by side, sliced out panel by panel on the beat; hits beat points
duration: 156f ~5.2s (full-screen side shot 20f + three-cut panel freeze + screen eat + poster hold)
energy: Medium-high
tags: ui-entrance
---

## Intent
The distinction from wall-reveal-moves is this card's anchor of positioning: that one is "how a whole wall enters"
(a one-time reveal), this one is "how panels act as a rhythm device": the panels happen on the beat, and a panel change is the drumbeat.
A is a union: the frame is sliced open click-click by three slanted seams, three camera angles of the same product freeze at the same time,
and after one beat the last panel's slanted edge sweeps through and eats the full screen: the split-screen language of Scott Pilgrim.
Suited to a single product from multiple viewpoints (demo: a prime lens engraved with vmotion, with three narration boxes numbered
"Shot 01 / 02 / 03", landing as a "Craft the shot." poster after the screen is eaten).

## Choosing a form
| Form | Approach | Use for |
|----|------|------|
| A comic-panel-split | A full-screen 3/4 side shot for 20f -> three 12-degree slanted seams, one every 4f, slice out from top to bottom, and the corresponding panel hard-cuts in with a pop (5f scale 1.07->1 + white flash); three panels = full body / detail close-up / macro of the same subject; the 29f freeze is kept alive by the subject's own action; the last panel pulls back in reverse for 2f + 14f sweeps the screen to eat the full screen and become a poster | Multiple viewpoints of the same subject side by side; comic-feel passages |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A slanted seam | SVG double line: ink edge + cream paper core (total width 18px), 12-degree slant, each cut drawn from top to bottom over 3f | The slanted seam's paper core is the lifeline of the comic feel; a straight seam reads as a split-screen tool |
| A keep-alive | During the freeze the subject itself moves: the focus ring turns 26 deg, the aperture blades close in, the full-body panel pushes in very slowly | Three completely still panels read as a screenshot collage; "the lens is working" has more content than a slow push |
| A narration box | cream fill + 4px ink stroke + 7px hard drop shadow, stamped in with a -2 deg tilt, living inside the panel and covered along with it | The second anchor of comic language; floating above the panels gives the game away |
| Ending | a ~50f poster hold after the last line of text finishes revealing (keeping only a very slow 1.5% push) | R1; the unmasking frame is aligned pixel for pixel with the screen-eat final value to prevent a jump |

## Known pitfalls
- The demo was tuned on fictional content (a vector lens). The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- The three panels must be **different camera angles of the same subject**: stuffing three different contents into the panels reads as a bento
  layout, not comic panels, and the semantics scatter
- It hits beat points and is strongly dependent on sound: three clicks panel by panel (sound-design section 4.5); panels that do not hit the beat are just a layout animation
- Draw the subject as SVG vector (or use high-resolution assets): the three camera positions go up to 2.45x magnification,
  and a bitmap screenshot goes blurry when enlarged (Q2)
- At most 1 panel segment per piece: the panel language is too recognizable, and two segments collide

## Reference implementation
demos/rhythm/panel-grid-moves/
(ComicPanelSplit.tsx)
