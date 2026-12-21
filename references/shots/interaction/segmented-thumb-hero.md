---
name: segmented-thumb-hero
summary: The segmented-control thumb displacement as the star close-up. An oversized pill segmented control floats in on a spring, an outlined arrow cursor slides in from off-screen and presses, the white thumb slides to the other segment in 8f ease-out, and the instant it arrives a new icon pops out on a spring while the old icon retracts.
use_when: Announcement shots for "mode switch / pick one of two" features (the demo's vmotion Prompt->Film, Chat->Agent style); a close-up treatment where one UI micro-interaction carries a whole shot
duration: ~3.5s (demo 110f: float-in 18f + cursor 24f + click + slide 8f + icon pop + hold)
energy: Medium (micro-interaction close-up, refined rather than loud)
---

## Intent
When a product switches to a new mode, the usual treatment swaps out the whole interface. This card does the opposite: it blows the segmented
control up to 1080px wide for a close-up, and **the 8 frames of thumb displacement are themselves the narrative**:
"we went from A to B". There is no page context at all, the control is the stage. The causal chain is complete:
the cursor slides in (someone has arrived) -> press + ripple (a decision is made) -> the thumb slides (the world responds)
-> the new icon pops out (the new identity is established). All four beats are indispensable: without the cursor the UI is moving by itself,
and without the icon pop the switch has no reward.

## Motion core
- Control close-up size 1080x220, floating in from 200px below on a spring
  (spring damping 14 / stiffness 120), with the large shadow shrinking as it settles (24->12px)
- The cursor is an oversized outlined arrow (130px, white fill with ink outline): 24f Easing.out(cubic)
  sliding from off-screen at the lower right onto the target segment; press scale 1->0.86->1 (3f down, 4f back)
- **Thumb exactly 8f** Easing.out(cubic) (demo 52->60f), reproducing the source clip's feel;
  these 8f are the heartbeat of the whole shot, and every beat before and after serves them
- On arrival two actions start on the same frame: the new icon pops out with spring(damping 10, stiffness 220)
  overshoot; the old icon collapses with a 6f Easing.in and its width goes to zero in sync so the text reflows naturally
- Click ripple: a 3px accent-color thin ring spreads from the click point (the cursor tip) over 12f and fades out (Easing.out(quad)),
  and the ripple confirms that "the press happened"; a click without a ripple reads as the cursor just passing by

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Control size | 1080x220, thumb inset 16px | Shrunk below 600px wide it is no longer a close-up, and the thumb displacement carries no weight |
| Thumb duration | 8f Easing.out(cubic) | >14f reads as a slow-motion demo video; <5f reads as a teleport and the "slide" is gone |
| Cursor slide-in | 24f from off-screen, ease-out | Linear or <14f reads as the cursor being thrown in; the starting point must be off-screen |
| Press | scale 0.86 + ripple 12f | Sliding the thumb with no press breaks the causal chain and reads as autoplay |
| Icon pop | spring damping 10/stiffness 220 | damping <8 bounces three times and steals the thumb's scene; if the old icon does not retract the text is squeezed out of the control |
| Closing hold | new state at rest >=30f | Cutting away right after the switch means the "new mode" is not seen clearly |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Division of labor with cursor-flyover: that card is a cursor clicking and pushing in
  inside a full page (with context), this card shoots the control detached from the page as a background-free close-up. They can coexist in the same piece,
  but for one click do not shoot both the page version and the close-up version
- Collapse the icon by taking width to zero, not just scale: scale alone leaves an empty slot, the text does not reflow,
  and a "ghost gap" appears inside the control (in the demo width and scale are driven in sync)
- Use controls with three or more segments with caution: a thumb gliding across several segments in 8f is too fast to read the stop,
  and stretching it breaks the feel. This card is smoothest with "pick one of two"
- The ripple ring must sit above the thumb in zIndex, with its center locked to the click point: if it follows the thumb
  it becomes the thumb's trail and the meaning goes wrong
- When swapping in real assets: just replace the segment labels/icons with real feature names, but "the new segment's icon has an expression"
  (the demo's smiling clapperboard) is half of the sense of reward, and plain wireframe icons are noticeably flatter

## Reference implementation
demos/interaction/segmented-thumb-hero/
(SegmentedThumbHero.tsx)
Source clip: perplexity-promo 2.3-5s
