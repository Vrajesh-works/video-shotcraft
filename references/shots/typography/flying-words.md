---
name: flying-words
summary: 22 keywords are laid out by the golden angle on a flattened elliptical cross-section and fly along the z axis from far away to past the camera, with opacity following a [0,1,0.5,0.2,0] life curve, running exactly 2 full cycles so head and tail join seamlessly
use_when: A dynamic background for keyword clouds / capability lists; an "information volume" base layer for title and end sequences; a transition that needs a sense of depth travel
duration: about 6.0s (180f@30fps, 2 full loops, can be joined seamlessly)
energy: high (continuous full-screen 3D displacement, with no moment of stillness in the picture)
---

## Intent
The plainest way to list keywords is to pile a screen of static word cloud. The word tunnel
**spreads the same set of words out along the time axis**: spawned in the distance, going from small to large, brushing past the camera and vanishing, so the viewer is only ever reading three or five words, but the subjective impression is
"lots of words". It is a background layer, not a protagonist layer: the camera stays still and the elements move, so a title
or UI laid over the foreground does not fight at all. Replace the whole word list with the project's keywords and not one line of motion logic changes.

## Motion core
- Perspective (in 480 design coordinates) `perspective:1100px`, words advance linearly along z from **-1750 -> 800px**; a positive value means passing through
  the camera plane, which is what produces the "brush past". The demo draws in native 1920 with the same set of values all x4: P=4400, z -7000 -> +3200,
  with the projection computed by hand `s = P/(P-z)` (equivalent point by point to CSS perspective)
- Placement uses the golden angle: `a = i*2.39996 + rand(i*7+1)*0.8`, radius `r = 82 + rand*165` (native x4: 330 + rand*660),
  and the y radius is further x0.6 to flatten it into an ellipse: avoiding dead center and preventing the few near words from clumping
- Life curve `OP=[0,1,0.5,0.2,0]` @ `OT=[0,0.25,0.6,0.85,1]`: **in the first quarter it flares to full,
  in the middle it drops to half transparent, and in the last stretch it trails off and vanishes**. It is not a simple fade in and out; dimming the middle is what keeps it from covering the foreground
- Outward spread `drift = 0.5 + u*1.35`: far away it gathers at the center, and the nearer it gets the more it is flung off screen,
  stacking with the z-axis advance into a real perspective feel
- Near-end blurring: when `u > 0.86`, defocus is added linearly by `(u-0.86)`. Words rushing to the eye grow out of control in size, and this layer of blur hides the ugliness;
  the real sense of speed is left to the directional trail by screen speed (demo: 6 layers of fading text-shadow afterimages along the -v direction, much cheaper than wrapping each word in a
  full-screen SVG filter); in the first 22% of the far-end travel atmospheric haze defocus is added
- The demo additionally adds two layers of depth references moving with the same tunnel: 10 flattened elliptical hairline rings (tunnel walls, thickening and fading out when near) + 56 dust motes drawn as
  radially stretched light-speed streaks (streak length = the on-screen displacement of the nearest 2.6 frames); the whole tunnel does a very slow `+/-2.5 deg*sin(2*pi*t)` roll (a periodic function, head and tail identical)
- Foreground: the demo presses a static wordmark at dead center (mono eyebrow + 112px title + radial dark veil), and words flying into the wordmark's elliptical area have opacity pressed to 20%
  to demonstrate the usage of "background layer + foreground title do not fight"; the wordmark is still and the loop remains seamless
- `CYCLES = 2` is an integer number of cycles, and the demo takes `t = frame / DURATION` (the frame after the last frame = frame 0) so it can loop seamlessly; each word's phase
  `ph = i/N` is evenly divided and the spawn is fully deterministic; the electric blue glow at the center `opacity = 0.82 + sin(t*4*pi)*0.14` breathes 2 times,
  pinning down the visual anchor of "the end of the tunnel"

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Word list | 22 words, font size `20 + rand*16`px (20-36; native 64-120), weight 700 + 6 serif italic words | Word count is bound to phase `i/N`: <12 words and the picture is sparse, >30 words and the near ones smear into one mass; random font size is the source of layering, and a uniform size reads as a texture |
| Depth travel | z -1750 -> +800px, perspective 1100 (native x4) | A farther start (-2500+) makes the words too small to recognize; if the end does not pass 0 there is no "passing through", only "flying to the face and stopping" |
| Spread coefficient | `drift = 0.5 + u*1.35` | A coefficient <1 has all words spraying from dead center like an explosion; >2 they fly off screen early and the tunnel becomes a fountain |
| Life curve | `[0,1,0.5,0.2,0]` @ `[0,0.25,0.6,0.85,1]` | The 0.5 in the middle is to yield to the foreground; changing it to full brightness throughout upstages the protagonist, and changing it to zero early leaves the tunnel empty |
| Loop count | `CYCLES = 2` (must be an integer) | A non-integer means t=1 does not meet t=0 and there is a jump at the loop point; the more cycles, the faster each word crosses the camera |
| Near-end blur | Linear defocus from `u>0.86` + a speed-direction trail | Raising the threshold to 0.95 makes the hard edges of huge words glaring; a coefficient >40 turns the end stretch into color patches |
| Color | demo (midnight): cool white in three tiers `#f2f5ff/#c3cbe2/#8a95b5` + 4 electric blue accent words `#86a8ff` (only accent words carry glow), center glow electric blue | Light text glowing on a dark base is its identity card, and putting this card on a white base makes it fail outright; a light base needs a whole retuning |
| Center glow | ~1040x720 radial gradient, breathing 2 times per piece | Delete it and the end of the tunnel has no focal point and the words seem to fly at random; the breathing frequency must align with CYCLES to avoid beating |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- When replacing the word list, **keep the word count and word length magnitude** (demo 22 words, 4-9 letters each): the phase is
  evenly divided by `i/N`, so when the word count changes the density scales overall; Chinese words are more than twice as wide per character as English,
  so when switching to Chinese keywords reduce the font size in sync, otherwise the near words fill the screen outright
- `CYCLES` must be an integer, otherwise head and tail do not join: this is the only precondition for this card's "seamless loop";
  to adjust the camera-pass speed add or subtract integers, and do not change it to a fraction
- Use it only as a background layer: dimming the middle of the life curve to 0.5 is meant to yield to the foreground, and treating it as the protagonist
  (maxing the brightness) reads as clutter instead
- Dark base only: the `text-shadow` glow + radial vignette are half of the effect, and on a light base the words smear into
  dirty dots; the 22 word elements stay in the DOM throughout (not destroyed and rebuilt) with only transform / opacity changing,
  and when porting to Remotion keep this structure, and do not change it to adding and removing nodes per frame

## Reference implementation
demos/typography/flying-words/
(FlyingWords.tsx)
