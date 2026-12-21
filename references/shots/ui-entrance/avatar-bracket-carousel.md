---
name: avatar-bracket-carousel
summary: A fill-in-the-blank "Your ___ agent" layout. Four corner focus brackets stay pinned inside the sentence while a queue of avatars rotates vertically through them on three springs. An avatar entering the brackets grows sharp, one leaving shrinks, fades and blurs by distance, the role label swaps in sync, and the brackets breathe 7% at each switch.
use_when: Listing capabilities of "one slot, many roles"; the core one-sentence shot for team, identity, preset or persona products
duration: about 5.2s (156f@30fps)
energy: medium (three evenly spaced switches act as a steady metronome; the bracket pulse is the only decorative move)
---

## Intent
"Our agent can be a director, an editor, an animator, a sound designer", laid out as four rows, is just a list. Squeezed into one slot of a single sentence, it becomes a promise plus four proofs: the sentence stays still and only the person in the slot changes. The four corner brackets are the key to this move. They do not take part in the rotation, but they pin the viewer's eye to that 92x92 box, so the four swaps read as "the same position" instead of "four avatars drifting past".

## Motion core
- The position value `pos` is the sum of three springs: `[0.24, 0.46, 0.68].forEach(s0 => pos += seg(t, s0, s0+0.14, k => E.spring(k, 0.25)))`. It is a continuous quantity, not an index jump, so at any moment you can compute how far each avatar is from the slot.
- Distance drives everything: `d = |k - pos|`, then `scale = max(0.5, 1-d*0.38)`, `opacity = max(0, 1-d*0.62)`, `blur = min(3, d*2.4)`, `translateY = (k-pos)*76`. All four properties come from one distance value, so entering and leaving stay in sync with no separate timing.
- The queue is stacked with absolute positioning on a 0x0 anchor at `slot` (`left:-29px, top:-29px` to self-center). Vertical movement is entirely `(k-pos)*STEP`; avatars outside the brackets are still rendered, just hidden by opacity and blur.
- The entrance is a second layer on top of the rotation: `el.style.opacity = op * seg(t, 0.02+k*0.03, 0.12+k*0.03)`. The four avatars are staggered by 0.03 and build the queue within the opening 0.15; after that this term is constantly 1 and the rotation takes over completely.
- The role labels run their own system but share `pos`: `opacity = max(0, 1-|k-pos|*2.2)`. The falloff slope of 2.2 is much steeper than the avatars' 0.62, so a label is fully gone beyond 0.45 slots of distance and two labels are never on screen together.
- Bracket breathing: `breath = Σ sin(seg(t, s0, s0+0.1) * π)`, take `min(1, breath)`, multiply by 0.07 and add to scale. The sine envelope peaks the pulse in the middle of each switch and returns it to zero afterward.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Switch points | 0.24 / 0.46 / 0.68, interval 0.22 (about 34f / 1.14s) | The interval is how long a viewer has to read one role; below 0.12 they cannot read the label, above 0.3 the metronome feel falls apart |
| Switch travel | window 0.14 (about 22f), `E.spring(k, 0.25)` | Travel takes 64% of the interval, leaving about 12f of rest; damping 0.25 gives one clear overshoot, lower values wobble twice and collide with the neighboring switch |
| Step | STEP=76px (box 92px, avatar 58px) | The step must exceed the avatar diameter or neighbors overlap; 76/92 means an avatar leaving the box still shows a corner, hinting at the queue |
| Scale falloff | `1 - d*0.38`, floor 0.5 | One slot away shrinks to 0.62; a steeper slope makes exits more decisive but hits the 0.5 floor sooner, turning the queue into "two sizes" |
| Opacity falloff | `1 - d*0.62` | Fully gone beyond 1.6 slots, so about 3 avatars are visible at any time; at a slope of 0.3 all four show and the "locked" meaning of the viewfinder weakens |
| Blur falloff | `d*2.4`, capped at 3px | Blur hints at depth of field; a slope of 2.4 gives neighbors about 2.4px; above 4px neighbors melt into color blobs and no longer read as avatars |
| Label falloff | `1 - d*2.2` | The slope must be much larger than the avatars' 0.62; labels are text, and two semi-transparent labels overlapping are the hardest thing to read |
| Bracket pulse | window 0.1, `sin(·π)` x 0.07 | 7% feels like "snapped shut once"; above 15% the brackets become the star and steal attention from the avatar swap |

## Known pitfalls
- Four avatars for three switches: `pos` ends at 3, exactly the last avatar. Adding a fifth avatar requires a fourth switch (and the last switch must end before 0.86 to leave rest time), otherwise the end of the queue never reaches the box.
- The switch points are a hardcoded array that appears in two places (the `pos` sum and the `breath` sum). Changing the rhythm means editing both; missing one makes "bracket pulse and avatar swap" drift apart.
- The gap between the entrance stagger and the first switch is only 0.09 (entrance ends at 0.15, switch at 0.24). More avatars push back the entrance end (`0.12+k*0.03`); with 5 or more, move the first switch later.
- The avatars are white line icons on neutral gray-gradient circles (the gray layers only distinguish queue items). The accent color is used only on the four SVG corner marks of the brackets (plus one dot on the label chip). After swapping in real avatars keep this split; the avatars themselves should not compete for color.
- The four paths and the 92x92 viewBox of the bracket SVG are hardcoded coordinates (`M4,26 L4,4 L26,4` etc.). Changing the bracket size means re-measuring the whole set; changing only the container width and height distorts the corner marks.
- The sentence "Your ___ agent" (demo: the vmotion agent crew Director / Editor / Animator / Sound) is centered with flex + gap:22px. The slot width is fixed at 92px so the sentence does not reflow when avatars change, but when you switch to a different language, check that the text width change on either side of the slot does not push the slot off the screen center.

## Reference implementation
demos/ui-entrance/avatar-bracket-carousel/
(AvatarBracketCarousel.tsx)
