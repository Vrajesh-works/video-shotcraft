---
name: tension-camera-moves
summary: two emotional camera moves: bullet-time freeze orbit and pull-back isolation, where the camera "feels" for the viewer rather than "looks"
Use for: the camera language of emotional beats (awe / closing); complements the "showy big moves" of space-camera-moves: these two have small movement and heavy emotion
duration: 5-6s per form (150-170f); at most 2 forms per video (at most once each)
energy: A high / B low and closing
---

## Intent
The three forms of space-camera-moves are highlight showmanship that "shoots the page as a 3D object"; these two are the opposite: the movement itself is restrained and all the force is in the emotional meaning: A says "this moment deserves stopping time to look at" (moving elements are frozen and the camera circles to examine); B says "in the end only this one thing is left" (during the pull-back the surroundings go dark layer by layer, and a lone point left hanging closes the whole video). Each form takes its own emotional slot, and they are the direct vocabulary for "what should the viewer feel in this section" at the storyboard stage.

## Choosing between the two forms
| Form | Method | Use for |
|----|------|------|
| A bullet-time-freeze-orbit | A chart is frozen halfway through growing together with the sparks bursting from the bar tops (sparks hang in mid-air, trails kept), the camera sweeps rotateY 52 degrees around the panel in a real 3D scene and back, then time resumes and the chart finishes growing | The coronation moment of key data/charts; the slot of "worth stopping the watch to look" |
| B pull-back-isolation | Pull back from a glowing hero card close-up, 8 sibling cards go dark in a stagger by distance, the background sinks to black, and the lone card hangs in the center of the dark field | Closing; the curtain call of "the whole video exists for this one number" |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A two clocks | content animation consumes `eff` (integral of a speed ramp: 8f smooth brake to a stop -> frozen 52f -> 8f recovery), the camera consumes real f | The lifeline: during the freeze the content must be visibly completely still while the camera keeps moving, with the two clocks each doing their own job; a hard stop and hard start has no speed-change feel of bullet time |
| A orbit | a preserve-3d scene at perspective 1800 (panel / sparks with z depth / grid floor / a distant dot wall): rotateY 0 -> -52 degrees (26f smooth) -> slow drift at the apex 12f -> back to 0 (22f swift), with rotateX raised 6 degrees and a push-in of 160px in sync | 50-55 degrees is the lower limit for "circling to the side"; over 70 degrees the panel becomes a sheet of paper and breaks the illusion; without depth reference objects (a single panel + a solid background) it does not read as the camera circling |
| A frozen motion | spark trail length and counter roll blur are computed from the speed on the content clock | While frozen they keep the form of "in motion": what is frozen is an instant, not a still life |
| B pull-back | scale 2.2 -> 0.62 / 110f Easing.out(cubic), origin locked to the hero card center, laid out at 2.2x with CSS zoom and then scaled down | For the first 20f the hero card still fills the frame, so the opening is already a close-up and no extra hold is needed; close-up text enlarged with transform goes blurry (Q2) |
| B going dark | sibling cards sorted by hypot distance, one every 8f from frame 30, over 16f opacity -> 0 (EASE.out) + brightness -> 0.3 + 5px defocus + sinking 0.97; the background cross-sinks over 60-110f from a bright soft-light base into a tinted deep field | Going dark from near to far = "the world collapsing into darkness outward"; going dark out of order reads as a glitch |
| B glow | two cool-white box-shadow layers on the hero card fade in over 60-100f, with the lit top edge appearing in sync | The glow is the visual testimony of "only this is left" and only works when synchronized with the sink to black |
| Ending | after both forms finish, hold >=30f (A keeps only a very slow breathing of light; B is truly still over 110-150f) | R1; the B form is the full stop of the whole video, give the stillness 40f+, and a closing line can be added in screen space |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- A and speed-ramp-freeze/impact-feedback are all time manipulation, so do not stack them in the same shot (the frame remaps fight each other); A's freeze is "stop to show you" + the camera moving, while speed-ramp-freeze's freeze is "stop to annotate": choose by semantics, not by similar looks
- If B is placed at the end and followed by outro-group-photo-launch, they fight (one closes, one releases); pick one of the two

## Reference implementation
demos/camera/tension-camera-moves/
(BulletTimeFreezeOrbit.tsx / PullBackIsolation.tsx)
