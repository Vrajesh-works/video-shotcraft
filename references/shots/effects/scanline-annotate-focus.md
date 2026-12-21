---
name: scanline-annotate-focus
summary: a scan line sweeps at constant speed from top to bottom over an already-existing page; whichever block's lower edge it crosses, that block is snapped to by four corner viewfinder brackets springing in from outside (one overshoot), after which a machine label typed out character by character is pasted on, while the status row at the top counts in sync 00/06 -> 06/06
Use for: analysis shots of "the AI is reading your page / brand"; teardown introductions of design systems / brand guidelines; self-explanation sections of product capabilities
duration: about 5s (150f@30fps)
energy: medium (mechanically calm, with the rhythm driven by the constant-speed scan line and the annotations as beat points)
---

## Intent
Make the abstract act of "analysis" a visible chain of cause and effect: wherever the scan line goes, that block is framed and named. The viewer reads "the machine's line of sight", so the scan line must be constant speed and the annotation must strictly lag the scan line's passage: **scan first, then snap the frame**; once the order is confused it becomes a pre-choreographed animation.

## Motion core
- Two colors strictly divided in labor: the **brand color** (demo: terracotta `#C4552D`) only inside the page content, and the **machine color** (cobalt blue `#2B4FD8`) only for the scan line / corner marks / labels / status row: the viewer can tell at a glance "the page itself" from "the machine's line of sight"
- The page (demo: the vmotion website: shot-engraving mark + wordmark, H1, sample film cover, CTA, color swatches) sits in a 1560×840 browser window (two layers of soft shadow), with the status row above the window; the camera pushes in very slowly 1.000 -> 1.035 throughout
- The scan line runs **strictly at constant speed** over 6 -> 80f through the window y −20 -> 860: a 3px light core + a 140px fading light blue wash behind it and an 18px dot-matrix afterglow; on both sides of the window frame a triangular marker slides with the line, and the left one reads out the current `Y 0412`
- Trigger frames are computed backwards from the bbox: `ft = frameAtY(y + h)` (the frame the scan line crosses the bbox **lower edge**), sorted by lower edge and clamped to a minimum spacing of 4f; the demo measured LOGO 19f · NAV 23f · H1 48f · CTA 68f · HERO 72f · PALETTE 77f
- Viewfinder: four L corners (3.5px round caps) close in from 76px outside to the bbox with `spring(damping 15, stiffness 210)` (one visible overshoot, going slightly inside the bbox and then back); the arm length steps from 40 -> 26px 3f later (following); from `ft+3→+6` a cobalt focus flash inside the box (fill 0.075 + 2px inner stroke), falling off over `+6→+18`
- The label appears at `ft+5`: a design-tool-style small tag with a cobalt background and white text (height 50, 32px monospaced, category 750 bright / detail 500 · 78% white), the text typed at ~2.2 characters per frame, the tag width growing with the text length (right edge slightly ahead) + a white block cursor, rising 8px -> 0
- The status row counts the number already triggered in real time, `SIGNALS 0n / 06` + a scan progress bar; 8f after the last block triggers it switches to `BRAND READ` (turning machine color), and the ~60f hold after that is a complete poster

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Scan line | 74f constant speed, window y −20 -> 860 | **Zero easing**: adding an ease reads as "someone dragging a progress bar"; under 60f the labels cannot finish typing and pile up |
| Trigger conversion | ft = SCAN0 + (y+h−Y0)/(Y1−Y0)·(SCAN1−SCAN0) | To change the scan window only change the four constants SCAN0/SCAN1/Y0/Y1, and the triggers follow automatically |
| Minimum spacing | prev + 4f | LOGO / NAV in the same row would pop on the same frame; only after clamping can they be read one by one |
| Viewfinder closing | expand outward 76px -> 0, spring damping 15 | Expand by pixels rather than scaling by ratio: targets of any size close in by the same amount; an expansion under 40px does not show the "aiming" action |
| Corner marks | arm length 40 -> 26px, stroke 3.5px | An arm longer than 1/3 of the target's short side becomes a full border and loses the "viewfinder" semantics |
| Focus flash | fill peak 0.075 | Above 0.12 on a light base it becomes a gray box and reads as "selection highlight" rather than focus confirmation |
| Label | from ft+5, ~2.2 characters per frame, 32px monospaced | The 5f lag is the cause and effect of "the frame is steady and only then named"; drawing the tag to full width at once and then typing reveals an empty blue bar |
| Counter row | counted in real time from fired, 30px monospaced | A count hard-wired to the timeline stops matching as soon as a bbox changes; it must be counted in real time |

## Known pitfalls
- **The scan line trigger moments are strongly bound to the target bbox**: after changing the page content, re-measure the targets' `x/y/w/h`; the bbox is measured by hand (elements are not auto-measured), with about 12-16px of margin
- Label placement is a choice of four (`right / above / below / belowRight`), with width estimated by monospaced character count `CHAR_W = 0.6em`; when a word gets longer, first check that it does not press on an adjacent module or poke out of the window: labels for wide targets like H1 go above, and for a target in the top right the label is right-aligned below
- On a light-field page the scan line and corner marks should use a dark, saturated machine color; a light glow line is almost invisible on a light base
- Division of labor with `scanline-assemble-flyin`: that card is "assemble when scanned" (the page goes from empty to full), while this card is "annotate when scanned" (the page already exists and only analysis is done)

## Reference implementation
demos/effects/scanline-annotate-focus/
(ScanlineAnnotateFocus.tsx)
