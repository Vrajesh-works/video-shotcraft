---
name: title-demote-to-label
summary: Two styles of demoting a big title into a section label. A: the big title develops at center, holds a beat, then continuously shrinks to 0.3x and translates to the top-left corner to land as a small section label, with the content area growing beneath it; B: the same routine but at entrance a text-selection highlight block sweeps in and is then removed
use_when: Chapter openers (the title is the protagonist first, then yields to the content); section handoffs in tutorial / feature demo videos; style B gives "text / editing" products an identity hint
duration: A ~3.7s (112f) / B ~4.5s (134f); the demo plays the two styles in sequence for 246f
energy: low-medium (a layout transformation type, an atmosphere shot)
tags: transition
---

## Intent
The ordinary fate of a chapter title is "appear -> disappear -> content enters", with the title and content not knowing each other.
This card makes the title **demote without leaving**: a big centered word holds a beat to declare the topic, then one continuous
tween shrinks it to 0.3x and flies it to the top-left corner, landing as this section's column label. It is still on screen,
only changed from protagonist to door plate. The viewer gets free spatial memory: that big word a moment ago is
the small word in the top left now, and this section is about it. The content skeleton starts
growing while the demotion is still in progress, with zero gap in the handoff.

## Motion core
- The demotion is a **single continuous tween**, 26f asymmetric in-out (bezier(0.6,0,0.18,1): decisive start, very soft landing):
  scale 1 -> 0.22 (220px title -> ~48px label) + position (960,540) -> (216,196) on the same curve; split into two segments (shrink first then fly) it reads as two actions
- transform-origin left-middle; the centering correction translate(-50%) goes to zero in sync with the tween
  (`translate(${-(1-dem)*50}%, -50%)`): without going to zero the end point is off by half a width
- Entrance develop: the title rises letter by letter from below the mask line (rise, 16f per letter, 1.6f stagger), the vermilion period pops out 10f later with overshoot;
  the mono eyebrow "CHAPTER 01" letter spacing tightens from wide. After developing it must hold >=18f before demoting (demo 20f, with a 1.5% very slow push-in during it):
  if it shrinks before holding, the declaration beat is eaten. The eyebrow fades out 6f along with takeoff, and before landing the label prefix "01 /" wipes in from the left to take over
- Content grows staggered (the demo is a vmotion storyboard workbench page, the two section titles taking the brand phrase "Frame." "Craft."; A = 60px lead + three cards (shot recipe card / user review / beat-sync beat);
  B = 58px storyboard script + an in-sentence selection -> connecting line -> a side note matching a shot card): each block's crop is uncovered from the left (width 0.3 -> 1, the text not squashed) + moves up 30px fading in,
  staggered dense first then sparse; the growth starts when the demotion is 12f in, with the title still flying and the content already growing: this overlap is the source of "no gap in the handoff".
  A full-width divider line is drawn a few frames later, so it does not grow on the same frame in the title's flight path
- B style selection highlight: left edge / width two percentages tweened separately: when sweeping in the width goes 0 -> 100%
  (covering, 10f), and on removal the left edge goes 0 -> 100% (stepping aside from the left, 8f); the demotion starts only after the highlight is fully removed
- The demotion flight gets directional motion blur by per-position difference speed (0 at rest); the B style selection uses the accent color at 20% transparency + an insertion cursor following the right edge
- No more white flash when playing the two styles in sequence: they share one stage, A's content moves up with ease-in for 12f to exit -> B's big title develops in place;
  before B's demotion A's label moves up one row, shrinks to 0.7 and turns gray as "previous section", and B's label lands in the same slot (the approach for multi-section use without stacking)
  (the demo exports `TITLE_DEMOTE_TO_LABEL_DURATION` = 246f, look = paper)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Demotion tween | 26f asymmetric in-out, scale -> 0.22 (landing at ~48px) | <14f reads as the title being flicked away; an end point >0.45 makes the label too big and presses on the content; a label <40px is unreadable |
| Hold beat | >=18f still after developing | Skip this beat and the title runs off before the viewer has read it, making the demotion pointless |
| Content stagger | Dense first then sparse, blocks 18-22f, width 0.3 -> 1 | All growing at the same time reads as a page refresh rather than "growth" |
| Growth start | +12f after the demotion starts | Waiting until the title is fully in place before growing leaves an 8f cold gap |
| Selection highlight | sweep in 10f / hold 10f / remove 8f, accent color 20% transparent | A highlight hold <5f reads as a flicker bug; demoting without removing it cleanly makes the color block fly along and look dirty |
| Two-section handoff | Old content exits in 12f moving up; old label moves up one row and turns gray in 16f | If the old label does not make way, the new label lands on top of it = a label graveyard |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- Division of labor with the scene-locking technique "title pinned into 3D space and distorted with the camera perspective" (retired)
  (a spatial type): this card is a continuous demotion of 2D layout hierarchy (a layout type): for "the title lives in the
  product space" use that card, for "the title becomes a column name" use this card, and choose one per video
- Nothing else may move on the demotion path: the title's flight is the only focus of the whole screen, and the skeleton growth
  below its landing point does not upstage it (staggered start), but pop-ups / cursors entering on the same frame certainly upstage it
- In multi-section use (one demotion per section) the top-left label must **wrap to a new row and not stack**: the new label lands
  while the old label moves up to make way, otherwise from the second section on the top left becomes a label graveyard
- The B style selection highlight is a product hint that "the text can be selected"; for products that are not editors / documents
  it is semantically idle, so do not add it just for looks
- The title copy should be <=3 words: after demoting to 0.3x it still has to serve as a readable label, and a long sentence once shrunk is just a gray line

## Reference implementation
demos/typography/title-demote-to-label/
(TitleDemoteToLabel.tsx)
Original source: perplexity-promo 16-18.5s; the B style variant comes from framer text-selection-title
