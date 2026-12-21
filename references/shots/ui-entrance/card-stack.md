---
name: card-stack
summary: A set of template cards (9 in the demo) springs in from below the screen one by one, landing faster and faster into a single pile. Once all are in place the whole pile fans out in one move: each card is rotated 6.5 degrees and shifted 138px per index step, and finally the center card is pulled out.
use_when: Product segments that need to say "we have a set of things"; establishing shot for card walls, template libraries and plan lists; also works as a wind-up beat before a logo
duration: about 5.0s (150f@30fps)
energy: medium-high (the entrance is a run of small bursts, and the fan-out resolves into one smooth collective move)
---

## Intent
A pile of cards first gathers into one object, then spreads into a set of objects. The order matters: give the "whole" first, then the "individuals". The viewer's first glance registers a weighty pile (a sense of quantity), and only the second glance sees that each card is different (variety). The fan-out is saved for the end and done in one go so it does not fight the rhythm of the entrance.

## Motion core
(Demo version: porcelain-white template library launch, the vmotion shot recipe library, 9 shot / template cards of 320x440, native 1920x1080 coordinates)
- Two layers of motion are separated and stacked: the entrance (each card's own spring) and the fan (one expansion progress shared by all). The final transform is composed of the components each layer computes inside `translate3d(tx, y, tz) rotate(rot)`.
- Entrance: the takeoff frame is `2 + stagger(i, 9, 40, EASE.out)`. The EASE.out mapping makes the gaps large then small (bang, bang, bang-bang-bang, faster and faster). Each card uses `springAt(f, start, {damping:13, stiffness:150})`, with `y` lifting from 820px to 0 (the start is outside the frame) and settling in about 20f. In flight it carries an alternating tilt of +-9 degrees that converges as it lands, and adds motion blur from vertical velocity (up to 10px).
- Weight: each time a card lands (it passes the end point about 6f after takeoff) the whole pile is pressed down 5px (sine envelope over 9f). When piled, cards get deterministic +-3.2 degree / +-11px offsets, like a casually squared pile. Over frames 62 to 72, before the fan-out, the pile tightens by 2% (anticipation).
- Fan: `springAt(f, 68, {damping:20, stiffness:95})` is the single expansion clock (with one slight overshoot, like the inertia of a flick of the wrist). End state `k = i-4`, `rot = k*6.5deg`, `tx = k*138px`. `transform-origin: 50% 130%` puts the rotation axis below the card's lower edge: the fan handle is in the hand, and the cards swing open around the wrist.
- Stacking order equals index (`zIndex = i`, left over right, like a hand of cards fanned out) and never changes: when piled the top card is the last one, so there is no top-card jump during the fan-out.
- Camera: during the pile it pushes in very slowly from 1 to 1.06 to give the pile weight; during the fan-out (64 to 106f) it pulls back to 0.88 so the whole fan fits in frame. The ground contact shadow widens from 220 to 760 with the fan.
- Ending: the center card (solid cobalt cover: reversed lens mark + "Launch", card name Launch film) is pulled out 72px along its own axis (with overshoot) with a 3px cobalt outline and one sweep of light (Q4). The title "Start from a shot recipe." (88px) rises word by word, the subtitle follows, hold 28f.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Card count | N=9 (odd, the center card owns the middle slot) | 9 cards x 6.5 degrees = 52 degrees total spread is a comfortable ceiling; above 11 cards drop each angle to 4 to 5 degrees or the end cards fly out of frame |
| Entrance stagger | 40f span, EASE.out distribution | Getting faster gives the feel of "a string"; an even distribution reads as calling out card by card, and below 20f reads as a clump popping up together |
| Entrance travel | y 820 to 0, spring damping 13 | The start must be outside the frame; damping below 10 bounces more than twice and the jitters interfere with each other in a group |
| Landing press | 5px, sine 9f | This is the source of "weight"; above 10px the pile looks like a trampoline |
| Fan spring | damping 20 / stiffness 95 | One slight overshoot feels like a wrist flick; damping above 26 has no overshoot and reads as a mechanical opening, below 16 the fan sways back and forth |
| Fan spread | `k*6.5deg`, shift `k*138px` | Adjust angle and shift in proportion: more angle without more shift makes cards interpenetrate |
| Depth | `tz = i*2`, perspective 1800px | Only a hint of stacking; depth mostly comes from stacking order plus two layers of soft shadow |
| Rotation axis | `transform-origin: 50% 130%` | 130% sets how far the "fan handle" is from the card; changing to 50% 50% instantly degrades into a pinwheel scatter |
| Card pull | 72px overshoot + outline + sweep | Give it only to the center card, once; a pull under 40px does not read as "selected", above 120px the card fights the title |

## Known pitfalls
- The two time windows meet exactly end to end: the last card takes off at 42f and lands at about 62f, anticipation at 62f, fan-out at 68f. Adding cards or enlarging the stagger lets the entrance eat into the fan-out, giving a muddy "still flying but already rotating". When adding cards, push back both the anticipation and the fan-out start.
- With an even card count `k` takes half-integers (+-0.5, +-1.5, ...), there is no center card, and the closing "pull out the hero" lands off to one side; the demo uses 9 cards. If you switch to a "middle on top, sides below" zIndex, watch for the top card jumping on the pile-to-fan transition.
- Cards of 320x440 are centered with `left = CX-CW/2, top = CY-CH/2`, and the fan handle position moves with CH. After changing sizes, check that the end cards stay inside the safe margin (at camera 0.88 the outermost card corner is about 100px from the frame edge).
- The card faces are hand-built template cover placeholders (generated cover image + title + mono meta); in production replace them with real page slices. The covers use only light tints of cobalt / teal / ink, and only the center card uses solid cobalt; real material should also keep one "hero" card.
- The camera pulls back to 0.88 during the fan-out (64 to 106f) to keep both end cards in frame. To connect the next shot, cut after the pulled card settles (about 120f); do not let the fan sit idle too long.

## Reference implementation
demos/ui-entrance/card-stack/
(CardStack.tsx)
