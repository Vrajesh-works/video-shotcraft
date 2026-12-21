---
name: row-embed
summary: Content rows descend from the air like cards, flatten via rotateX, and at the moment of embedding a seam of accent color lights up along the bottom edge.
use_when: Detail-page / list shots about "structured data growing into the page"; batch entrance of row-level content
duration: about 2s (12-68f)
energy: medium
---

## Intent
The rows of a detail page are not "displayed" but "grown in": each row descends from the air and fits precisely into the page layout, and the accent seam at the moment of embedding is the visual foley of a "click" snapping shut.

## Motion core
- Rows fly in from above one after another at a beat that gets faster and faster (the last stretch slams into the slot with speed + vertical motion blur), rotateX flattens from an upward tilt, and scale overshoots slightly before a press rebound.
- The row position is first covered by a patch of the page's real background color + a very faint dashed slot outline as a placeholder; after landing the patch disappears and lets the texture show through. The slot's contact shadow tightens and solidifies as the row approaches.
- At the embedding moment a 2px accent seam along the row's bottom edge spreads from the center to both sides and then fades out.
- The camera slowly tilts down and pushes in slightly at the same time, with the rain of rows and the camera move in parallel; the framing is filled by the page throughout.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Beat | cue = 12/22/31/39/46 (interval decreasing 10 to 7), flight 12f, the last row lands at 58f and the accent seam finishes at 66f, within the shot's 68f budget | Work out "when does the last row land" first, then set cue intervals: beat x row count must fit the budget (the same core arithmetic as the document-typewriter-reveal card) |
| Flight posture | `perspective(900px) translateY(-120*air) rotateX(16deg*air)`, progress easing bezier(.5,0,.8,.75) (still has speed at the end), scale 1.06 to 0.995 then a 4f press-bounce back to 1 | rotateX flattening is the key read of "embedding"; a purely vertical drop reads as a sticker |
| Flying body | backgroundImage takes the full-page screenshot, backgroundPosition with a negative offset crops out that row | Texture crops do not redraw the content (Q1); redrawn rows differ visibly from the page in font rendering |
| Empty-slot patch | The row position is first covered by a patch of the page's real background color #f9f6f1 (sampled pixel by pixel; too white reads as a whole white board) + a 20% dashed slot outline, disappearing 2f after landing | Without the patch the row baked into the texture shows through first, and the fly-in becomes a "ghost image" |
| Embed flash | A 2px accent seam on the bottom edge (feathered at both ends) spreads from the center to both sides in 5f (Easing.out cubic), fades out in 8f, with a 7px glow | The seam is only on the bottom edge and flashes only once; flashing on all four sides reads as a selection box |
| Camera | cy 500 to 740, zoom 1.12 to 1.25, slow tilt down + slight push over 68f | The camera move in parallel with the rain of rows creates the feel of "growing as you watch"; if the camera waits for the rows to finish before moving, the shot drags; at both start and end the page must fill the frame, and showing beyond the page top / bottom is a blank dead zone |

## Sound
The section entry pins transition-soft (pinned at f475 in the template film); rows landing do not get a sound each: with many rows at even intervals, a pop per row turns into machine-gun, so the accent seam on screen serves as "visual foley" (S2 reverse self-check).

## Known pitfalls
- The fly-in destination must be the real slot of the page layout, embedding on landing (Q9): it should be "flying in from the air, embedding into the dashboard"; hovering above without landing looks fake.
- Lights such as the accent seam must be clipped inside the rounded-corner boundary of the host element (Q4 precedent); light spilling past the rounded corners is a typical source of cheapness.

## Reference implementation
demos/ui-entrance/row-embed/RowEmbed.tsx (originally template/src/aifl/live/SceneDetail.tsx)
