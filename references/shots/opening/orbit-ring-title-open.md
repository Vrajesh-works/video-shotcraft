---
name: orbit-ring-title-open
summary: On a graphite dark stage, eight 16:9 dark content cards evenly spaced at 45 degrees orbit at constant speed on a 720x380 ellipse (card faces never tilt, depth is given only by sin theta as +-12% scale, z-order and far-side dimming/defocus). While the ring expands the card contents are frozen on their first frame, and after f24 all eight start playing together. A centered two-level title de-blurs letter by letter and sinks into place, at the instant the keyword lands a fluorescent marker block sweeps in from the left to fill it, the letters it passes turn to ink in reverse, and a mono sub-line floats up afterward. Optionally in the last part the whole line defocuses and fades out, the ring still turning, handing off to the next shot.
use_when: The first opener shot = "this product has a whole set of things"; the front-door shot for asset libraries/template libraries/feature matrices/case collections; when you need real motion of the product picture to carry a claim, rather than laying screenshots out as a static grid
duration: 150f (5s@30fps; after the marker block lands at f64, 2.9s of steady-state touring + a very slow push-in; with HANDOFF_EXIT on, the exit and handoff start at f118)
energy: Medium (the only continuous motion is the constant-speed orbit, the whole piece has just one impact, the marker block sweep)
tags: ui-entrance
---

## Intent
When an opener wants to say "we have a whole set of things", the most common approach is to lay screenshots out in a grid, but a grid is static, and what viewers
read is "a pile of pictures", not "a set of moving products". This card changes the display into a **ring tour**: eight cards orbit
at constant speed along an ellipse, there are always cards entering the frame and cards leaving it, the frame carries its own hint of "there is more", and the title stays steadily
pinned in the dead center unaffected.

The key trade-off is that **the card contents must really be playing**. Put static screenshots on the ring and viewers only recognize a "carousel"; with real
motion running inside the cards, the same ring instantly becomes "the product at work". But if all eight cards start playing at once, eight animations fight for the scene and none can be read,
so during the entrance the card contents are **frozen on their first frame**, and they start playing together only after the ring has expanded and the title has begun. The order of viewer
attention is therefore: first recognize this is a ring of product pictures -> read the title -> only then notice that everything in the cards is moving.

## Motion core
- **Positioning on the ring**: `θ = -π/2 + i·2π/8 + t·0.3`, `x = 960 + cos θ·RX·ringScale`,
  `y = 540 + sin θ·RY·ringScale`. An ellipse with RY/RX ~ 0.53 reads as a "ring seen from above"; a perfect circle reads as a turntable.
  The elliptical orbit itself is drawn as a hairline in accent color at 16% opacity, traced on over 0-30f of the entrance with pathLength
- **Card faces never tilt**: cards only follow θ to change position, and their own transform is scale only, with no rotation at all.
  Depth is left entirely to `depth = sin θ` (+1 = bottom of frame, near; -1 = top, far):
  `scale = 1 + 0.12·depth`, `zIndex = 10 + round(depth·5)`; far cards (depth<0) additionally get
  `blur(1.6·|depth|px)` + a dimming layer (depth of field + atmospheric perspective), and near cards get a bit of top light. Scale, z-order and
  light/dark must all be driven by the same depth, otherwise "a far card covers a near card" appears
- **Ring entrance**: f0-24 `ringScale 0.62->1` (expo-out, eighty percent done in the first third of the time) expanding from the center;
  at the same time each card fades in, card i starting at frame `2+1.5i` fading in over 11f and growing 0.9->1. Expansion and fade-in overlap,
  reading as "the ring grows out" rather than "cards are pasted on one by one"
- **Freeze the first frame, then start playing**: card contents are wrapped in `<Freeze frame={max(0, frame - 24)}>`. Before f24
  all eight cards sit on their own frame 0, and from f24 they enter the normal timeline together
- **Decoupled in-card coordinates**: card content is drawn at 960x540, and the outer layer scales it to the card width with `scale((CW·s)/960)` +
  `transform-origin: top left`. Content components do not need to know they were shrunk, and when landing real screenshots or
  other shot card components from the library you do not change a single line. Line-drawing cards use `pathLength={1}` for the dash, so path length does not affect the first frame
- **Two-level title blur-slide letter by letter**: upper line 64px secondary gray (starts f10, stagger 1f, 27f per letter), lower line
  156px hero large type (starts f18, stagger 2f, 32f per letter, heavier and slower). Each letter has two channels starting together but ending differently:
  de-blur runs the full letter duration (`blur (1-p)·fontSize/6`), the sink takes only the first third (`translateY (1-p)·fontSize·0.22`),
  with quint-out easing. The displacement stops first and the blur stops later, giving the letter the feel of "still coming into focus after landing"
- **Marker block sweep + reverse**: `spring(frame-50, damping 20, stiffness 190)` drives `scaleX`
  (capped at 1.03), `transform-origin: left center`, the block extends 0.14em beyond the word on each side, sitting under the letters.
  The text is drawn in two layers: the white text layer is clipped to the left of the block's leading edge, the ink text layer (onAccent) is clipped to the right of the leading edge,
  with the leading edge position converted to the text box by `(m·(W+0.28em) - 0.14em)/W`. Wherever it sweeps the text turns reversed, reading as "highlighted by a marker"
- **Title scrim**: a dark radial scrim sits above the card layer and below the text layer, so near cards passing behind the title are dimmed
- **hold**: f40-150, the whole picture pushes in smoothly by 2.5%, and the ring keeps orbiting at constant speed
- **Exit (optional, HANDOFF_EXIT)**: from f118 over 10f the whole line goes `opacity 1->0` + `blur 0->6.5px`,
  after which only the ring is turning. Turn it on when connecting to a crash-zoom / a straight cut through a light scene in the finished piece; for a single-shot demo stop at the complete poster

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Ellipse radius | RX=720 / RY=380 (card 400x225) | RY/RX~0.53 is the sweet spot of a "ring seen from above"; a ratio -> 1 reads as a circular turntable, -> 0.3 and the cards bunch into a strip at the top and bottom edges |
| Card count | 8 (azimuth spacing 45 deg) | 8 cards at this radius never occlude each other at any rotation angle; >=10 cards require enlarging RX/RY in sync, otherwise near cards crowd the edge |
| Orbit speed | 0.3 rad/s (about 86 deg in 5s) | **Do not speed it up just because it "looks slow"**: above 0.5 rad/s cards sweeping the frame edge strobe, and it upstages the title |
| Ring entrance | f0-24, scale .62->1, expo-out | <15f feels like a popup; >30f and the ring is still growing when the title starts, with the two things covering each other |
| Per-card fade-in | card i from frame `2+1.5i`, 11f | A step of 1.5f is just enough to read as "in sequence"; >3f and the last card arrives after the title |
| Start-playing frame | PLAY_START=24f | Must be >= the frame where the ring finishes expanding; earlier makes eight animations fight for the scene during the entrance |
| Depth | scale +-12%, far defocus <=1.6px + dimming | Scale >15% and the top cards shrink to icons, and the ring reads as a "perspective tunnel"; defocus >3px and far cards read as dirty |
| Title | upper line 64px/500 gray + lower line 156px/600 white | The ring keeps moving, so the hero line must be large and heavy enough to hold it down; two lines at the same size lose hierarchy |
| Per-letter rhythm | upper line stagger 1f/27f per letter; lower line stagger 2f/32f per letter | A stagger of 1-2f gives the feel of "the whole thing de-blurring together"; >=3f reads as a letter-by-letter typewriter |
| Marker block | from f50, spring damping 20, fluorescent yellow-green #c6f432 | damping <14 bounces past the block edge; on a dark stage it is the only highly saturated block, so do not give a second one |
| Sub-line | vmotion mark + lowercase wordmark 30px + mono 26px "SHOT RECIPE CARDS" (letterspacing 0.2em), from f60 floating up over 16f | Wide-letterspaced mono is the reading of a "product codename"; the same font as the title reads as a second title line; do not write numbers like card counts that go out of date |
| Exit (optional) | f118-128, blur 0->6.5px | The whole line defocuses uniformly; **a per-letter exit reads as a second entrance** |

## Known pitfalls
- **Cards must not tilt with θ**. Adding `rotate(θ)` to the cards instantly turns the ring from a "display" into a "roller coaster", and the text
  inside the cards is skewed, so readability drops straight to zero. Cards change position, not angle
- Card contents must carry a static skeleton on the first frame (base color/border/label/dark base track). What shows during the freeze is frame 0,
  and if the card's motion is "drawn from nothing", the 24f of entrance is eight blank cards. Every placeholder card in the demo has been given a
  dark base sparkline / faint draft lines / a persistent prompt, precisely so the first frame is not empty
- `zIndex` must follow depth. With scale only and no z-ordering, DOM order lets the back cards cover the front ones,
  and the near-large-far-small three-dimensionality is voided on the spot
- The marker block and the text layering are a pair: block `zIndex:0` + text `position:relative; zIndex:1`. Without
  the relative on the text, the block covers the text (in a stacking context static elements are ordered after positioned ones)
- The title's `white-space: nowrap` is a prerequisite for the marker block: the block's 0.14em outward extension on each side and the reverse clipping both assume the highlighted
  phrase is in one line box. After a line break the block splits into two pieces across lines. When you change the character count of the highlighted phrase, change W in the leading-edge conversion in sync
- The ring is a background layer but it keeps moving, so **do not stack a second moving thing on the ring** (particles, sweep light, gradient
  breathing). With one continuous motion already in play, a second makes the frame unreadable in terms of primary and secondary
- Division of labor with `carousel-3d`: that card is real 3D (`rotateY + translateZ` + backface-hidden),
  cards rotate to the back of the ring, suited to loop-friendly pure display; this card is a 2D elliptical fake depth, with cards always facing the viewer,
  suited to an opener of "ring as the base + a foreground title". For flipping cards use the former, for a title that holds down use the latter
- The demo's eight cards are original generic DOM placeholders (dark product cards + a single fluorescent accent color, with card shadow/light-dark varying with depth), containing no product screenshots;
  when landing, replace the whole block with your own shot card components or real page screenshots, and not one line of the ring's grammar needs to change

## Reference implementation
demos/opening/orbit-ring-title-open/
(OrbitRingTitleOpen.tsx)
