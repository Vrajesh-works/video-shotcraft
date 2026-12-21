---
name: text-as-mask
summary: Text as a video mask. Extra-bold large title letters are cut out of a porcelain-white stage, through the letters a dark live product panel is seen drifting slowly sideways, and at the end after an inhale the letterforms rush in exponentially and enlarge 46x until they overflow, the picture inside taking over the full screen.
use_when: An opener or chapter card that merges a brand word/slogan with the product picture; the text is the door, the product is inside the door
duration: 165f (entrance 18f + in-letter drift 78f + inhale 8f + rush-in takeover 24f + settle/hold 37f)
energy: Medium-high (steady during the drift, one burst at the takeover)
tags: typography
---

## Intent
Title and product picture competing for the screen is an old problem: text first and picture later is slow, picture over text is crowded. This form
makes the two one body: the letterform is the mask and the product shows only through the strokes, so viewers read the word and the picture
texture at the same time; at the end the letterforms swell and overflow the frame and the product naturally takes over the full screen, so "walking from the brand word into the product"
is told in one shot, which doubles as a chapter transition (the same family as transition-travel form A, the letter-cavity fly-through:
there the camera drills into the letter cavity, here the letterform swells itself; the former is camera motion, the latter is door motion).

## Motion core
- A bright stage (porcelain cool white + key light + vignette) + an SVG white-on-black text data-URI handed to CSS `mask-image`, with the mask layer wrapping the product picture;
  beneath the letterform sits a hue-tinted blurred drop shadow of the same shape (also via data-URI image), so the text looks like a window "carved" into the stage
- The content inside the window needs large saturated color blocks and bright lines: the demo is the vmotion dark render dashboard (a cobalt->cyan streaming area chart flowing continuously left, a rendered-frames counter, a render-queue bar chart breathing; the eyebrow is the vmotion wordmark, the sub-line From one prompt to a finished launch film.),
  during the drift the panel moves up 110px so a bright line passes exactly through the waistline of the letters and the area gradient fills the lower half of the letters; a white card / light-colored UI showing through white-base letters reads as ordinary text
- Entrance: the mask wipes up from the baseline (clip-path bottom edge retracting, 16f) + 1.04->1 settle; the eyebrow letterspacing tightens, the sub-line rises
- In-letter drift: product layer scale 1.32 + translateX +150->-150 (f18-96, bezier(0.3,0,0.7,1) gentle at both ends);
  the letterform is still and the content flows, and the illusion of "a world outside the window" is the technique itself
- Inhale: f96-104 the text 1->0.965 (swift), the eyebrow/sub-line exit with ease-in: the preparation before the big action
- Rush-in 24f (f104-128): mask wrapper `scale(0.965->46)`, interpolated in log space as t^1.8
  (`S = s0·(46/s0)^(t^1.8)`, the magnification ratio grows every frame = the further it rushes, the faster);
  **transform-origin must be pinned inside a solid stroke** (the demo takes the centerline of the L's vertical stroke, 1236,546); pinned in an empty letter cavity, what shows through after enlarging is the base color;
  during the rush-in the wrapper also translates `(960-Ox, 540-Oy)·t`, pulling the vertical stroke back to the frame's centerline (otherwise a right-of-center vertical stroke needs 30x to cover the left edge)
- Content layer counter-compensation: wrap it in `scale(1/S) translate(-d)` (same origin) to cancel the wrapper's enlargement and translation, so the product picture
  is not distorted with the mask geometry; the panel at the same time goes 1.32->1 with the drift zeroed (expo-out, f104-132, converging 4f later than the rush-in = following)
- Takeover insurance: stack an unmasked full-screen layer sharing the same translate/scale transform, fading in only after the vertical stroke already fills the full screen (t^1.8 in [0.86, 0.95], S~24x);
  fading in earlier lays a semi-transparent gray veil over the bright base
- Ending: f132-165 hold on the full-screen panel, with the streaming chart still flowing slowly (the product is alive, not a dead frame)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Font size / weight | 470px / 900 (system-ui Black, letterspacing -22) | The strokes are the viewport: a thin weight is like stuffing the product through a door crack; text width takes ~72% of the frame |
| Drift speed | ~3.8px/f (300px/78f) | Faster and the picture inside the letters cannot be read; choose the drift direction along the axis where the picture is information-dense |
| Inhale | 8f, 1->0.965 | A rush-in without an inhale reads as "suddenly swelling"; >0.94 reads as the text shrinking and exiting |
| Magnification | 46x (matched to vertical-stroke width / frame ratio: an 88px stroke needs >=24x to fill the frame) | If insufficient, the takeover frame still shows the letter edge ghost |
| Rush-in curve | log space t^1.8, 24f | Linear log = constant-speed rush; an exponent >2.5 barely moves in the first half and swells violently in the last 3f |
| Ending | hold >=30f after takeover | R1; on the takeover-complete frame the product should land in the standard composition |

## Known pitfalls
- The demo uses the vmotion render dashboard designed for the shot (Render throughput, the sidebar is the brand mark). When swapping in a real screenshot in production, first check whether what shows through the strokes is large color blocks and bright lines;
  a light-colored page must be darkened first or switched to a dark theme, otherwise the letters do not read as a "window"
- Do not give the letterform a stroke highlight: the glyphs of variable fonts such as system-ui are assembled from overlapping outlines, and a stroke draws the interior contour lines of the A's crossbar/apex and so on
- The product picture showing through the letters is stared at in close-up throughout; real assets must first go through
  the high-resolution rasterization technique of aesthetic rule Q2, and a low-magnification screenshot blurs into a smear inside the strokes
- After changing the word/font, the hand-derived origin value is bound to fail: after rendering, look at the enlargement direction, and if the hole is not centered, fine-tune
  the origin (the same cavity-center drift pitfall as transition-travel form A)
- Do not use it in the same piece as transition-travel form A: both are "a world grows out of the letters",
  and viewers read it as the same trick used twice (P4)
- The transforms of the mask layer and the content layer must be driven separately (wrapper enlarges / content counter-compensates);
  merged into one layer the product swells 26x along with the letterform and the footage is ruined

## Reference implementation
demos/opening/text-as-mask/
(TextAsMask.tsx)
