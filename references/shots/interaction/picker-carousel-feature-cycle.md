---
name: picker-carousel-feature-cycle
summary: A mobile-style vertical picker. The focus pill stays still while the content passes through it, each item snaps with an obvious outQuint deceleration and then comes to a complete stop, opacity/font size/grayscale are controlled in tiers by distance from the center, and on settling the pill does an extremely light scaleY breath.
use_when: List shots that read out feature names/scene names one by one; interaction demos of "pick one"; showcasing picker-type controls in mobile products
duration: about 3.6s (108f@30fps)
energy: Medium (every snap is a beat point, 5 beats advancing at a steady pace)
---

## Intent
Build the physical feel of "choosing": the focus frame is fixed, and it is the content that scrolls and gets caught.
After each item stops it must **actually be still for a few frames**. Continuous scrolling reads as a loading animation, and only the pause reads as
"this item was selected". Distance falloff (opacity + font size + grayscale decaying on three channels at once) is the only means of keeping the
viewer's eye locked on the middle row.

## Motion core
- Viewport 300x170px (5 rows x rowH 34), the focus pill fixed at the 3rd row position
  (`top: rowH*2`), white fill + 1px `#E3E3E6` stroke + `0 2px 8px rgba(0,0,0,.06)`
- Over the whole piece `t 0.05->0.95` is cut evenly into STEPS=5 steps; within a step the displacement is
  `outQuint(min(1, local/(1-HOLD)))`, and the tail segment of HOLD=5/14 does not move at all
  (each step ~0.65s = travel ~0.42s + stillness ~0.23s)
- The list as a whole is `translateY(rowH*2 - pos*rowH)`: it is the content that moves, the pill has zero displacement
- Distance falloff (`d = |i - pos|`) in three segments: opacity goes 1->0.55 for `d<=1`,
  0.55->0.18 for `1<d<=2`; fontSize 17->14px (by `d/2`);
  color uses INK for `d<0.5`, MID for `d<1.5`, and `#B9B9BE` for anything farther
- In-row icon opacity `max(0, 1 - d*1.6)`: only the focus row's icon is visible
- After settling, the pill breathes once with `scaleY 1 + sin(min(1, land/0.6)·π)*0.06`
  (`land` is >0 only inside the HOLD segment, i.e. it breathes only once the snap is complete)
- The viewport has 26% alpha fade masks at the top and bottom (`mask-image` transparent->opaque), so incoming and outgoing items fade out naturally

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Row height / visible rows | rowH 34px x 5 rows, focus on row 3 | The number of visible rows must be odd, otherwise the focus row is not at the visual center |
| Steps | STEPS=5, window t 0.05->0.95 at a steady pace | 5 beats is the comfortable ceiling for 3.6s; with 7 beats each beat is squeezed to 0.46s and cannot be read |
| HOLD | 5/14 ~ 0.357 (the stillness at the tail of each step ~0.23s) | **Lifeline**: if HOLD goes to zero it becomes a steady scroll and the "snap" semantics are lost entirely |
| Snap easing | outQuint (applied to local/(1-HOLD)) | outQuint's sharp deceleration is the "caught by a magnet" feel; outCubic is too soft |
| opacity falloff | 1 -> 0.55 (d<=1) -> 0.18 (d<=2) | Leaving the neighboring rows at 0.55 lets viewers sense that "there is more above and below"; dropping to 0.3 isolates the row |
| fontSize falloff | 17->14px, by min(1, d/2) | The font size difference is a second layer of depth; opacity alone looks flat |
| Icon visibility | max(0, 1 - d·1.6) | Only the focus row carries an icon, an extra marker of the "current item" |
| Pill breath | scaleY 1->1.06->1, completed within 0.6·HOLD after settling | 0.06 is already the upper limit; larger reads as the pill moving by itself, stealing the content's scene |

## Known pitfalls
- The pill must be a **fixed layer with zero `translateY` displacement**, and the `scaleY` breath must not carry
  displacement either, otherwise the focus frame drifts and the semantics of "content passes through the focus" fail immediately
- Writing the distance falloff on `fontSize` triggers per-frame reflow (the layout does not jump because the row height is fixed),
  but if the row height is changed to auto it jitters; rowH must be hard-coded
- Use `mask-image` for the fade as an alpha mask, and do not overlay paper-colored blocks: as soon as the background is a gradient or has light spots, a block mask exposes a rectangular boundary band
- The 24x24 square app icon on the outer left (dark base + the white-on-dark vmotion mark) is positioned relative to the frame center with
  `margin:-12px 0 0 -186px`; if you change the viewport width you must change the 186px as well
- ITEMS are 7 vmotion feature names ("Shot recipe cards" etc.); when swapping in other feature names,
  the change in text length affects the sense of centering: if a single line exceeds 300px, reduce the font size rather than wrapping

## Reference implementation
demos/interaction/picker-carousel-feature-cycle/
(PickerCarouselFeatureCycle.tsx)
