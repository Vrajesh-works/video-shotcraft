---
name: blur-slide
summary: The title enters word by word, with y 0.38em -> 0 + blur 18 -> 0 + opacity 0 -> 1 all three channels converging in sync along the same ease-out, about 4f between words; the subtitle follows staggered before the title has finished
use_when: Almost any place a title / subtitle appear as a pair; hero copy of a product page, chapter subheads; the default text reveal that needs to be "professional but not upstaging"
duration: about 4.0s (120f@30fps)
energy: low (a one-off convergence, no peak, no loop)
---

## Intent
This is the **default solution** for text reveals: no spectacle, no mechanical feel, just
placing the words into position one by one, softly. Its professional feel comes entirely
from one thing: the three channels y, blur and opacity share the same progress `p` and the
same easing, so a word "floats out of a defocus" rather than "slides in with a fade on the
side". When a video already has other heavy techniques (scramble / roller), the title
should use this card and yield to the protagonist.

## Motion core
- Per-word progress `p = ramp(frame, start, dur, EASE.out)` (quint-out class), all three channels bound to the same p:
  `opacity = p`, `translateY = (1-p)*dy`, `blur = (1-p)*B`px (in the demo the letter-spacing tightening of the hero word also hangs on the same p)
- Main title (170px serif, two lines): the first line has 3 words starting at 10f, 4f between words, 22f per word; the second line first pauses 6f to breathe,
  "feel" 26f, the hero word "cinematic." starts with a 30f entrance window (settling last); `dy = 64`px, `B = 18`px
- Subtitle (46px sans-serif, 9 words): starts at 34f, 2.4f between words, 20f per word, `dy = 26`px, `B = 9`px
  (denser spacing, smaller displacement: **the hierarchy difference comes from amplitude, not from duration**)
- Staggered rather than queued: the subtitle starts at 34f while the title only finishes at 60f, so the two segments overlap by 26f.
  Queueing reads as two beats, overlap reads as one sentence
- Split by word, not by character: after `text.split(' ')` each word is one span, and `line` uses `gap:0.32em`
  to hold the word spacing (not relying on spaces). Per-character entrance is too fragmented, word level has the feel of "being spoken"
- Demo layout: paper look (warm white paper + ink + vermilion), a magazine masthead (vmotion wordmark) / footer hairline frames it as one page, a vermilion all-caps eyebrow ->
  170px serif main title (hero word italic vermilion) -> 46px sans-serif subtitle, left-aligned on a 168px grid; in the background a 5% ink-colored
  760px issue number drifts slowly the opposite way for parallax; the text layer pushes in very slowly 1 -> 1.03 throughout (smooth), and the footer hairline draws from 72f to close the hold segment

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Word stagger | main 4f / sub 2.4f | 3-4f is the sweet spot for "word by word"; <2f the whole line enters together with no stagger, >8f viewers start counting words one by one |
| Per-word entrance window | main 22f (hero word 30f) / sub 20f, `EASE.out` | <10f reads as a hard pop; >30f every word is slowly floating and the whole sentence drags |
| y displacement | main 64px (~0.38em) / sub 26px | Unequal amplitude between main and sub is the source of hierarchy; <0.15em the displacement is imperceptible, >0.6em words fly in from off screen and it becomes a slide-in |
| blur channel | main `(1-p)*18`px / sub `(1-p)*9`px | This channel is the "professional feel"; delete it and it degrades into an ordinary fade-in with upward move; beyond ~12% of the font size the middle frames smear into color blocks |
| Main / sub stagger | main 10f-60f / sub 34f-80f | An overlap of ~26f is "one sentence"; push the subtitle start past the end of the title and it reads as two beats |
| Font size and weight | 170px serif 400 vs 46px sans-serif 400 | Only a difference of 2x or more gives a main / sub relationship; at equal weight, tell them apart by font family; a 600+ weight on the subtitle fights the main title |
| Ending hold | subtitle finishes at 80f, the tail is about 40f (only the very slow push-in and the footer finish remain) | At <8f of stillness the viewer has not finished reading before the cut |

## Known pitfalls
- The demo was tuned on placeholder copy. The parameters are a tuning starting point, not a
  production-final setting. The first real use must be re-verified against real assets
- **The placeholder copy is main 5 words (two lines) / sub 9 words, so when swapping in project copy keep the word count close**: total stagger length
  = `gap * word count`; if the word count doubles the last word's start shifts back by double, and its entrance gets squeezed into the ending hold
  (over 8 words the gap should be reduced to 2-2.5f in sync)
- The three channels must share the same `p`: writing three separate easings (even with the same curve) produces
  a mismatch of "displacement arrived but still blurry", and the soft feel immediately falls apart
- Word-level splitting for Chinese copy must be cut by hand: `split(' ')` on Chinese yields one whole block,
  so segment it semantically into 3-5 spans yourself, and do not degrade into per-character
- Each line is an absolutely positioned `flex` row (left-aligned on a 168px grid), word spacing from `gap` rather than spaces;
  when changing copy keep the first line under ~1450px wide (170px serif is about 17 characters), otherwise it collides with the issue number background on the right
- This is the **low-energy default card**: it has a different function from the scramble / roller in this category, and the two can
  and should coexist in one video (use heavy techniques for the protagonist and this card for all other titles)

## Reference implementation
demos/typography/blur-slide/
(BlurSlide.tsx)
