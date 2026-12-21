---
name: collab-cursor-moves
summary: Collaboration cursors as actors. A cast-ensemble ambient layer of five cursors (staggered fly-in + sine drift + typing cameo + gathering to look on).
use_when: Canvas scenes on collaboration / multiplayer themes, to lay the warmth of "the team is present" over the frame
duration: A ~5.2s (156f)
energy: A low-medium (ambient layer, can pad any duration)
---

## Intent
Cursors in the library have always been "operating tools" (the cursor in cursor-flyover
is a single-cursor click tour). This card promotes collaboration cursors with identity name tags to **actors**:
five cursors enter staggered and then keep drifting as ambient particles, and the "team is present" feeling comes entirely from them. One of them
can even stop and type (the cameo bit). SVG cursors + name-tag chips cost very little and carry a very high narrative density,
making this the cheapest visual argument for a "collaboration" theme.

## Forms
| Form | Approach | Use for |
|----|------|------|
| A cast-ensemble | 5 named colored cursors fly in staggered on springs onto the vmotion storyboard whiteboard (avatar group pops out on the same frame, sticky notes carry the author color) -> dual-frequency sine drift as residents -> one parks on an insertion point and types out a brief-card title -> at the end everyone gathers in with a smooth move to look on | A full-piece ambient layer for canvas/whiteboard products; background liveliness that says "others are here too" beyond the main content |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A entrance | 5 cursors with delay 2/7/11/16/22f staggered, spring(damping 15, stiffness 80); name tag fades in 10f later + floats up 12px; top-right avatar group pops on the same frame (slot width grows with the pop) | A name tag appearing on the same frame as the cursor reads as a sticker; fading in as it decelerates is "the person arrives and announces themselves" |
| A drift | Two superimposed sines (0.055/0.021 rad/f, a different phase for each), amplitude +-40/26px | A single sine reads as a pendulum; two frequencies out of phase are the "randomness of a human hand" |
| A typing cameo | Types 29 characters over 48-104f (1.6-2.4f per character with deterministic jitter, an extra 0.9f pause after spaces); the cursor arrow hangs on the in-line insertion-point anchor and follows through line wraps; the hand is steady while typing (drift pressed to 0) | Computing the arrow and the insertion point positions separately is bound to misalign; a zero-width inline anchor lets the browser's layout compute it for you |
| A gathering | From 98f, 28f smooth to onlooker positions around the card (not covering the title or eyebrow), drift amplitude decays to 25% and is kept | Drift must not drop to zero after gathering: a completely still cursor group reads as a freeze |

## Known pitfalls
- The demo was tuned on a hand-built frame (porcelain-white whiteboard + sticky notes + brief card, the board name carries the vmotion mark, title "Ship a launch film by Friday."). The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Name-tag color = identity encoding and must stay consistent across the whole piece (if blue = Designer, it stays blue); changing colors midway makes viewers think it is a different person
- When changing the title copy, keep the character count and the space count, so the typing rhythm (per-character jitter is taken by index, extra pause on spaces) and the end frame do not change
- A drifting cursor must never cover the main content being read: the ambient layer yields the scene, so keep the drift range away from the main subject's safe zone
- Division of labor with cursor-flyover: that card is the cursor "operating the UI" (clicks have a payload), in this card the cursors "perform for you" (the movement is the plot); when a cursor needs to click something, go back to that card
- Sound: one very light pop for each entrance, quiet during drift, a soft keyboard sound during typing

## Reference implementation
demos/interaction/collab-cursor-moves/
(CursorCastEnsemble.tsx)
Source clip: figma-devmode 0:05 + miro-promo full piece + pitch-app 82-90s typing cameo
