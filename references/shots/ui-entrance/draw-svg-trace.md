---
name: draw-svg-trace
summary: Stroke-growth outlining. An ink line with a pen tip runs once around an element's outline to "draw" it, flashes black at the closing moment as a handoff, and the content fades in. The same routine can draw an underline under a title.
use_when: A single card / chart / title being called out as it enters; an element-level technique (page-level blueprint line drawing belongs to wall-reveal-moves variant B)
duration: 132f (teaser 10f + stroke 40f + black-flash handoff 16f + underline 18f + hold 40f, about 4.4s)
energy: medium
tags: typography
---

## Intent
"Drawn out" is the handiest entrance metaphor in the paper-and-ink aesthetic: the element neither flies in nor fades in, but is traced on the spot by an invisible pen. The library's wall-reveal-moves variant B already has a full-page blueprint version (full-screen wireframe drawn segment by segment plus region lighting), and this card is its **element-level close-up version**: one line, one subject, one closure, with a visible pen tip and a readable direction, suited to the moment of "next we talk about this" naming. The second use is title underline growth: the same routine in an 18f short version gives a key word a hand-drawn stroke of emphasis, naturally in the same family as the marker aesthetic token.

## Motion core
- **No perimeter measuring**: set `pathLength={1}` on the SVG rect/path, strokeDasharray="1", dashoffset 1 to 0 (40f Easing.inOut(cubic)). No getTotalLength needed.
- **Pen tip**: stack three short tapering dashes on the same path (0.04/6.4px, 0.024/8px, 0.011/9.6px), with dashoffset = pen tip length - p, so it naturally runs at the front. Then add a solid nib positioned exactly by the rounded rectangle's arc length (with a drop shadow). Without a pen tip it is just "the border getting longer"; with one it is "someone drawing".
- Teaser: in 0-12f at the start, crop marks (print registration marks) grow from the four corners (staggered by 2f), over a layer of drafting-paper dot grid that is sharp at the center and fades toward the edges. There is a picture from frame 1, and the viewer first knows "something is about to be drawn here". At closing, the crop marks spring outward 22px and fade.
- Closing flash: at 50-52f the stroke jumps to pure black and thickens from 6 to 11px, then settles back over 52-58f with an out curve. On a white background it deepens and thickens without glow (precedent).
- Handoff: over 56-66f the stroke layer fades out and the element's own hairline border fades in. From 50f the card base takes ink and the card lifts off the ground (the shadow grows). Content goes from faint to solid and floats up top to bottom staggered by 3f, and bar charts grow from the baseline staggered by 1.5f. Closing means "drawn", and the content "gets colored" after it.
- Second use: at 74-92f a vermilion marker underline (a hand-drawn path with a slight curve, the pen tip following) is drawn under the key phrase "100%", and stays after finishing.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Stroke speed | One full loop in 40f (10 to 50f, inOut cubic, so the start and end breathe) | Under 28f it does not read as "being drawn", over 60f it reads as loading |
| Main line / pen tip | Main line 6px; pen tip three tapering segments, thickest 9.6px, nib r 7.5 | A pen tip no thicker than the main line disappears into it |
| Closing flash | 2f jump to black + thicken to 11px, 6f settle back | Without this hit, "done drawing" has no period |
| Subject size | 1120x660, corner radius 28 (stroke rx the same) | A subject about 58% of the frame width gives the stroke loop the weight of "a big thing was drawn"; stroke rx must equal the card's corner radius |
| Underline version | 18f out cubic one-way growth, 12px vermilion, path with +-5px hand-drawn curve, stays after drawing | Use on a single key word; two or more on one screen read as decorative lines |
| Ending | Hold 40f after the handoff completes (92 to 132f), with only a very slow 0.9% push-in | R1 |

## Known pitfalls
- The demo is tuned on a hand-built vmotion render report card (paper-and-ink look, "Cuts on the beat / 100%" + per-shot energy bars + logo wordmark signature); the parameters are a starting point, not final for production, and on first real use must be re-verified with real material.
- Same family as wall-reveal-moves variant B (full-page blueprint line drawing) and mutually exclusive: pick one per film; using both reads as announcing the same thing twice.
- The stroke path must match the element's real outline (same corner rx): if the line draws a 14px corner and the element has 8px, the shape mismatch shows at the moment of handoff.
- On real material, do not let the content fade in before the closing: if the content appears before the line finishes, the cause and effect of "drawing" breaks.
- Call out and draw one subject at a time; queuing several elements on one screen to each draw a loop reads as a loading animation.

## Reference implementation
demos/ui-entrance/draw-svg-trace/
(DrawSvgTrace.tsx)
