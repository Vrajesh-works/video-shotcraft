---
name: integration-hub-map
summary: The old page flips 180 degrees in one fast turn (the side edge flashes bright for an instant) and lands as the new hub page. Five integration app icons pop in on the same frame, then five rainbow light pipes connect on the same frame, and delivery pulses keep flowing inside the pipes: "turn to a new page, and the whole ecosystem plugs in together".
use_when: Integration / ecosystem capability segments (one product connects everything); version-refresh narratives (the old page turns into the new page); feature climaxes with a dark neon tone
duration: Wind-up about 0.5s + fast flip about 1.2s + two beats of icons appearing together then pipes connecting together about 0.7s + delivery breathing at least 1.5s; whole segment 4.5-5s
energy: medium-high (the flip is the burst, the delivery section is the afterglow)
tags: effects
---

## Intent
The flip means "changing era": the old document page turns a full 180 degrees to get the new hub page. It must be a complete flip and not a partial angle (precedent), and the flip motion is **a fast turn with a decelerating tail**, done in one breath with no pause between segments (the "constant speed" precedent: when the user says constant speed they mean no pauses, not literally linear; a version with a pause at 90 degrees on the side edge was rejected). At the side-edge moment it only "flashes once" (a 1-3f pulse; a long glow plateau was rejected). The connection is a **two-beat structure**: five icons pop in on the same frame (first beat), then five pipes start drawing and connect on the same frame (second beat). Only together does it read as "the ecosystem arrives all at once"; connecting one by one in a stagger reads as negotiating one by one (rejected in two rounds). Once connected, bright pulses cycle inside the pipes in the icon-to-hub direction, and the "feeling of delivery" is the life of the end state.

## Motion core
- Flip: rotateY 0 to 180 degrees, 35f, Easing.out(cubic) (80% of the angle done in the first 41% of the time, then a long decelerating soft landing), a double-sided card (front the old page, back the new page).
- Side-edge flash: at about 90 degrees, a 2f pulse bloom (0 to 1 to 0.25 to 0, back to zero within 4f).
- Two-beat connection: the five icons pop in on the same frame tIcon (flip settles + 3f); at +10f the five pipes start drawing on the same frame tPipe, growing together in 9f and fully lit.
- Delivery pulse: bright dashes in the light pipes cycle in the icon-to-hub direction (speed about 4.6px/f, phases offset per pipe), and once everything is connected the hub page breathes lightly.
- Background: a dark purple base with noise, with neon rectangles surfacing to set the scene.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Flip duration | 35f (it was 70f and was rejected with "twice as fast") | Under 24f the double-sided card does not read; decelerating tail: about 60% of the time covers 20% of the angle |
| Flip curve | ease-out, monotone, no pauses | Pauses or segments at the side edge were rejected; strict linear with a hard start and stop was also rejected: fast turn, slow tail |
| Side-edge flash | 2f pulse, back to zero in 4f | A long glow plateau was rejected with "just flash once" |
| Connection rhythm | Two beats: icons on the same frame, then +10f pipes on the same frame | Staggered one-by-one connection was rejected in two rounds with "appear at the same time, then connect at the same time"; a gap under 6f between the two beats reads as one beat |
| Pipe growth | 9f growing together | The 18f version is slow; pipes differ in length but arrive on the same frame (normalized by each one's len) |
| Delivery pulse | About 4.6px/f cycling, phases offset | A static connector line means no "feeling of delivery" (precedent); the same phase reads as flickering |

## Known pitfalls
- The demo passed tuning on grayscale / placeholder material; the parameters are a starting point, not final for production, and on first real use must be re-verified with real material.
- The full chain of timing precedents is on record: staggered connection rejected twice, then pipes together with staggered icons rejected, then the two-beat structure passed. "At the same time" is the rhythmic identity of this card.
- Division of labor with glow-flyline-moves: that card is the lighting show of the flylines themselves; this card is the narrative structure of flip + two-beat connection + delivery, and the light pipes are just an element.
- Division of labor with canvas-materialize-moves: that card is canvas elements becoming solid; the core of this card is the generational meaning of "the old page turns into the new page".
- Double-sided card implementation: a horizontal or vertical line has bbox=0, which breaks SVG filters / gradients (the precedent of three pipes vanishing). Pipe gradients use userSpaceOnUse, defined separately for each pipe.

## Reference implementation
demos/ui-entrance/integration-hub-map/
(IntegrationHubMap.tsx)
Original film source: clickup-30.mp4
