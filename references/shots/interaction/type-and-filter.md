---
name: type-and-filter
summary: Typing a search on a real UI, the grid converges by itself down to a single card, and a click breaks through into the detail page.
use_when: The "operation narrative" passage of a feature demo; any interaction chain of search / filter / entering a detail page
duration: about 2.5s (118-190f)
energy: Medium (an unhurried beat after the high-energy deal-out passage)
---

## Intent
Let viewers "follow along and do it once": see clearly what was typed, how the page responded, and where the click landed. This is the only shot in the piece that simulates a real person operating, so the rhythm must feel like a human hand, not a script.

## Motion core
- The camera sits close to the search box (zoom 2.0, effective character height of the typed text ~30px) and types character by character, the cursor solid on -> blinking; after typing, the breathing beat pulls out to the full-frame view (zoom 1.0) to watch the grid converge
- After typing it leaves one breath, then the non-target cards fade out and sink staggered in reading order, and the grid converges
- The target card slides to the first-row slot, floating up with a widening shadow along the way
- The pointer slides to the target card in the full view (constant on-screen size), a double-ring accent color (amber in the template piece) ripple confirms the click, and the camera pushes in to break through into the detail page, handing off to the transition

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Typing speed | 3f/character (TYPE_START=128, "nano-lab" 8 characters ends ~149) | The final value after a rework because the first draft was too fast ("unhurried"); interaction demos follow real human operating speed (R3) |
| Breathing beat | From end of typing to filtering FILTER_START=160, leaving ~11f (0.37s) | Filtering immediately after typing reads as machine automation, and viewers cannot follow the causality |
| Cursor | Solid on while typing, then blinks on an 8f period; click at 176f, cursor disappears at 185f | Blinking during typing reads as stutter; the switch from solid to blinking is itself the signal of "done typing" |
| Filter exit | 25 non-target cards staggered in reading order at 0.4f intervals, each fading out for 5f + sinking 8px | Vanishing all at once reads as the page crashing; even a 0.4f stagger is enough |
| Target card slide | 10f slide to the first-row slot, bezier(0.35,0,0.2,1), floating up along the way with a sin curve z 18px, scale +0.02, shadow widening with the float | The end point must be the layout's real slot (Q9); sliding to the center of the frame and hovering is fake |
| Click confirmation | Two concentric accent-color ripples (start offset 3f, 10f each, radius 14->54/78) + 3px stroke + 40px glow, followed by a 16f camera push-in to zoom 2.2 | A single-ring ripple is too light to see; the push-in hands off to flash-cut to cover the page-swap hard cut (component at assets/lib/FlashCut.tsx, usage: from = cut point - 5, straddling the hard cut with 5f on each side) |
| Search box | A page-colored patch covers the placeholder in the texture (keeping the magnifier icon), and the text layer is stacked on top to type | Stacking text directly on a screenshot texture ghosts against the baked-in placeholder |

## Sound
During the typing segment pin keyboard.mp3 and cut it with a Sequence to exactly 24f, the same length as the action (S4); pin the click to click-camera (the loudest in the piece, vol 0.6, S2 loudness layering); pin the grid flying away to whoosh-fast.

## Known pitfalls
- The first version's typing + filtering was "too fast" and was reworked (R3). The first draft of an interaction shot is almost always too fast, so start drafting at 3f/character
- If the target card does not return to the real slot after filtering and hovers above the grid, it reads as fake (Q9, which once nearly caused a whole-file rewrite)

## Reference implementation
demos/interaction/type-and-filter/TypeAndFilter.tsx (originally template/src/aifl/live/SceneFlyIn.tsx lines 118-190)
