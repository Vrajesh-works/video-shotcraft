---
name: research-card-stack-scroll
summary: Dark paper cards fly into the center along a lower-right axis, one every 12 frames, and pile up, with a 1-frame squash on landing. Only the topmost card is rendered fully sharp with title + authors + abstract; the cards below get progressively blurrier and darker with pile depth, showing only a title bar, and the background horizontal grid moves down in sync as a speed reference.
use_when: Establishing scale for "read a huge amount of material / processed a massive number of documents"; capability shots for research, retrieval and batch-processing products
duration: about 4.8s (144f@30fps)
energy: medium-high (constant high frequency, no burst but sustained pressure)
---

## Intent
What it wants to say is "quantity", but giving 13 cards at once reads as a wall. Turned into an assembly line, cards enter one by one, each one gets read (the topmost is always the one with the full text rendered), and once read it sinks into the pile and blurs. The viewer feels a continuous throughput rather than a static pile. The background grid moving down at the same speed is a speed reference; without it the piling would read as "cards stuck in place and shrinking".

## Motion core
- The timeline uses real frame numbers rather than normalized t: internally `F=144`, each card's local time is `e = t*144 - i*12`, and all choreography (entrance, piling, depth) is hardcoded in units of the `PER=12` frame beat.
- The entrance is a short 6-frame motion: `seg(clamp((e+6)/6), 0, 1, E.outCubic)`. Note the start is `e=-6`, that is, the card starts flying 6 frames before its own beat arrives, with `translateY(-40 to 0)` + `scale(0.94 to 1)`.
- Landing squash: when `e` is in [0, 1.6), the y-axis scale is additionally multiplied by 0.97, pressing for only 1.6 frames, short enough not to read as a deformation and only as "slammed solid".
- Pile drift: after landing `drift = e/12*30`, so each beat moves 30px down and `XOFF=9`px right, forming a slight lower-right axis. The existence of the axis makes the 13 cards a pile with thickness rather than concentric stacking.
- Depth falloff: `depth = min(1, drift/(30*3))` decays fully within three beats, with `blur(depth*4)` + `brightness(1-depth*0.25)`; further down, `(drift-30*3.2)/(30*1.6)` pulls opacity to 0 for recycling.
- Single focus: `focus = floor(f/12)`, and only the card where `i === focus` shows its body (author line + 4 abstract skeleton bars). The other cards' body is set directly to `opacity:0`, keeping only the title: there is always exactly one "card being read".
- Background grid: `translateY((f/12*30*S) % 24)`. The offset is derived from the same `GAP=30` as the card drift, so the grid and the pile move at strictly the same speed; the modulo of 24px makes it loop without a seam.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Beat | PER=12 frames per card, 13 cards | 12f is the lower limit of "tight but legible"; below 8f the title cannot be read, above 20f the sense of scale collapses into card-by-card display |
| Entrance travel | 6 frames (outCubic), lead -6 frames | Travel is half the beat, so each card has settled before the next arrives; with travel at or above PER two cards are in flight at once |
| Entrance offset / scale | `translateY(-40 to 0)`, `scale 0.94 to 1` | 40px relative to a 96px card height is small: the card "drops in" rather than "flies in"; the scale difference is only 0.06, and more reads as a popup |
| Landing squash | 1.6 frames, y-axis x0.97 | 3% is just perceptible; above 6% or longer than 3f it shows as rubber deformation |
| Pile axis | Each beat y+30px, x+9px | The 9/30 ratio sets the axis slope; with x at zero it becomes concentric stacking straight down and the thickness feel vanishes |
| Depth falloff | `depth = drift/90`, blur 0 to 4px, brightness 1 to 0.75 | Decays fully within 90px (3 beats), so only about 3 cards in the picture are ever "half sharp"; a longer decay distance makes the blurred pile below too thick and the picture dirty |
| Recycle window | Fade-out starts at `drift > 96px`, reaching 0 within 48px | Recycling too early shows cards vanishing in the middle of the frame; too late and all 13 are present, raising DOM and blur cost |
| Content coordinate system | Logical 420x250, whole thing `scale(min(W/420, H/250))` | All pixel values are written in the logical coordinate system, so changing the canvas size needs no re-layout; the 296x96 card and 9.5px font size are logical values |

## Known pitfalls
- The card count and beat are bound: `13 cards x 12 frames = 156 frames > F=144`, so the last two cards are still entering at t=1 and the last frame is not a clean static. For a frozen ending, keep the card count within `F/PER - 1` (at most 11 at a 12-frame beat).
- `focus = floor(f/12)` can exceed the card count upper bound (at f=144 focus=12, exactly the last card): after adding cards or changing the beat, confirm focus does not point at a nonexistent index for long, or you get "no card is sharp".
- All time constants are hardcoded on the assumption of 144 frames (`F=144`, `fr=f/F`). Changing the duration must change F too, or the beat stretches with duration and the tight 12-frame feel is lost.
- The titles are 13 realistic-looking paper title placeholders and the `preprint:24xx` numbers are generated from the index; for production replace them with the project's real document titles. The abstract skeleton bar widths generated by `rand(i*5+k)` are deterministic pseudo-random, so do not replace them with Math.random.
- Dark cards (`INK` base + `#2A2A2A` outline) over a `#FAFAFA` light base are a precondition of this contrast. With lighter cards the depth falloff of `brightness(0.75)` is barely visible, and you need to switch to opacity or grayscale falloff.

## Reference implementation
demos/ui-entrance/research-card-stack-scroll/
(ResearchCardStackScroll.tsx)
