---
name: line-carry-transition
summary: Line-relay lateral-move transition. Scene A's progress bar extends out of frame, the camera tracks the line sideways, and as it moves the line turns corners to enclose Scene B's card frame, with no cut anywhere
use_when: Between two scenes with a graphic kinship (progress bar -> card frame, underline -> chart axis); the signature transition slot of a video, the graphic relay from the Catch Me If You Can title sequence
duration: ~6.3s / 190f (progress bar fills 36f + bursts out 10f + lateral move 56f + frame closes 24f + poster in frame 30f + still 24f)
energy: medium
tags: camera
---

## Intent
The three big families in the transition library (travel-through / hidden cut / block)
all answer "how does the scene change". This card's answer is **it does not change at
all: a line leads you across**. After the progress bar fills, its end extends into a
long line that bursts out of the card edge, the camera follows the line sideways
1920px into a new world, the line turns right angles as it moves to enclose Scene B's
card frame, the frame closes and the content fades in, and from start to finish the
viewer's eyes never leave this line. Graphic continuity is itself the transition.
Difference from match-cut: that one aligns shapes on either side of a cut point, which
is still a cut after all; this is continuous drawing, so **there is no cut**. The
line's identity needs narrative logic (the progress bar is "done" so it extends out);
a line with no reason is only decoration.

## Motion core
- A 3840-wide world container translateX acts as the camera, moving 1920px over
  56-112f, smooth in-out (bezier .65,0,.35,1)
- One hand-written polyline path (progress bar 648 + burst-out segment + right angle +
  720x480 rectangular frame, total length 4944), with dasharray evolving the whole
  way and the drawn length driven by segment
- **The crux: during the lateral move drawn = 1144 + cam, so the line grows at the same
  speed as the camera**. The pen tip is pinned at about x=1480 on screen, to the right,
  never leaving the frame and never falling behind. If the speed slips, a viewer who
  loses the line has lost the transition
- **Speed is continuous at every handoff**: progress bar ease-out landing at zero speed
  -> full and held for 6f (state flips to done, checkmark pops) -> burst-out segment
  zero speed at both ends (swift) -> camera in-out starting from zero speed -> frame
  closing in-out catching the camera's landing point at zero speed
- The pen tip is the only accent color dot in the whole video (terracotta r=14 + halo),
  dissolves over 136-142f after the frame closes and is conditionally unmounted (the
  "remove the mask" ruling)
- During the lateral move the world content (cards, dot grid, exhibit labels) gets
  horizontal motion blur at the camera speed (SpeedBlur, <=16px), while the line and
  pen tip stay sharp outside the blur layer; after the line passes, drafting ticks grow
  beneath it, giving the eye a speed reference when only the line is in the frame
  mid-move
- B's exhibit label title is outside the frame and may rise before or after the camera
  arrives; the poster inside the frame must wait until the frame closes (from 136f) to grow in

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Line body | 8px solid ink line, square cap + right-angle miter | Too thin and it gets lost during the move; a dashed line reads as an unfinished state |
| Lateral move ratio | 1920px / 56f (average 34px/f) | For a longer move, lengthen the duration proportionally rather than speeding up; at peak speed >80px/f the pen tip starts to lose track |
| Pen tip position | Frame x~1480 (to the right, about 77%) | Centered reads as "line chasing the camera"; at the edge a single wobble takes it out of frame |
| Corners | Hard right-angle turn, no rounding | A rounded soft turn loses the drafting feel and the Saul Bass flavor is gone |
| Frame closing | Content inside the frame appears only from the closing frame | If content appears before the frame closes, the line's suspense is wasted |
| Ending | After the poster finishes growing, truly still for >=24f | The pen tip ink dot must be conditionally unmounted, and any residue ruins the stillness |

## Known pitfalls
- The demo is a hand-built vmotion render scene (beige paper + ink +
  terracotta; A the render-and-publish progress card -> B this video's poster). The
  parameters are a tuning starting point, not a production-final setting. The first
  real use must be re-verified against real assets
- Relation to draw-svg-trace: that is element-level stroke call-outs (the line belongs
  to an element), while this is a scene-level line relay (the line belongs to the
  camera). They can coexist in one video, but the line's semantics must be consistent:
  either both ink 8px geometric hard lines, or both hand-drawn. Mixing them reads as
  two art styles
- At most 1 time in the whole video. This is a signature transition, not a routine
  one, and on the second appearance the magic is exposed
- The starting point must be a natural extension of an existing graphic component
  (progress bar filling, underline finishing). A line started out of nowhere reads as a
  screensaver
- Sound: one sustained pen scratch as the line grows, one light tap when the frame
  closes (sound-design section 4.5)

## Reference implementation
demos/transition/line-carry-transition/
(LineCarryTransition.tsx)
