---
name: print-texture-transitions
summary: Print-texture transition. Ink-bleed-reveal (a whiskery bleeding edge soaks outward and eats the old scene)
use_when: A paper-and-ink aesthetic option for scene change seams; the third family alongside the three handoff styles and the travel-through style, the "medium developing" type of transition
duration: 4-4.5s (bleed segment 55-80f + still ending >=30f)
energy: medium (progressive reveal, no impact beat)
---

## Intent
The transition vocabulary already has handoff (the three shot-transitions styles) and
travel-through (transition-travel), both spatial / optical metaphors. This style opens a
third family: the **medium metaphor**. The new picture does not "arrive", it is "printed
and dyed" into being, directly invoking the physical imagination of the library's
paper-and-ink aesthetic: like a drop of ink landing on rice paper, bleeding outward and
eating the old scene, organic and handwritten. It is naturally at home in videos with a
paper / ink tone, and is another "medium family" seam option besides light-leak-burn
(accent-color light leak).

## Style selection
| Style | Approach | Use |
|----|------|----|
| A ink-bleed-reveal | The new page bleeds out from the ink drop point through an organic circular mask with a whiskery bleeding edge, eating the old scene unevenly fast and slow | Old scene -> new scene replacement; handwritten feel, narrative tone |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Bleeding edge | SVG mask white circle with `feTurbulence(fractalNoise, baseFrequency 0.02, octaves 3, fixed seed)` + `feDisplacementMap scale 60 -> 160 rising with the frame` | The filter only kneads the mask shape and the content always stays sharp; the seed must be hard-coded (determinism) |
| Bleed | Radius [20,98f] -> [0,1450px] Easing.out(quad), multiplied by a `1+0.08*sin(0.32f)*env` uneven fast-slow perturbation (env decays to zero over the last 20f) | A constant-speed circular expansion reads as an ordinary iris; the perturbation is "the ink's temper" |
| Ink edge | Two mask circles lead the new scene by 20-42px: the outer rim 0.42 opacity + 3.2px feather, the inner core 0.86 + 1px feather, and one more ring +110px heavily feathered wet halo (0.12); a small ink dot lands first at 14-22f | Without an ink edge it reads as an ordinary iris wipe; an ink edge that is too wide and solid reads as a burnt hole in paper |
| Develop | New scene inside the mask scale 1.035 -> 1 (20-100f ease-out), returning exactly to 1 before the mask is removed | If not settled it jumps on the frame where the mask is removed |
| Mask removal at the end | After the bleed fills the frame (frame ~100) remove the SVG mask and lay the new scene directly | feTurbulence has sub-pixel jitter, and if not removed the ending is never truly still (ruling from this batch's real renders) |
| Ending | Truly still >=30f after the new scene is in place | R1 |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- One style per seam, same rule as shot-transitions: a medium transition is not stacked
  with white flash / screen shake; this style and the light-leak-burn medium family
  total <=2 uses in the same video, more and the video reads as a print shop advertisement
- In the middle of the bleed, the old scene's content briefly shows through the noise
  holes in fragments. Reading as an ink stain texture is an acceptable organic effect,
  but if the old scene is a highly recognizable element like a face / logo it reads as a
  glitch, so avoid that
- It is a slow transition (55-80f action segment), so do not use it in high-tempo
  back-to-back sections; use shot-transitions style B whip-pan there

## Reference implementation
demos/transition/print-texture-transitions/
(InkBleedReveal.tsx)
