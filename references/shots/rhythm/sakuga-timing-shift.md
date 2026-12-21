---
name: sakuga-timing-shift
summary: One beat on threes switching to one beat on ones. The element first moves in a flip-book staccato of one step every 3 frames, and at the climax it switches to a frame-by-frame silky sprint; the frame-rate-quantized sudden change is itself the attraction.
use_when: Emphatic displacement of a single element (card entrance, a metric crossing the line); passages that need the contrast of "handcrafted feel -> climactic burst"
duration: 150f (5s)
energy: Medium-high
tags: ui-entrance
---

## Intent
Time-axis manipulation in the library already has speed-ramp-freeze's freeze-and-unfreeze and hit-counter's local frame hold.
This card is of another kind: **what changes is not speed but the frame rate itself**:
the staccato segment is driven by frame q=floor(f/3)*3, so the element moves one step only every 3 frames (a 10fps flip book),
and from the switch frame on it is driven by the raw f frame by frame, a silky sprint. The dullness of a beat on threes and the smoothness of a beat on ones
are cut against each other on the same screen, the timing direction of Japanese animation (shooting on 3s / on 1s). The staccato segment
does not read as low quality but as handcrafted, and the switch point is the climax marker.

## Motion core
- Staccato segment: q = Math.floor(f/3)*3 as the driving frame, position linear X 140->1180,
  16 key drawings, each step ~69px; the pose freezes with q: sin(q) rotate +-5 deg + alternating squash/stretch
  (0.97/1.035) + a high-low small hop (-18/-2px), a different look each step
- Switch at f48: two "impact frames" (the picture inverted to an ink base + speed lines concentrated on the card as the focus) serve as the climax marker,
  after which it is driven by the raw f continuously, Easing.out(poly(4)) a high-initial-speed sprint turning back to the center + 40px overshoot
  + 6f rebound, with a landing squash of scaleX 0.92 / scaleY 1.07
- The sprint segment's motion stretch is driven by the position-difference velocity (scaleX peak ~1.3 / scaleY 0.9),
  with 9 horizontal tapered ink speed lines behind it, length proportional to speed, **conditionally mounted**: removed once the speed is low
- Timing annotations in three places in sync: the corner badge "ON 3s / on threes" -> "ON 1s / on ones" (pop 1.25x,
  the hand-drawn underline re-traced every 4 frames to boil, frozen after f=108); the bottom "exposure sheet", on threes, writes the key drawing number only every 3rd cell,
  with a vertical line in the cells between (= reuse the previous drawing), and on ones every cell has a number, so viewers directly see how many drawings are drawn per second
- Picture: a paper-look drawing sheet (registration holes, pale blue pencil safe frame/crosshair), the subject a vmotion product card with 5px ink lines + hard-edged
  cel shadow (30fps · every frame, crafted); the hold segment after f74 pushes in very slowly by 2%

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Timing | staccato segment floor(f/3) (on threes) | /2 lacks the staccato feel, /4 and above reads as the player freezing |
| Per-step displacement | ~69px (back-derived from total travel 1040 / 15 steps) | <30px reads as stutter and dropped frames, not staccato: the lifeline |
| Pose between steps | sin(q) rotate +-5 deg + alternating squash/stretch + a high-low small hop | Pure-displacement staccato with no pose change looks like a bug, not a flip book |
| Switch frame | f48 (staccato : sprint ~ 3:2) | The switch must complete in a single frame; any tweening ruins the "change of timing" feel |
| Sprint easing | Easing.out(poly(4)) + 40px overshoot + 6f rebound | The initial speed must be fierce, to maximize the contrast with the staccato segment |
| Ending | hold 70f after landing (keeping only a 2% very slow push), the corner badge boiling frozen at f108 | A leftover boil ruins true stillness (the same family as the feTurbulence unmask precedent) |

## Known pitfalls
- The demo was tuned with a hand-built drawing paper + cel card. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- The impact frames are a full-frame-level impact (counted under R4), a shot gives it only once at the switch point, and only for 2f
- The single-time-manipulator-per-shot precedent: mutually exclusive with the frame holds of speed-ramp-freeze / hit-counter,
  and one shot can have only one thing moving the timeline
- Each staccato step must displace >=30px for the "stutter" to read; micro-step staccato reads as render frame drops,
  which is the lifeline of this card; if the stride is not enough, shorten the total duration to get a larger stride
- The switch point must be annotated (corner badge "ON 3s"->"ON 1s", the exposure sheet cells or a sound hit,
  sound-design section 4.5); without annotation viewers only feel "it got faster" and cannot read the "change of timing"

## Reference implementation
demos/rhythm/sakuga-timing-shift/
(SakugaTimingShift.tsx)
