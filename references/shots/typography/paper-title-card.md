---
name: paper-title-card
summary: A sentence is stamped onto paper word by word, one word is marked in an accent-color italic, and a short dash closes it
use_when: Chapter transitions / value proposition title cards; a lead-in card before an important feature appears; a breathing spot for the whole video
duration: 1.7-1.8s (50-55f)
energy: low (a breathing spot separating two high-energy shots)
tags: transition, rhythm
---

## Intent
Give the viewer a one-sentence breather between two product pictures, saying clearly "what we are about to look at and what it is worth". The letterpress stamping texture makes the title card belong to the same world as the paper-and-ink style product pictures.

## Motion core
- A single sentence of copy enters word by word: scale pressed from large to 1 + blur -> 0 + opacity (the letterpress recipe); the demo copy is the vmotion slogan
  "Direct the film. / Let the agent shoot it." (accent word *shoot*), the word list can mark `br` to force a line break, with the two lines of similar length and no orphan word
- Exactly one key word per sentence: italic + accent color (amber in the template video)
- An accent-color short underline closes with scaleX 0 -> 1
- At the tail the whole card fades out as the handoff; a mono small sub line + DigitRoll number can be attached

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Per-word entrance | word i delay = 4 + i*4, 9f, bezier(0.2,0.75,0.3,1); scale 1.28 -> 1 + blur 7px -> 0 + opacity | A scale start of 1.28 is the sweet spot for the "stamping" read; compare the dark-field version TitleCard which uses a 40px upward move + blur 10, the same recipe in light and dark versions |
| Key word | italic + accent color oklch(52% 0.115 65), exactly one accent per sentence | Two accents equals no accent; pick a feature name / benefit word as the key word (C2) |
| Underline | 16 -> 34f scaleX 0 -> 1, 220x6px accent color | The underline is a closing signal, and its appearance foreshadows that the card is nearly over |
| Duration | All 4 title cards in the video are 50-55f (~1.8s) | Title card duration is standardized: the time it takes a viewer to read a sentence; longer drags the rhythm and shorter cannot be read through |
| Layout | Font size 116 / serif; paper base oklch(97.5% 0.008 82) + a central warm radial light; 8f fade-out at the tail | The paper base + warm light in the same color family as the product pictures keep the title card from feeling like an ad break |
| Sub line | mono small text + DigitRoll (demo "12 shots rendered today"); for digit-roll parameters see the counter row in the list-stack-press card | A concrete number in the sub line is the most persuasive; the digit roll must settle before this card fades out (lesson learned): work the beat backward from this card's fade-out frame |

## Sound
Title card entrances are uniformly pinned to swoosh-quick (the four title cards in the template video are pinned at f220/565/725/885 with the same sound): same elements, same sound is a vocabulary discipline (S2); the title card itself has no landing accent, leaving the energy to the shots before and after.

## Known pitfalls
- Copy must be specific: with a product feature name + a concrete benefit, as abstract metaphor words were rewritten word by word by the user (C2: "one board" -> "one place to go", adding "Paper Radar"); after the picture is locked, rewrite the copy once more against the final shots (C1)
- A lead-in title card is needed before important features appear (C2 ruling: before a document shot add a lead-in sentence such as "Every project, linked to your weekly report"): a title card is not decoration but a chapter signpost

## Reference implementation
demos/typography/paper-title-card/PaperTitleCard.tsx (originally template/src/aifl/PaperTitleCard.tsx, parameterized: words/sub/subDigits can swap the copy)
