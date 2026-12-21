---
name: basic-3d-scene
summary: impress.js-style spatial presentation: cards are scattered through 3D space with different positions, rotations and scales; the camera takes the inverse of each step's pose and flies to align with it in turn, and the last step pulls out to an OVERVIEW
Use for: spatial storytelling of concepts, roadmaps and three-step methods; replaces flat slides with "every step changes the spatial viewpoint"
duration: about 7.5s (225f@30fps; four stops, three flights of 28/32/32f, each stop holds at least 30f)
energy: medium (each transition has a spatial surprise, hold segments are quiet for reading cards)
---

## Intent
Turn "flipping pages" into "traveling through the space of ideas": each card has not only a position but a pose (at the second stop the world turns left 38 degrees, at the third the whole frame lies on its side at 90 degrees). When the camera aligns with a card, the viewer's world turns with it, so the spatial change itself becomes the ritual of "entering a new chapter".

## Motion core
- Core recipe in one line: **camera = stepTransform.inverse()**. Each stop only specifies the card's own pose (x/y/z/rx/ry/rz/s); the camera transform is the inverse, `scale(1/s) rotateZ(-rz) rotateY(-ry) rotateX(-rx) translate3d(-x,-y,-z)`, with the order strictly reversed
- The demo uses a graphite dark field (near monochrome with champagne gold accents) and vmotion's three chapter cards Frame / Craft / Ship (the brand line is split into three chapters, with a mark + wordmark hung at the right of each card header): cards are 1240×700 in **native 1:1 layout** (at alignment they are screen pixels, never scaled up from design coordinates, so text stays sharp), with a 156px title + 44px caption + a 560px thin chapter numeral cropped by the card edge
- Each of the four stops has its own dramatic beat: STEP01 origin, head-on -> STEP02 (1690,-260,-650) + ry -38 degrees -> STEP03 (2590,830,-850) + rz 90 degrees (the frame lies on its side, the camera turns to set it upright) -> OVERVIEW s=2.7 (camera pulls back at 1/2.7); the overview stop's position is solved backwards from "three cards land top right, bottom left is left open for the end card"
- Chained flight interpolation: three flights at frames 36-64 / 96-128 / 158-190, asymmetric in-out bezier(0.62,0,0.16,1); mid-flight the camera pulls back an extra 30% (hop, sin envelope) so the viewer sees the other cards in the space; flight segments use time-sampled motion blur (shutter 0.5f, sub-frames 1-8 adapted to camera displacement)
- Holds are not dead: after landing the camera creeps in 1.5% very slowly (restored on the same curve when the next flight departs), and the gold progress line at the card bottom fills for the current segment; the title rises letter by letter from under the line over the 8f before landing, each card revealing only once
- Spatial references: 70 real 3D dust motes hang in world coordinates (each with its own z), and all parallax comes from the camera; enter/exit focus uses the "stop distance" `d = |af − i|` to give `opacity 0.22-1 + blur 0-7px`, and during the overview everyone returns to 0.85
- The OVERVIEW end card hangs on the overview stop's pose (laid out at 2.7x, camera looking back at 1/2.7 = screen 1:1): the eyebrow is the vmotion mark + wordmark, "Craft the shot." rises word by word in 150px serif, and the tail hold pushes in 1.5%

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Stop poses | each stop adds at least one new transform dimension | Only moving x/y is just panning slides; an rz stop (frame rotation) is the memorable one, use it once per video |
| Flight duration | 28-32f | Segments with rotation should not be shorter than 28f; viewers need time to understand "the world is turning" |
| Hold duration | >=30f | Time to read the card; when a card has a lot of text, add hold before shortening flight |
| Hop pull-back | 30% | 0 = glides along the card face and the space is invisible; >50% makes every segment look like an overview |
| OVERVIEW scale | s=2.7 | The larger the value, the more "high altitude" the overview; fix the overview poster composition first, then solve each stop's world coordinates backwards |
| Focus falloff | opacity floor 0.22 + blur peak 7px | Do not drop the floor below 0.2: out-of-focus cards must still be "present", pure black loses the sense of space |
| perspective | 2600px | About 3:1 against the max \|z\| (850); deeper z needs a larger persp to prevent distortion |

## Known pitfalls
- The rotation order of the inverse transform (Z->Y->X, the reverse of the forward X->Y->Z) must not be shuffled: a wrong order is invisible with single-axis rotation but skews stops with compound multi-axis rotation
- The card pose is consumed in two places, the card's own transform and the camera formula; to add a stop, only edit the POSES table and leave both transform strings alone
- Card text at the rz 90 degree stop lies on its side and is only readable once the camera has turned it upright. This is by design (the moment of "ah, I get it" when it turns upright), but that stop's copy must be short
- When the end card hangs in the world it is slanted during the last flight: fade it in late (after the flight is half done), and start the letter-by-letter reveal only 6f before landing
- There is no return trip after OVERVIEW, so use it to close a section; to loop back to STEP01, add a fly-back segment at the end (lerp the camera back to POSES[0])

## Reference implementation
demos/camera/basic-3d-scene/
(Basic3DScene.tsx)
