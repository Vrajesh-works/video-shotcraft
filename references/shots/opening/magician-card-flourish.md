---
name: magician-card-flourish
summary: On a midnight-blue dark stage a blue starburst flashes for 0.3s (X-shaped needle beams rotating 90 degrees + a central glow radiating small spikes), and the card is shot out of the flash point: spinning at extreme speed along an arc toward the lens, the spin decaying as it approaches, an instant hard freeze (card height 86% of frame height), a light pulse + sheen sweep, and the copy on the right revealed line by line afterward.
use_when: A magical entrance for a single card/poster/cover (opener key visual, product card reveal); pure black dark stage; a burst that needs the ceremony of "conjured out of nowhere"
duration: 156f (flash 0.3s + flight 1.6s + freeze/sweep/copy reveal + hold 3.3s; whole passage 5.2s)
energy: High (a one-time burst, still right after the freeze)
tags: ui-entrance, effects
---

## Intent
A magician flicking a card: a blue starburst flashes past and the card seems to be conjured out of the light. It is shot out
from extremely far at the center of the frame (visually a small dot), flies toward the lens along an arc spinning at extreme speed,
and hard-freezes into a near-full-frame display the instant it reaches the center. The three lifelines of the magic feel: **the flash goes first**
(light is the ritual of the "conjuring", 0.3s short and crisp), **the shooting-out rhythm** (slow takeoff to gather power ->
sudden acceleration kick -> a decelerating arc segment on arrival, slow-in -> burst -> decelerating arc),
**freeze means stillness** (no deceleration tail, no rebound, and 13 whole spin turns guarantee the freeze lands exactly face-on).

## Motion core
- Opening starburst (the final form after round-by-round convergence on the user's reference image IMG_2505):
  - X-shaped **diagonal** needle beams (starting at -38 deg/52 deg), and during the flash the whole thing **rotates dynamically
    90 deg** (easeInOut); long axis 840 / short axis 420 (ratio 2:1)
  - Beams are pure saturated blue (#3f9bff->#2277f2 along the full length, with the white segment kept only at the root 5%),
    three layers per axis: a wide soft glow envelope + a bright main beam + an overexposed thin core
  - The center is **not a white ball**: a tiny bright dot (26px) + a blue glow halo (140px) + a ring of
    10 radiating short spikes of alternating length (slowly counter-rotating against the starburst)
  - Rhythm: brightens over 2.5f -> micro flicker -> collapse, done in 9f (0.3s)
- Shooting-out flight: flash point = landing point (left third of the frame, cx=700), departing from extremely far (scale~0.11),
  true perspective scale=F/(F+z) (z 14000->0); travel curve slow-in (the first 14% of the time covers 6%)
  -> slope jump for the shoot-out -> easeOut(cubic) deceleration; a single sine-hump arc swings out to the upper right (passing through where the
  copy will later sit) and then returns to the landing point; in flight the card carries a ring of blue glow, which motion blur drags into a light tail
- Spin: 13 whole turns around the card's diagonal axis; the first 40% of travel is nearly constant and extremely fast, over the last 60%
  the angular velocity decays by a power of 2.4 (the closer to the lens the slower the spin), and the whole-turn count guarantees a face-on freeze
- Freeze: at f=57 (TAKEOFF+48) everything freezes completely, card height ~86% of frame height; at the instant of landing a ring of blue light pulse in the same shape as the card
  expands outward from the card edge and fades (22f), and the backlight behind the card and the stage key light come on at the same time (the stage is dimmed during the flash
  so the starburst is the only light source)
- Sheen sweep: after the freeze is steady for 8f a sheen diagonal band sweeps once left->right (screen blend, clipped into the rounded corners)
- Card face: a deep navy vmotion "Launch Film" premiere ticket: brand row (mark + lowercase wordmark), the center
  vmotion mark sitting on concentric thin rings + crossed needle lines (the opening starburst "stays on the card"; rings and needle lines start from the mark's outer edge
  and do not pass through the opening of the framing), 58px large title (~100px after the freeze), a mono stub row; a hologram foil
  pad under the mark in the badge area, its hue rolling with the spin angle (streaming light in flight, frozen on the freeze); the center of the card back is also the mark
- Copy on the right (after the freeze): eyebrow NOW SHOWING letterspacing tightening at 63f -> 132px title "Craft / the shot." two lines rising at 67/74f ->
  36px sub-copy "Cinematic product videos, crafted by your agent." word by word at 86f
- The card is laid out at its freeze size (x1.72) and rasterized with CSS zoom, and the flight only scales down, so the freeze frame text is sharp (Q2)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Flash duration | 9f (0.3s, the user's exact value; once 1.5s->0.8s->0.5s, shortened round by round) | The light is a ritual, not the star; >15f steals the card's scene |
| Starburst rotation | dynamically rotates 90 deg during the flash (precedent: a static tilt angle was ruled "I did not see it rotate") | The rotation must be visible frame by frame; >120 deg reads as a propeller |
| Beam color | pure saturated blue along the full length | A white segment that is too long / decays too fast was ruled "not faithful enough"; a gray-leaning cyan-blue was ruled "I want blue" |
| Center | small bright dot + glow + radiating short spikes | **A white ball was ruled out**: the center is an optical glow, not a solid sphere |
| Shoot-out curve | slow-in 14%->burst->decelerating arc | Constant speed / plain easeOut has no sense of power gathered for a "shoot-out" |
| Spin decay | last 60% of travel decelerates by a power of 2.4 | Constant speed to the end was ruled "should decay with distance when near the lens"; whole turn count = guarantee of a face-on freeze |
| Freeze size | card height 86% of frame height (right side left for copy) | The first version at 1.0x was ruled "closer and larger, nearly touching the upper and lower bounds"; a single centered card with no copy can go back to 94% |
| Hard freeze | full freeze, zero rebound | Magic feel = instant stillness; a rebound reads as a physics toy |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- **The chain of precedents on light-effect texture** (global methodology contributed by this card): geometric color blocks were ruled "a 5-cent
  effect" -> remade with optical realism -> game-like + real -> the user gave a reference image for one round of convergence.
  Feedback on texture loses a lot in text, so **proactively ask the user to drop in a reference image**
- Engineering pitfall: thin needle beams **must not go inside CameraMotionBlur**: the rotation is split by blur sampling
  into striped ghosts (a hidden source of the "cheap feel"); render the flash layer independently of motion blur
- Engineering pitfall: the starburst SVG viewBox must be >= beam length + rotation sweep radius, otherwise the end points
  are cropped into straight edges
- Division of labor with card-flip-reveal/deck-deal-flyin: those two cards are multi-card rhythm pieces of flipping/dealing cards;
  this card is a single-card "conjure it out" magic ritual, conjuring one card at a time

## Reference implementation
demos/opening/magician-card-flourish/
(MagicianCardFlourish.tsx)
Source clip: none (custom commission dictated by the user, converged over multiple iterations)
