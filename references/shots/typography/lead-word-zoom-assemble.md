---
name: lead-word-zoom-assemble
summary: The lead word occupies the center of the frame at 2.3x font size and keeps pushing in 6% during the hold, then one curve simultaneously completes "shrink back to final font size" and "whole line slides left into place"; the following words are each pushed in from 0.5em to the right of their slots. The pivot is pinned horizontally at the lead word's center and vertically at the baseline (measured at mount); in the same time window as the whole line moving up the sub line floats out, and after a beat of stillness the whole scene crash-zooms in with defocus as the handoff
use_when: An Introducing title card for a brand / product name; the second shot of a launch-event style opening; a one-sentence claim that needs "first let one word fill the frame, then complete the whole sentence"
duration: about 2.8s (84f@30fps; sentence assembly completes at f36, move up and sub line f32-46, still 26f, final 12f crash)
energy: medium-high (a full-frame big word from the start, but only one motion in the whole piece, with no secondary impact)
tags: opening
---

## Intent
The commonest mistake of a title card is "the whole sentence fading in together": the viewer receives 5 words at once and remembers none. This card makes the
reading order a **physical order**: only one word is given first, and it is so big it fills the frame and keeps pushing toward the viewer, so the viewer
is forced to read it first; then this word retreats to its own size and position within the sentence, and the whole sentence grows around it. By the time it settles the viewer
has already read the main word twice.

The real crux of the feel is not the scale curve but the **pivot**. The lead word travels from "dead center of the frame" to "the position of the third character in the line".
If the pivot is the line box center, the scaling and the left slide each pull the text to opposite sides, and in the last few frames the baseline jitter is visible to the naked eye.
Pin `transform-origin` horizontally at the lead word's center and vertically at the baseline, keep these two points fixed throughout, and the whole line just
"shrinks" without any drift.

## Motion core
- **Two scale segments summed into one scale**:
  `scale = interpolate(f, [0,12], [2.3, 2.3*1.06], PUSH_EASE)
         + interpolate(f, [12,24], [0, 1-2.3*1.06], ZOOM_EASE)`.
  The first segment is the push-in during the hold (`cubic-bezier(.25,1,.5,1)`, decelerating and then hanging at the peak), the second is the shrink back
  (decreasing all the way from the peak to final font size 1). Written as a sum rather than a segmented branch, there is no speed discontinuity between the two segments
- **The shrink and the left slide share ZOOM_EASE** (`cubic-bezier(.5,0,.05,1)`, heavy ease-in-out, zero rebound):
  `translate = interpolate(f, [12,36], [slideDistance, 0], ZOOM_EASE)`. The two actions must read as
  **one** motion; on separate curves they read as two beats, "shrink first, then slide away"
- **Where the eccentric offset comes from**: `slideDistance = lineWidth * (0.5 - leadRatio)`, with `leadRatio` =
  the lead word's center as a fraction of the whole line. For the lead word to stop at dead center of the frame, the whole line must first be offset to the right by this much
- **Measured pivot**: at mount `delayRender` suspends rendering and three values are measured: the whole line `offsetWidth`,
  the lead word `offsetLeft + offsetWidth/2`, and the baseline. The baseline is read with a **zero-size inline-block ruler**
  (the `offsetTop` of `<span style={{display:'inline-block',width:0,height:0}}>` is the baseline),
  far more accurate than estimates like `lineHeight x 0.8`. After measuring, `continueRender`, and `transform-origin`
  is written as `${leadRatio*100}% ${baseline}px`
- **The following words are pushed in, not faded in**: word i (i>=1) starts at
  `pushStart = 12 + 6 + (i-1)*4`, with `translate` going `0.5em -> 0`
  (`cubic-bezier(.22,.8,.36,1)`, fast start, long landing), and opacity fades in just 2f. The fade-in must be extremely short,
  otherwise the words "emerge" instead of being "pushed into the slot"
- **The space between words must be placed outside the inline-block**. Trailing inside the word span it gets cropped by the line box,
  and after settling all the words stick together (a bug in the upstream original component, fixed here)
- **The three-beat ending of the scene layer**: f32-46 the whole line `translateY 0 -> -56px` (outCubic), the sub line in the **same time window**
  fades in + moves up 16px: the space freed by the upward move is filled by the sub line on the same frame, with no empty gap; f46-72 completely still for 26f;
  f72-83 the whole scene `scale 1 -> 1.2` + `blur 0 -> 9px` + `opacity 1 -> 0.45` (ease-in-quad), pushing in with defocus
  to hand off to the next shot
- **Texture (demo)**: the lead word enters with 8px -> 0 defocus within 6f; the shrink segment gives instantaneous defocus by scale speed (<=3.5px, zero once steady);
  the base is a low-contrast mesh of indigo key light + a touch of warm afterglow + grain + vignette
- **Accent word**: an exact match for one word takes the accent color (in the demo it is the brand name `vmotion`). The brand word's push-in landing already carries a
  highlight, so no second action is needed

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Lead word starting multiple | initialScale 2.3 | 2.3 makes the lead word overflow the frame horizontally just a little (reads as "too big to fit"); <1.8 is merely "slightly larger text" and the impact is gone |
| Push-in | pushScale 1.06, filling the 12f hold | 6% is the minimum perceptible amount for "still coming toward the viewer"; >1.15 reads as a reverse bounce at the shrink |
| hold | 12f | How long the lead word owns the frame; <8f the viewer cannot finish reading a long word, >20f the whole sentence's rhythm collapses |
| Shrink | 12f, ZOOM_EASE | Same curve as the left slide; giving the shrink its own faster curve makes the whole line "finish shrinking then slide", breaking into two beats |
| Left slide | assembleDuration 24f | Twice as long as the shrink: the font size has settled while the position is still moving, and this "gliding tail" is the source of the cinematic feel |
| Following word delay | wordDelay 6f (after the shrink starts) | Release the following words only once the lead word starts shrinking; on the same frame they crowd together and it is unclear who is moving |
| Word stagger | wordStagger 4f | 4f reads as "pushed in one after another"; 0 makes the whole tail enter together and goes back to "the whole sentence fading in" |
| Per-word push-in | wordDuration 12f, wordPush 0.5em | 0.5em is "just from outside the slot"; >1em reads as flying in from off screen, fighting the lead word's closing direction |
| Word fade-in | wordFade 2f | Deliberately extremely short. >6f the words read as "emerging" and the mechanical feel of the push-in is lost |
| Font size / weight / letter spacing | 96px / 600 / -0.03em | The negative letter spacing keeps it from falling apart at 2.3x enlargement; large text with positive spacing reads as a "slogan banner" |
| Move up + sub line | f34-50, -56px, sub line in the same window | The two must share a window: moving up first and then bringing in the sub line adds an empty beat |
| Still | 22f | Readable time after settling; below 15f the viewer cannot read the sub line in time |
| crash | last 12f, scale -> 1.2, blur -> 9px | This is the **first half** of a transition, and its motivation must match the first frame of the next shot; looking "unfinished" when played alone is normal |

## Known pitfalls
- **A wrong pivot makes the baseline shake**. `transform-origin` must be the pair "lead word center % + baseline px".
  With the line box center (default `50% 50%`) the scaling and left slide pull against each other, and in the last few frames the baseline visibly jumps
- Do not estimate the baseline. Empirical values like `lineHeight x 0.8` are off by a few pixels across fonts, which becomes
  more than ten pixels of jitter after 2.3x enlargement. The `offsetTop` of the zero-size inline-block ruler is the only reliable reading
- During `delayRender` the whole line is `opacity: 0`, and it **must** be. Otherwise the first frame before the pivot is measured flashes
  a misplaced big word, which is one dirty frame in the finished video
- The layout is measured at mount, so **the result varies with the font in the rendering environment**: when cross-platform font fallbacks differ the whole line width
  drifts overall (and the lead word's fraction changes with it). If that bothers you, hard-code the three measured values as constants
- `scale` / `translate` use independent CSS properties (not the `transform` shorthand). Mixing them makes one
  overwrite the other; to merge into `transform` you must guarantee the `translate -> scale` order yourself
- A space between words placed inside the word span gets cropped by the line box (see above). The bug is not obvious at small font sizes, but at 96px
  all the words visibly stick together
- The lead word must be a **short word**. About 10 characters like "Introducing" is just right; with a lead word over 14 characters the 2.3x
  enlargement overflows both sides of the frame, and the viewer cannot read the end of the word
- Give the accent color to only one word. If two words are colored the viewer does not know which to remember, and the highlight of the push-in landing becomes
  a "colored title", wiping out the meaning of the action
- The final crash is the first half of a transition, not an ending. Used alone as an end card it looks "cut off": for an ending replace the
  crash with a still hold or a fade-out

## Reference implementation
demos/typography/lead-word-zoom-assemble/
(LeadWordZoomAssemble.tsx)
