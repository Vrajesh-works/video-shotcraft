---
name: ui-strip-away-outro
summary: A subtractive ending. After clicking Publish the entire editor UI evaporates layer by layer, staggered from the periphery to the center, leaving on a black stage only that one button, which slides to the screen center and enlarges, then the button fades out and hands off to the wordmark lock-up.
use_when: An outro with "publish/done" semantics; a product ending that wants to say "after one click all the complexity disappears"
duration: ~4.8s (144f: cursor in place 34f -> evaporation ~40f -> button alone -> wordmark takes over -> wordmark hold >=1s)
energy: Medium (quiet operation at the start, continuous exit in the middle, no instantaneous impact)
---

## Intent
The library's endings are all "additive": outro-group-photo-launch has elements flying in for a group photo, and the logo
sting holds firm and then adds an easter egg. This card is the only "subtractive" route: a click detonates the exit of the whole UI,
and the black stage keeps only the semantic focus (the button that was clicked), translating "publish = complexity goes to zero" into
a motion narrative. There are two lifelines: **the evaporation must have order**: from the periphery to the center one layer every 4f,
each layer with directional displacement (each scattering off-screen on its own), and a random order or going out on the same frame reads as a power-cut glitch;
**the button is the only survivor and must migrate**: during the evaporation it slides from the corner of the toolbar to the screen center
and enlarges 1.5x, with the white halo strengthening as the stage goes black, completing the promotion from "UI control" to "ceremony star",
and finally it fades out and gives the black stage to the wordmark.

## Motion core
- 6 evaporation layers: sidebar -> properties panel -> canvas cards -> toolbar ends -> canvas base -> toolbar middle,
  one layer every 4f starting +4f after the click; each layer STRIP_DUR 14f, Easing.in(quad)
  accelerating exit, fade + directional displacement + 0->7px evaporation blur (sidebar -140,0 / panel -90,20 /
  toolbar ends -+80,-60 / canvas base 0,40 / toolbar middle 0,-50)
- The 4 cards inside the canvas are each staggered a further 3f, with displacement alternating left and right (+-70px): a large block vanishing as a whole
  reads as a layer being deleted, and only breaking apart and drifting off is "evaporation"
- Background darkening: with the evaporation of the canvas base layer (from +20f over 20f) the gray base -> #111110
- Button: a click spring(damping 12, stiffness 220) compression pulse; during the evaporation
  position/size interpolate sliding toward the screen center (18f, inOut cubic), scale x1.5, the white halo
  30->70px strengthening with the black stage; from +52f it fades out over 12f
- Wordmark handoff: at +62f spring(damping 14, stiffness 90) fade-in +
  86%->100% scale, settling on the black stage
- The cursor fades out within 10f of the click: the lead changes hands, so the cursor must exit

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Layer stagger | 4f x 6 layers | Going out on the same frame reads as a power cut; >8f drags into a slow demolition and the ceremony scatters |
| Single-layer duration | 14f, ease-in accelerating | An ease-out exit reads as "drifting away", not "evaporating"; >20f is sticky |
| Evaporation order | periphery -> center, the layer holding the button last | The center emptying first reads as a glitch; if the button layer leaves first the whole card collapses |
| Displacement amplitude | 50-140px, each direction toward off-screen | Pure fade with no displacement reads as an opacity tweak; all the same direction reads as a whole-screen pan |
| Button migration | 18f slide to screen center + scale x1.5 + halo strengthening | Without migration a small corner button is left on the black stage, reading as a missed deletion; migrate first and vanish after, the order cannot be reversed |
| Wordmark handoff | enters ~10f after the button fades, settles on a spring | On screen at the same time as the button they fight for the scene; a black empty window >20f feels like it is over |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Division of labor with outro-group-photo-launch: the group photo is an "additive" peak final shot (a curtain call for all the elements of a multi-feature
  product), this card is a "subtractive" ending (a single action's semantics, getting quieter as it goes): choose one by
  the product's temperament, and do not use both endings in one piece
- Every evaporating layer must be a **semantically complete UI block** (sidebar/panel/toolbar); slicing layers by
  pixel regions exposes structurally nonsensical broken states during the stagger
- The button's zIndex stays on top throughout the migration: any evaporating layer drifting past in front of the button gives the game away
- The trigger action must have "terminal" semantics (Publish/Ship/Done); using Save or an ordinary
  confirm to trigger the whole-UI evaporation makes the semantics unequal to the spectacle
- In production the button uses the brand highlight color (the source clip is Framer blue), and the demo uses indigo accent as a placeholder;
  the contrast of the button and halo on the black stage is the lead's aura, and a weak color makes the promotion fail

## Reference implementation
demos/outro/ui-strip-away-outro/
(UiStripAwayOutro.tsx)
Source clip: framer-ai 33-36.5s
