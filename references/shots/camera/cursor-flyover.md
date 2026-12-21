---
name: cursor-flyover
summary: after a whole-page overhead view, the camera flies in turn to four feature areas for a zoom-in close-up; an SVG cursor arrives a beat ahead to point, each click leaves a ripple and triggers a UI response, and finally the camera pulls back to the overhead
Use for: feature tours of a single-page product: one shot walks the viewer through four feature areas, with the cursor as the "tour guide's finger"
duration: about 8.0s (240f@30fps; overhead 22f · four stops of 44f each (flight 20f + hold 24f) · pull-back 24f · hold 18f)
energy: medium (steady cruise, with the rhythm marked by click ripples)
---

## Intent
A shot-saving alternative to "four features, four cuts": one continuous camera strings four corners into a single visiting route, and the cursor is the viewer's attention proxy: wherever it goes and clicks, the viewer looks. The spatial continuity also lets the viewer remember how the features are positioned relative to each other.

## Motion core
- The demo uses a porcelain light field (cool white + cobalt blue), and a vmotion workbench overview (top bar mark + wordmark) laid out 1:1 natively on a 2400×1500 world canvas: overhead s=0.66 shows the whole picture, close-up s=1.3 (world 32px text -> screen 42px, readable)
- The camera is a lookup-table stepper: CAMS[0] overhead -> four module centers (top left Frames rendered -> top right Shot previews -> bottom right Release flags -> bottom left Top shots), with the `x/y/s` channels interpolated by asymmetric in-out (bezier 0.55,0,0.18,1: crisp start, very soft landing); mid-flight between stops s pulls back an extra ~8% and pushes back in (hop), and directional motion blur is added by screen speed (SpeedBlur amount 0.09, capped at 8px)
- Transform formula `translate(960 − x·s, 540 − y·s) scale(s)`: x/y is the "camera aim point" (world px), and editing the table changes the tour route
- **The cursor is the hand, the camera is the eye**: the cursor moves first (swift 16f, a light arc perpendicular to the displacement, with arc 0 at start and end), the camera starts 2f later and settles in 20f; the cursor "aims" at the target for a beat and then presses (clickAt = start +22f), shrinking to 0.84 over 3f of pressing and then overshooting back; the cursor is drawn in screen space and is constantly 40px on screen
- Each of the four landing points targets a real control, and the click gets a UI response: segmented control 30D -> 90D (thumb slides + the big number's old value slides up and the new value rises from below + 12 bars spring to new heights staggered) / data point tooltip pops with overshoot + leader line drops / switch slides with spring + grayscale progress bar 0 -> 25% / table row tints + accent bar + checkmark draws on
- Each click triggers an 80px ring ripple (18f, scale 0.3 -> 1.5, fading out)
- After stop 4 the camera pulls back to the overhead with smooth 24f and all four states share the frame (the "tour finished" family photo), and the tail pushes in very slowly by 1%

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Close-up magnification | s=1.3 (overhead 0.66) | World native layout; derive magnification backwards from "text to read >=40px on screen", and above 1.6 modules leave the frame |
| Step rhythm | flight 20f / hold 24f | The hold is for reading the feature; under 15f it becomes "swept past" with no "visit" |
| Cursor lead | starts 2f early, arrives 6f early | 0 = the cursor is dragged by the camera (looks like a screen recording); >10f and viewers watch the cursor first and then look for the picture |
| Click ripple | 18f, scale 0.3 -> 1.5 | The ripple is a metronome; the four clicks are evenly spaced (every 44f), pair with four SFX clicks |
| Tour order | top left -> top right -> bottom right -> bottom left | Edit the CAMS / TARGETS tables to change the route; keep adjacent modules visited adjacently, diagonal jumps are dizzying |
| Closing pull-back | smooth 24f back to overhead | Without a pull-back it stays on the last module; the pull-back puts all four states in one frame as a poster |

## Known pitfalls
- When using a real product screenshot, re-mark the TARGETS landing points at the control centers in the screenshot; the screenshot must have native resolution for at least 1.3x close-up magnification (Q2)
- The cursor and the camera are decoupled (a table each), but the start / arrival frame offsets between them must be edited as a pair, or the camera is still moving at click time and the UI response is eaten by the motion blur
- Do not give too much motion blur: for a light-field UI still moving fast at the end of a hop, amount > 0.12 reads as "out of focus" rather than "motion"

## Reference implementation
demos/camera/cursor-flyover/
(CursorFlyover.tsx)
