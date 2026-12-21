---
name: circle-match-iris
summary: Circle-center match iris cut. The iris bursts open from the center of a circular element on the page, and the circular chart on the new page inside the iris attaches to the same circle. The match cut gives the iris a semantic anchor
use_when: Seams with a circular element in the foreground (avatar / icon / round button) and a circular subject in the background (donut chart / ring progress); a transition technique card
duration: 5.5s / 165f (entrance + focus 40f + wind-up 7f + circle attach and iris open 37f + sweep 58f + still 47f)
energy: medium-high
---

## Intent
An ordinary iris (the original glossary entry) opens from an arbitrary point, and the
viewer only reads "the page changed". This card welds it to a match-cut: the iris must
burst open from the center of a **real circular element** in the foreground, and the
new page growing inside the circle has a circular chart that attaches to exactly the
same circle. What the viewer sees is "the avatar's circle turns into the chart's
circle", and the circle itself completes the narrative (this person -> this person's
data). This is how a match-cut lands in a UI context: it relies not on a compositional
coincidence but on a semantic circle-to-circle match. Like the three travel-through
styles, the background is already present inside the foreground in advance, but the
anchor here is an abstract shape rather than a container.

## Motion core
- **The circles of the two scenes being strictly concentric is the crux**: the anchor
  center is hard-coded as one set of constants (demo: CX=540, CY=540 = leaderboard row
  left edge + inner padding + rank column + avatar radius), and the avatar, ripples,
  clip-path circle, new scene ring and dial all reference the same set of constants.
  Computing coordinates separately for each will inevitably put them off center
- Focus guide: the other rows are dimmed to ~32% brightness and the anchor's row is
  lifted; the avatar does two scale pulses + two expanding halos (18f / 30f); the
  camera pushes in 3% slowly with the anchor as transform-origin (the anchor does not
  move on screen), and at 40-47f the avatar shrinks to 0.9 as anticipation
- **Circle attach = a solid disc hollowed out into a ring**: at the instant the iris
  opens the new scene ring's stroke width = its diameter (it looks exactly like that
  solid avatar), over 28f the radius goes 36 -> 300 and the stroke shrinks to 44px
  (expo-out), the color fading from fluorescent solid to a dark track. Iris radius =
  ring outer edge + an ease-in accelerating outward expansion (adding 2400px over
  54-84f), so it is "the ring pushes the iris open". The circle attach must therefore
  happen before it fills the screen
- The old page is simultaneously scaled up 1.03 -> 1.22 around the anchor and dimmed
  (ease-in), with a ring of cast shadow around the iris outer edge + a fluorescent lit
  ring that appears only in the early stage of the opening. The new scene "presses"
  on top of the old page
- Ring sweep: strokeDasharray = sweep x circumference, rotate(-90) so the stroke starts
  at the top, slow start and long tail to 87% over 60-118f, the 200px center number
  counts up in sync with the sweep, and the arc-head soft glow follows the pen tip

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Anchor pulse | 2 times scale 1 -> 1.16 + two halos expanding (start at 18f / 30f, 22f each) | Without the focus guide, viewers cannot find the circle center at the instant the iris opens |
| Circle attach | Solid disc -> ring: r 36 -> 300, stroke 72 -> 44px / 28f expo-out | If the ring and the iris each grow on their own, "the avatar turns into the chart" cannot be read |
| Iris expansion | Ring outer edge + 0 -> 2400px / 30f bezier(.62,0,.32,1) | Faster than 20f and the circle attach cannot be read; a center offset >10px gives it away at a glance |
| Old page pushed away | scale 1.03 -> 1.22 + brightness 1 -> 0.45 / 34f ease-in | If the old page does not move, the new scene looks like a circular sticker pasted on top |
| Sweep | to 87% over 60-118f, bezier(.4,0,.12,1), number counts in sync | A number out of sync with the sweep reads as two separate animations; too fast (<40f) and the number cannot be seen climbing |
| Ending | Still for 47f after the sweep completes (only the dial's 0.06 deg/f slow spin + arc glow breathing remain) | R1 |

## Known pitfalls
- The demo is a hand-built vmotion weekly output leaderboard (dark field
  fluorescent green; scene A creator ranking -> scene B this week's output goal ring).
  The parameters are a tuning starting point, not a production-final setting. The first
  real use must be re-verified against real assets
- On real assets, measure the anchor coordinates from a screenshot (devtools / ruler).
  What you measure is the element box, not the visual circle center. For an avatar
  with inner padding, take the content circle's center. After measuring, render a frame
  and if it does not line up, adjust the constants. Do not trust the first measurement
  (same as the cavity-center ruling in transition-travel's A-letter cavity travel-through)
- The foreground anchor must be a **true circle**: with a rounded square (border-radius
  < 50%) as the anchor, the square-to-circle mismatch at the instant the iris opens
  looks fake at a glance. When the anchor in a real screenshot is a rounded square,
  first cover it with a same-color patch and then lay a true circle over it
- The semantics must be paired: avatar -> personal data, product icon -> product
  metrics. Circle to circle is only the form; "this circle's content turns into its
  expansion" is what makes the match cut work
- One style per seam, same rule as shot-transitions. This card has its own chart growth
  segment, so do not stack more entrance animation on the new scene inside the circle

## Reference implementation
demos/transition/circle-match-iris/
(CircleMatchIris.tsx)
