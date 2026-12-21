---
name: dataviz-landscape-open
summary: A dark-stage opener of tributary flow lines forming a landscape. Many flow lines merge into one trunk, fictional ID labels float on the lines, and the camera flies over at low speed with heavy depth of field.
use_when: Brand-level abstract openers (the "data universe" metaphor), followed by a bright-stage product passage or a wordmark; division of labor with glow-flyline-moves: that card is the connector narrative between cards inside a passage, this card is a full-frame landscape dedicated to openers
duration: 5-8s (an opener ambience passage, at most once per piece; demo 180f)
energy: Low open, slow rise (a starting position, leaving room to climb)
tags: data, camera
---

## Intent
A category of brand-level opener proven by the opening of the Linear Releases launch film: shoot the data world behind the product
as a **dark-stage landscape**. Tributary flow-line bundles merge from deep in the frame into one trunk (the metaphor of "countless workflows
merging into one product"), and the realism comes from three things: (1) fictional issue/task ID labels
float on the lines (the demo uses vmotion shot numbers + camera-move names: each tributary is one shot, merging into one finished film) (viewers recognize "this is the kind of thing I see every day"); (2) heavy depth of field: a near-field large out-of-focus
stream passing by, mid-field labels clearly readable, far-field fading out, and the three layers of depth let a flat SVG read as space;
(3) a low-speed, steady camera flyover: this is an ambience passage, not a showing-off passage, and the sense of speed is left to the shots that follow.
Compliance basis for hand-built UI: it is not a replica scene (this picture does not exist on any page), so under the revised version of
core principle 1 it goes through the quality + clarity-of-expression gate.

## Action phases
| Phase | Frame range (@30fps reference, demo 180f) | Content |
|------|------|------|
| 1 Growth | f0-70 | The trunk is drawn on from near to far toward the vanishing point (36f out-cubic, with a light dot at the pen tip), and tributaries grow from off-screen on both sides staggered 4-6f, merging tangentially |
| 2 Flyover | f0-180 | The camera flies forward at low altitude along the river course + a slow lateral drift (overlapping the growth period), labels stand up unevenly staggered over f44-96, and bright pulses on the finished lines flow toward the confluence point |
| 3 Handoff | f104-180 | Labels stop being added; a glow of accent-color light lights up at the vanishing point and a large title lands in the sky; the camera decelerates to a stop on a bezier, hold >=30f |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Bundle scale | 8-14 tributaries merging into 1 trunk (demo 11, including 1 near-field tributary that grazes the lens) | Beyond ~16 lines it reads as a screensaver / tech template; the trunk must be unique (the landscape version of the single-hero principle) |
| Landscape projection | Lines are drawn on a true perspective ground plane: pinhole projection `sx = 960 + F·(X-camX)/Z'`, `sy = horizon + F·camH/Z'`, F 1100, camera height 220, horizon at 0.39 of frame height | A flat SVG panning sideways needs three layers of parallax faked by hand; true projection gives near-large-far-small, parallax and convergence for free |
| Confluence topology | Tributaries merge into the trunk tangentially on a bezier (tangent at the merge point = trunk tangent), and the trunk's heading puts the vanishing point in the right third of the frame | A perpendicular junction reads as a circuit diagram, not a river system; a vanishing point in the center is a stiff composition |
| Depth of field | Layered segment by segment by projected depth: Z' <~1000 goes into the blur layer (blur 11px, line width x1.3), mid-field sharp, Z' >2600 starts fogging and fading; line width = world line width·F/Z' | If the near field is not defocused it reads as a wireframe diagram; if the far field does not fog it bunches into a bright clump at the horizon |
| Camera flyover | Fly forward 950 world units / 180f, bezier(0.3,0.3,0.55,1): already flying at the open, decelerating to a stop in the tail; with a lateral drift of -140->110 on top | Faster becomes a chase shot (that is crash-zoom's job); with forward push only and no lateral drift the near/far offset is weak |
| Line drawing | Each line is sampled at equal arc-length intervals and drawn segment by segment (per-segment line width/opacity), **butt end caps** | Round end caps overlap a ring at every seam on a semi-transparent line, so the whole line reads as a string of beads |
| Sense of flow | After growth completes, narrow-peaked bright pulses drift slowly along the lines toward the confluence point, shown only in the mid and far fields (a near segment is very long on screen and per-segment light/dark reads as steps) | With no flowing elements after the growth period, the second half degrades into a "route map flyover" rather than "data flow" |
| Labels | 5-9 in the mid field (demo 6): an accent-color square pin lands on the line + a short post + a monospaced ID pill, scaled in perspective by 1500/Z' (clamped 0.7-1.7); far ones are drawn first and near ones last | **The world height of the post must be far below the camera height**: when post height ~ camera height all labels project onto the horizon and bunch into one row; positions must be checked frame by frame via projection so that neither the start nor the end overlaps |
| Growth rhythm | The trunk goes first over 30-40f out-cubic, each tributary staggered 3-6f | Growing everything on the same frame reads as a loading animation |
| Ending | Labels stop being added >=15f before the handoff frame and the camera decelerates without slamming the brakes; the title (eyebrow + two lines at 108px) rises word by word | A hard brake in an ambience passage is a visible jolt (same source as the glow-orb convergence precedent) |

## Known pitfalls
- Borrowed from: the Linear Releases opener (evolution round #3 breakdown #7), a single sample
  - parameters are given as ranges, not dogma, and the first production use re-verifies on real assets
- Do not use it adjacent to glow-flyline-moves: both cards are "glowing lines on a dark stage",
  and back-to-back they read as the whole piece knowing only one trick; if both are needed in one piece, leave >=2 bright-stage shots in between
- Dark-stage entry and exit cost the same as the glow card: when connecting to a bright-stage product passage, use the shot-transitions hidden-cut family as a pad,
  and do not hard-cut between light and dark
- Pure white lines at full brightness blur into a spider web; spread the brightness by layer (see the parameter table), the mid field is the star layer;
  give the trunk/tributaries a 1-2px micro glow (soft glow) to press out the "glowing line" atmosphere, and with no glow at all it reads as a wireframe diagram (within the single-point light effect allowance of Q4)
- Label font size must be >=18px equivalent at the target frame size, otherwise "readable" degrades to decorative noise (same source as Q6)
- Sound: lay a riser / low-frequency pad as a bed, and do not tick each label as it floats up (batch items do not sound individually,
  same source as S2); give the handoff frame one whoosh/impact to hand over to the next shot

## Reference implementation
demos/opening/dataviz-landscape-open/
(DatavizLandscapeOpen.tsx)
