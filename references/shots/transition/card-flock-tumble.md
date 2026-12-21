---
name: card-flock-tumble
summary: Three UI page cards tumble in 3D from a thin side edge and line up into a staircase (clear throughout, one continuous spline, silky smooth). After settling they keep rotating slowly without stopping, then quickly collapse into the center, burst out a single turbulent smoke ring that expands, and a giant word sweeps across to close
use_when: Energy climax section (burst transition from a group of feature pages to the brand slogan); neon / aurora dark-field tone; a section that collapses "multi-page capability" into one sentence
duration: tumble ~1.5s + slow-spin showcase ~0.3s + collapse 0.3s + smoke ring + giant word ~2s; whole section 4.5s
energy: extremely high (use as the energy peak of the whole video)
---

## Intent
The three page cards are flung like playing cards, tumble through 3D space and line
up, pose once settled, are then instantly sucked into the center and burst out a
smoke ring, and the giant brand word emerges through the ring. "Capability showcase
-> energy collapse -> slogan burst" in one breath. There are three crux points:
**silky** (side edge -> tumble -> settle is one Catmull-Rom spline with continuous
derivative, and the jerks of piecewise interpolation get noticed), **never stop**
(after settling, keep a low angular velocity slow spin until the collapse. A still
segment was rejected with "don't stop, keep rotating", since the climax has no still
frames), and **clear throughout** (motion blur / depth-of-field blur all removed,
rejected with "don't add blur effects").

## Motion core
- Tumble: each of the three cards follows a Catmull-Rom spline k0 (near-90 degree thin
  side edge) -> k1 (mid tumble) -> k2 (staircase settle), driven by Easing.out(cubic), ~44f
- Settled slow spin: idle drift ry +0.34 deg/f, rx -0.1 deg/f, rz +0.05 deg/f (14f
  squared ease-in to avoid a jerk joining the spline), not stopping until the collapse moment
- Collapse: 10f Easing.in(quad) accelerates straight from the slow-spin pose into the
  center while shrinking, opacity stays full for the first 60% (the "sucked in"
  motion must be clearly readable)
- Flash core: on the same frame the suck-in arrives (70f) a white-hot core in the center
  + a 12% full-screen light overexposure, 6f exponential decay, and the ring grows out
  of the flash core. It fills the energy gap between the collapse and the giant word.
  Only radial light is used: no geometric stroked ring and no particles (both were
  rejected in past rulings)
- Smoke ring: **a single one** (multiple rings were rejected), three feTurbulence
  displacement groups (ragged edge / bright patches / dark patches) + a top cream
  peach -> pink -> purple gradient (aurora color band), screen blend. Broken ragged
  edge, light and dark patches, decelerating outward expansion that grows slowly,
  very slow decay so it lingers, no water-surface light at the center; zero particle residue
- Giant word: it "slams" in 4f after the collapse (74f). 14f snappy from 1.22 down to 1,
  letter spacing tightens from +0.06em to -0.025em, then keeps growing very slowly.
  Solid white-hot core -> pale purple vertical gradient fill + pink-purple double-layer
  bloom (brighter at the instant of landing, then falling back), 282px italic spanning
  about 80% of the frame width. An eyebrow title inside the ring above (demo:
  vmotion logo drawn on + lowercase wordmark) and a 44px tagline below (a short
  brand phrase) rise staggered, and the last frame is a release poster
- Background: two rows of 300px single-color pale purple outlined text walls drift
  slowly in opposite directions + one aurora key light behind the cards lifts the card
  group. At the collapse the text walls shrink toward the center with the suck-in and
  fade out. The card group, the collapse point, the ring center and the giant word share
  one center (frame center moved down 30px)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Spacing / size of the three cards | Heavily overlapped into one staircase stack, scale 1.6-1.74 | Ruling from two rounds of added strength: "closer, and bigger". The staircase must read as one group, not three cards |
| Settled slow spin | ry ~0.34 deg/f continuous | **Must not be still** (ruling); >1 deg/f reads as not yet settled |
| Collapse duration | 10f ease-in | The 22f version was rejected with "make it fast"; fading opacity early = the suck-in is unreadable (rework ruling) |
| Smoke ring | Single ring, turbulent ragged edge, very slow decay | Multiple rings rejected; smooth neon ring / particle version rejected. Build the turbulent texture against the original's dense frames |
| Blur | Zero blur throughout | Adding blur to the tumble / collapse was rejected both times |
| Spline | One Catmull-Rom running through | Piecewise lerp has speed steps; "silky and fluent" was the verdict's own words |
| Giant word entrance | 4f after the collapse arrives, 14f snappy 1.22 -> 1 + letter spacing tightening | The original version waited 14f before the word appeared, leaving a stretch of black field with only a small ring in between, and the climax lost its breath; a slow scale-up (0.7 -> 1 / 34f) reads as a fade-in rather than a slam |
| Flash core | Radial white-hot core + 12% full-screen light overexposure, 6f decay | Without it the ring looks like it popped out of nowhere; adding a stroked bright ring instantly looks cheap (same ruling as the smoke ring) |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- Smoke ring texture ruling: a clean graphic ring (stroked circle / concentric waves)
  was rejected for three rounds. The final version has the feTurbulence turbulent
  ragged edge checked frame by frame against the original's dense frames, "make it the
  same". The remaining gap is that the noise field is static (whole-body rotation +
  growth) with no per-frame turbulent scrolling, so up close the sense of flow is weak
- The smoke ring is the aftermath of the energy collapse, not a celebration hit point.
  Adding particle confetti is forbidden

## Reference implementation
demos/transition/card-flock-tumble/
(CardFlockTumble.tsx)
Original source: clickup-30.mp4
