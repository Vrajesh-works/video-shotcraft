---
name: pill-slot-cycle
summary: In-sentence word slot cycling. The sentence stem is pinned and never moves, and a pill badge at the end of the sentence rolls one notch like a slot machine every ~0.7s (the old one flies up, accelerating and fading out, the new one slides in from below with blur); after N feature words in a row it lands as a complete sentence to close
use_when: The most elegant solution for "feature listing" copy (faster than a bullet list, more semantic than character-level rolling); a one-sentence selling point + a section with multiple verb phrases
duration: entrance 12f + 21f per beat x word count + close 14f + hold; 6 words about 6.7s (demo 200f, including a 48f complete-sentence hold)
energy: medium (a steady metronome, no peak)
---

## Intent
To list six features, a list needs six lines and fading in one by one takes six beats and fills the screen. The word slot cycle squeezes them
into **one slot of one sentence**: the stem "One skill to ___" (the demo is about vmotion: Storyboard it -> Capture the page ->
Move the camera -> Cut on the beat -> Design the sound -> Render the film) is the promise, each pill that rolls
through the slot is evidence, and finally the last pill flies away and "do it all." lands in place: the evidence
listing is finished and the conclusion is stamped. The structure has three acts built in: promise -> listing -> close. The crux is that the stem
**stays dead still**: the viewer's eyes are pinned on the slot throughout, and if the stem wobbles the listing feel falls apart.

## Motion core
- The stem is absolutely positioned and anchored at the left end: **flex centering cannot be used**, since changes in pill width
  would reflow the stem (a pitfall stepped on in the first round, now a ruling)
- Each beat is 21f (~0.7s), the position swap completes in the first 8f and the last 13f are still: the still segment is for the viewer to
  read the word, and a beat that cannot be read is as good as no change
- Entrance: translateY 120 -> 0 + blur 14 -> 4 -> 0, Easing.out(cubic);
  exit: translateY 0 -> -130 + blur 0 -> 10, Easing.in(cubic) flying out with acceleration:
  the new one decelerates into place and the old one accelerates away, with the sense of direction of "turning a page upward"
- Inside the slot an invisible placeholder pill (visibility hidden) holds the width, and the new and old ones are stacked absolutely positioned:
  the slot width changes naturally with the current word without jitter
- Closing beat: the last pill flies up (7f ease-in), and "do it all." lands from 90px below with
  Easing.back(1.4) overshoot: the only overshoot in the whole piece, reserved for the conclusion; after landing the whole line slowly centers with smooth 26f
  (during the listing the stem stays anchored left, and only moves after the concluding sentence is complete), and between "to do" the spacing goes back to ordinary word spacing

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Beat length | 21f per word, 5-7 words | <16f the phrase cannot be read through; >28f the metronome feel falls apart; at 8+ words viewers start counting |
| Swap window | first 8f of the beat | Stretched to 12f+ the old and new are on screen together too long and read as two pills fighting |
| Flight distance | in +120 / out -130px | <80px reads as an in-place flash swap; asymmetric in and out (out slightly farther) makes the exit more decisive |
| Motion blur | in <=14 / out <=12px vertical blur, computed from true speed (0 at rest); in rotateX -38 deg -> 0, out 0 -> 34 deg, turning pages around the drum | Without blur the swap reads as a hard pop; >20px the middle frames smear into color blocks |
| Close overshoot | Easing.back(1.4), 14f | >2 and the conclusion lands cartoonishly; with no overshoot the conclusion has no tier difference from the listing |
| Ending hold | Complete sentence still >=45f | This sentence is the purpose of the whole section, and without a hold the listing was in vain |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- This card is a whole-word-level pill cycle embedded in a live sentence (not a character / digit level mechanical roll): use this card only when the copy has the
  "stem + verb phrase" structure, and do not force it onto pure numbers / pure title words
- Division of labor with typewriter-moves: the typewriter is "building a sentence character by character", while this card is
  "swapping parts of an already built sentence": they can coexist in one video but do not use them back to back on the same sentence of copy
- Division of labor with type-rhythm-sync: that one has existing text change properties with the audio track (without swapping content),
  while this card swaps content: when tying to an audio track, just align this card's beat points to the drum hits, and do not stack font-weight pulses on top
- The pill phrase lengths must be close (the longest in the demo is "Capture the page" / "Design the sound"): a length difference >2x
  makes the slot width jump too hard and the sentence's center of mass swings side to side
- The closing sentence and the stem must have exactly the same font size and weight (the demo uses 96px/800 for both):
  if "do it all." is larger than the stem it reads as a new title rather than the completion of the sentence

## Reference implementation
demos/typography/pill-slot-cycle/
(PillSlotCycle.tsx)
Original source: notion-ai 4.5-8.5s
