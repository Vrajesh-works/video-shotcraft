---
name: aurora-bloom-bg-flip
summary: on a light gray base, purple-orange soft-focus blobs rise from the bottom, then the whole background darkens to near black within about 0.36s and the blobs are pressed into an afterglow; the copy blurs out and a new sentence blurs in in sync, with a gap between sentences and no cross-fade
Use for: narrative turning points ("for many years... -> everything changed"); the beat where a brand film goes from setup to accent; section switches between light and dark color schemes
duration: about 5.2s (156f@30fps)
energy: low to high (the first 2/3 is brewing, and the instant of darkening is the accent of the whole film)
---

## Intent
Use the "background inversion" as an accent mark: for the first 56% let the aurora slowly rise and the viewer adapt to the light base, then in under 0.4s press the whole picture to near black: this one move feels more like a "page turn" than any zoom/white flash. The sentence change in the copy must come after the inversion, with a gap in between, so the viewer first absorbs the change in the picture and then reads the new sentence.

## Motion core
- Three layers of `blur(60px)` blobs rise from the bottom of the frame: main purple `rgba(107,79,224,.85)` 90%×85%, orange core `rgba(217,122,74,.9)`, white melt edge `rgba(255,255,255,.8)`
- Rise `seg(0.04→0.56, outCubic)`: `translateY 32%→−6%` + `scale 1→1.25`
- Inversion `flip = seg(0.57→0.64, inOutQuad)` (normalized 0.07 ≈ 0.36s): background `mix([236,236,236] → [10,10,18])`, blob opacity 1 -> 0.4 pressed into an afterglow, and the white melt-edge layer is simply retracted with `1−flip`
- The orange core independently drifts slowly sideways with `translateX ±8%` (2.2 cycles per whole video), so that there is relative motion inside the blobs rather than the whole mass just rising and falling
- Sentence A word by word `blur 0→8px` + fade out (from t 0.40, stagger 0.04, 0.10 each, inQuad); sentence B word by word `outQuint` blur-in (from t 0.70, stagger 0.05, 0.11 each), and after landing, within 0.09 the color goes from DEEPP purple to white, finalizing at t≈0.90 and then still for ≈0.5s

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Blob blur / size | blur(60px), main layer 90%×85%, container inset −10% | With blur under 40px you can tell they are circles, and they become "color balls" rather than "light" |
| Rise | translateY 32%→−6% + scale 1→1.25, t 0.04→0.56 outCubic | Taking more than half the duration is deliberate: the longer the brewing, the more weight the inversion has |
| Inversion duration | t 0.57→0.64 inOutQuad ≈ 0.36s | **The lifeline**: stretched to 1s it is no longer an accent but a gradient transition |
| Background | #ececec → #0a0a12 (not pure black) | Pure black makes color-step banding appear at the edges of the afterglow blobs |
| Blob darkening | opacity 1 -> 0.4, the white melt-edge layer goes to zero in sync | Without darkening the blobs, purple and orange overexpose in the dark field and blur into a mass |
| Orange core drift | translateX ±8%, 2.2 cycles per whole video | At 15% amplitude you can see it as "a ball moving" |
| Sentence A blur-out | per-word stagger 0.04, 0.10 each, inQuad, blur -> 8px | inQuad makes the disappearance accelerate, reading as "swallowed by the light" |
| Sentence B blur-in | per-word stagger 0.05, 0.11 each outQuint + purple -> white within 0.09 | The color change is slightly later than the entrance, and turning white only at the instant of landing is the signal of "finalized" |
| Sentence-change gap | A finishes at t≈0.58 -> B starts at 0.70 (≈0.6s with no text) | A cross-fade blurs the two sentences together; only the gap reads as "turning the page" |

## Known pitfalls
- The white melt-edge layer (blobC) only works on a light base and must be retracted with `1−flip` at the inversion, otherwise a patch of gray fog is left in the dark field
- DEEPP/PURPLE are this effect's **own light colors**, not brand color slots; to change to project colors, the three blob layers + sentence B's text color must all be changed as a group, and changing only the text color would disconnect it from the background
- The demo copy is a vmotion narrative turn ("Promos took weeks" / "Meet vmotion", with word counts and word lengths close to the original film's "For many years" / "everything changed"); the per-word stagger rhythm depends on word count and length, so when changing sentences re-tune the two intervals 0.04/0.06
- The background is written frame by frame in JS as `background` (a solid color from `mix()`); do not use a CSS transition, otherwise the color is indeterminate when seeking to an arbitrary frame

## Reference implementation
demos/effects/aurora-bloom-bg-flip/
(AuroraBloomBgFlip.tsx)
