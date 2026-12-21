---
name: brand-ink-open
summary: Ink-line crosshair drawn -> wordmark pressed in letter by letter -> typewriter subtitle -> a full second of stillness, then floats up and dissolves.
use_when: Brand openers; any title sequence that "establishes the name first, then enters the product"
duration: about 2.8s (83f)
energy: Low (a starting position, leaving room to climb for the shots that follow)
tags: typography
---

## Intent
The first beat gives the brand its memory anchor: before any product picture appears, viewers see the name clearly and remember it. Quiet, paper-and-ink texture, with one complete moment of stillness.

## Motion core
- An SVG crosshair stroke is drawn on (pathLength dashoffset), vertical first and then horizontal, and fades out once drawn
- The wordmark is letterpressed letter by letter: scale presses from large down to 1 + blur->0, with an accent-color (amber in the template piece) glint stroke flashing across under the letters
- The kicker subtitle appears character by character like a typewriter, with an accent-color block cursor blinking periodically
- The lockup is held completely still for a full 1 second, then floats up as a whole + shrinks + fades out, handing off to the dashboard

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Crosshair draw | vertical line 0->9f, horizontal line 8->18f, fade out 24->34f | It must fade out once drawn; a lingering crosshair fights the wordmark for focus |
| Wordmark per letter | letter i delay=10+i·3, 12f; scale 1.6->1 (origin center bottom) + blur 6px->0 | "opacity + displacement/scale + blur->0" is the standard entrance triple used across the piece; without the blur it looks hard |
| kicker typewriter | 0.7f/character (starts at 28, finishes ~43.4), cursor blinks on a 2f period, stops blinking at 74f | 0.7f/character only suits small decorative text; interactive body typing needs 3f/character (compare type-and-filter, which the user had reworked for being too fast) |
| Brand hold | frames 46->76, exactly 1 second | Hard floor: the user named it in two rounds, "extend the dwell after it appears by 1 second" (R1); shorter than 1s will be reworked |
| Exit | 7f float up 40px + shrink 12% + fade out | The exit is faster than the entrance, since viewers have finished reading and dragging it out deflates the energy |

## Sound
The brand landing is pinned to transition-soft (pinned at f12 in the template piece), and the brand->dashboard camera move is pinned to whoosh-fast (f78). SFX are pinned beat by beat on frames and managed in a declarative table (S2); the timbre uses cinematic vocabulary, not game-UI taps (S1).

## Known pitfalls
- The hold should be given to the moment the wordmark lands, not to an ordinary text card/content card (R1). The hold was once wrongly added to an ordinary content card and quickly rolled back; for feedback with an ambiguous referent like "dwell", confirm the target before acting (P3)
- The opener must start at low energy: the energy curve of the whole piece is low open -> mid-section build -> outro peak, and showing off in the opener crushes the later climb (compare the energy-curve requirement in Q8)

## Reference implementation
demos/typography/brand-ink-open/BrandInkOpen.tsx (originally the frames 0-83 segment of template/src/aifl/live/SceneOpen.tsx)
