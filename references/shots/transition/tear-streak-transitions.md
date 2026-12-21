---
name: tear-streak-transitions
summary: Tear transition. Glitch-displace noise tearing (16 horizontal strips jitter out of register with a hard cut in the middle), a strip-level tear with a digital-glitch meaning
use_when: High-energy page change: digital glitch / fracture semantics; a strip-level tear where page integrity stays intact and energy is maxed
duration: prior state >=40f + tear 16-24f + ending >=40f, about 4.5s (135f)
energy: high
tags: effects
---

## Intent
This card covers the **strip-level tear**: the page is sliced into horizontal strips
moving at high speed, but each strip's content stays whole. This is a taste dividing line
drawn by repeated rulings: the shard-type transitions were rejected three times in a row
(doom-melt vertical strips falling, pixel-dissolve squares flipping to black,
facade-block bricks tumbling were all eliminated) and the strip type passed. Shards read
as "the page is being destroyed", strips read as "the page moving at high speed":
integrity intact yet energy maxed. Tearing sideways: strips jitter left and right out of
register + two-color silhouette ghosting (a restrained version of RGB split: two
single-color silhouettes of the same page content, using only the frame's two accent
colors, offset by +/-12px). It suits system glitch / instant jump semantics. The demo uses
it for a state jump of a "release console going from Rolling out 99% to is live".

## Style selection
| Style | Approach | Use |
|----|------|----|
| A glitch-displace | 16 unequal-height horizontal strips (outer crop + inner full-page translateY registration), each strip's translateX driven by the library's seeded hash h(i*31+f*7) jittering +/-70px, overlaid with two-color silhouette ghosts + scanning bright lines; a hard cut to page B in the full-amplitude jitter at 54f, then jitter another 6f until it returns to position at 60f | Glitch / fracture semantics; state jumps (going live, switching versions); a violent page change before a climax |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Jitter amplitude | +/-70px, energy assigned per strip (about 20% still / 30% full amplitude / the rest light tremor), displacement pushed to the extremes through exponent 0.6; a full page is laid underneath to prevent seams showing the base | On the peak frame the strip offsets must be obvious to the naked eye, as a +/-12px level cannot read as a tear; everyone jittering at the same amplitude looks like water ripples |
| Envelope | 44-47f out-cubic surge -> plateau -> 54-60f linear dissipation | Impact ruling: spread is out-cubic, dissipation is linear |
| Ghosting | +/-12px two-color silhouettes (accent-color single-color copies of the page content, screen blend, offset along with the strip, given only to strips with a large offset) | Without ghosting it is only jitter, not glitch; the silhouette draws only the content and not the base, so it does not go gray on a dark field |
| Cut edge / scan lines | A 1.5px bright line on the top edge and a 3px dark gradient on the bottom edge of strips offset >25px; 2 random-height full-width scanning bright lines per frame | Drawing bright edges on every strip reads as ruled paper; give them only to heavily torn strips |
| Cut point cover | 54f exposure 1.28 / 55f 1.12 + 1.6% full-screen impact zoom recovered in 6f; two thin strips of +/-12px foreshadowing at 30-31f | The foreshadowing is anticipation: the viewer first "feels something is off" and then it tears |
| Mask removal | From 60f the strips, ghosting, scan lines and filters are all conditionally unmounted, rendering bare B directly | opacity 0 does not count as removal; a leftover filter ruins true stillness |
| Ending | 75f (aftermath 40f: zone grid turquoise wave, count, metrics rising + hold 35f) | R1; the aftermath lives only on the page content layer, and no tearing elements remain |

## Known pitfalls
- The demo was tuned on a programmatically drawn dark-field console page (midnight look).
  The parameters are a tuning starting point, not a production-final setting. The first
  real use must be re-verified against real assets; on a bright-background page the
  silhouette ghosting must switch to multiply to be visible
- **Strips, not shards**: later techniques of the same kind are always done as strips.
  Each horizontal strip stays whole and never splits into squares / bricks / independent
  falling objects (the three-time rejection ruling, see Intent)
- A high-energy transition: watch the energy budget when it shares a video with the
  whip-pan / crash family, as high-energy transitions crowded together dilute each other
- The hard cut hides in the full-amplitude jitter (cut at 54f, back in place at 60f); a
  cut point exposed on a still frame loses the glitch's cover
- The strip page must bring its own opaque base (gradient + dot grid), and the vignette and
  grain are drawn only once on the top layer. Transparent strips would ghost against the
  full page beneath, and a vignette that shifts along with the strips gives it away

## Reference implementation
demos/transition/tear-streak-transitions/
(GlitchDisplace.tsx)
