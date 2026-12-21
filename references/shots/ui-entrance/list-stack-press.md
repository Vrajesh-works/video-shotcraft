---
name: list-stack-press
summary: List cards fly up from the bottom of the frame one by one and pile up. Each landing presses and rebounds the whole pile, and a counter ticks up one notch in sync.
use_when: "Something new every day" shots such as feeds / radar / inboxes; asset lists that emphasize continuous accumulation
duration: about 3s (18-88f)
energy: medium
---

## Intent
"A stack has weight": each time a new card lands, the pile already settled is pressed down and rebounds, and the viewer reads from the physical feedback that "this was really piled up". The counter ticking up in sync pins down the sense of quantity.

## Motion core
- **Anticipation (Disney principle 2)**: before the first card rises in, give one section-level beat of anticipation: the counter lights up 4-6f ahead of the first card, resetting to zero / shrinking slightly scale(0.96) to 1, leading the eye to the stack area before the first card enters. Done once at section level, not added per card.
- Cards rise in from below the frame, tilting slightly in alternation and then leveling out, piling up one by one at an even beat.
- Each arrival presses the whole pile down 6px and rebounds in 8f (the stackPress pulse, which is principle 5's follow-through: the new card's kinetic energy passes to the pile and then dissipates through cushioning, and this one stroke is the source of "weight").
- After landing, things finish in drag hierarchy order (principle 5): the card body stops first, the pile rebounds next, and the highlight bar grows last (2-4f later). All three on the same frame reads as a texture swap.
- At the end one glaze sweep of light passes over the whole pile.
- A screen-space DigitRoll counter rolls one notch per landed card; the camera follows the pile downward.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Beat | CUES=[18,30,42,54,66] (12f even spacing), each card flies for 22f, bezier(0.45,0.05,0.25,1.12) with end overshoot | A small number of cards (5) can use even spacing; only a large batch entrance needs increasing acceleration (compare deck-deal's R2) |
| Entrance | Rises 600px from below, alternating +-2 degree tilt leveling out, scale 1.06 to 1 | Alternating tilt breaks symmetry; same-direction tilt reads as copy and paste |
| Stack press | When the next card arrives the whole pile presses 6px and rebounds in 8f (pulse [cue,cue+4,cue+8] to [0,6,0]) | This is the key stroke of "weight"; cut it and the stack becomes simple layout |
| Shadow | Two softShadow layers change with height off the ground: in the air elevation about 56, settled 3 (hugging the ground more when pressed); the flight section adds vertical motion blur by speed | The shadow converges with height, the same language as deck-deal / spotlight |
| Linked highlight | 2-4f after landing, on the project name line (measured on the screenshot, y156-176 inside the card) an accent-colored highlighter underlay of the same width as the project name grows (amber in the template film), multiply-blended under the text (7f growth + 5f fade); the last card is only about 12f from the cut point, so compress to 5f growth + 4f fade | The highlight is a secondary action (principles 5/8): it follows after the main action (landing press) and does not compete on the same frame; the beat of the final element is compressed by the remaining frame budget and must not copy the earlier ones |
| glaze sweep | 360px wide, rotate 14 degrees, mixBlendMode soft-light, after the last card settles it sweeps from -500 to 2300 over frames 74 to 87, clipped inside each card's rounded corners | The sweep happens only once in the whole shot, sweeping the pile and not each card (Q4) |
| Counter (digit-roll technique) | A continuous odometer position pos: each card landing advances pos 1 notch along the digit strip, each notch rolls to rest in 8f, bezier(0.25,0.8,0.25,1); roll amount = pos*lineH, scrolling down continuously along a doubled 0-9 strip | A counter out of sync with the landing breaks the illusion immediately; **a single notch roll must be shorter than the card spacing (12f), and the last notch must settle before the shot ends**: a pattern that remounts with count as the key rolls from 0 for 22f each time, and at a 12f beat the previous roll never finishes and the last frame stops at 4 (PR #40 precedent); the digit strip is doubled and concatenated with overflow hidden + tabular-nums (without tabular it jitters horizontally) |
| Camera | zoom 1.35 to 0.86 as one continuous curve following the pile downward (fed frame by frame to PageCam2D, avoiding zero velocity at segmented keyframes) | Head-on camera position (see known pitfalls); the camera only follows vertically |

## Sound
Do not give each landing a long sound; the count settle pins click-camera (pinned at f648 in the template film) and the section entry pins transition-soft (f623). If you add pop per card, follow S2's three tricks against machine-gun feel.

## Known pitfalls
- Stack / list information shots must be head-on (Q6): when the whole film was tilted, this shot was rolled back to head-on on its own. Verify stylized camera positions shot by shot, not globally.
- A per-card glint highlight sweep was rejected twice (Q4); a static accent-colored underlay bar is enough for the highlight, and the motion goes to the press and rebound.
- It is the same action vocabulary as history-list-stack (the tail section of the document-typewriter-reveal card): the same technique is the protagonist only once per film (P4), and when both are used, one must be demoted to a supporting role.
- The anticipation / drag hierarchy parameters are borrowed from Disney's 12 principles (the distilled version built into the pixel2motion skill), not user precedent: a default recommendation, not a rule. When it conflicts with precedent, precedent wins.
- The anticipation amplitude must clear the naked-eye threshold (deck-deal precedent 2026-07-09: a small amplitude was entirely unnoticed by the user, and only 12x passed). After rendering, self-check "can you see the wind-up without stepping frame by frame".

## Reference implementation
demos/ui-entrance/list-stack-press/ListStackPress.tsx (originally template/src/aifl/live/ScenePapers.tsx)
