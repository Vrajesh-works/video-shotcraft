---
name: radial-ripple-phone-chips
summary: on a warm sand base, four layers of concentric circles breathe out of phase like water ripples, the feed on the central phone mockup's screen scrolls slowly by itself, and white chips on both sides spring-pop in one after another and hover
Use for: a "this is it" freeze shot for a mobile product; intro sections with feature points split to the two sides; a product panorama for a film's opening / ending
duration: about 5.6s (168f@30fps)
energy: low (quiet and breathing, with the continuous rise and fall of the concentric circles keeping it from going cold)
---

## Intent
Put the phone dead center with the fewest moves and make it "alive": the concentric circles handle the breathing of the atmosphere, the automatic scrolling inside the screen proves "there is content running inside", and the chips on both sides name the features. Each of the three layers of motion is extremely slow, and only stacked together do they avoid looking still: this is the standard recipe for a product freeze shot.

## Motion core
- Demo picture (look = sand, with the vmotion shot library feed inside the phone): laid out at native 1080p size (not enlarged through DesignStage), the phone 430×900 takes 83% of the frame height, and at the bottom left the shot-engraving mark + vmotion wordmark rise after the two chips have settled, ending on a product poster
- 4 layers of concentric circles (2240/1760/1280/840px, #dccbb4 -> #f2eadf from dark to light, the outer two running off-frame and filling it) each do `scale 1 ± 0.06`, running 1.5 sine periods over the whole video, with a phase difference of 1.7 rad between adjacent layers: the phase offset is the key to "ripples" rather than "uniform scaling"; each layer has a lit top edge + a white hairline outer rim, and a warm white soft glow at the center holds up the phone
- Phone: warm titanium metal bezel 12px + black edge 9px, 70px corner radius, Dynamic Island / side buttons / slanted glass reflection, two layers of ground shadow; it rises from 90px below with snappy over 0-26f, with the shadow tightening as it lands
- The feed on screen is designed for the shot: a big title + featured large card + 8 episode cards (geometric illustration cover / title / duration · show / listening progress), with a mini player bar always docked at the bottom (progress advancing at constant speed, waveform lightly jumping deterministically), and a screen-color fade layer below the status bar and below the player bar
- Feed `translateY 0→−560px`, window `t 0.08→0.98` **constant speed with no easing**
- Chip pop: `springAt(t0, damping 13, stiffness 190)` drives scale 0.8 -> 1 (one visible overshoot), at the same time moving out 28px from the phone's side with snappy and opacity jumping to full in 5f; left chip from 37f, right chip from 67f
- After the pop, a `sin` hover of ±8px (2 periods per whole video) follows, phased in by a 24f smooth starting 18f after the pop: it does not start drifting the moment it lands

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Concentric layer count / size | 4 layers 2240/1760/1280/840px (1080p) | 3 layers cannot fill the frame; the outermost layer must run off-frame, otherwise it reads as a round color swatch |
| Breathing amplitude | scale 1±0.06, 1.5 periods per whole video | 0.06 is already the ceiling; at 0.1 it reads as a "pulse animation" rather than ripples |
| Phase difference | 1.7 rad between adjacent layers | Identical phases = the whole block enlarges and shrinks; only a 1.7 offset gives the illusion of waves spreading from the center |
| Phone shadow | close contact shadow 0 4px 10px + far shadow 0 40px 80px -20px + ambient shadow 0 90px 140px -40px (sand.shadow carries hue) | The shadow is the only basis for the phone "floating on the waves"; remove it and it goes flat |
| Auto-scroll | translateY 0 -> −560px, t 0.08 -> 0.98 constant speed | Adding an ease immediately reads as "someone is swiping"; constant speed is autoplay |
| Chip pop | spring damping 13 / stiffness 190, scale 0.8 -> 1, move out 28px | The overshoot is the whole texture of "popping out"; damping >20 flattens it |
| Chip timing | left 37f / right 67f (1s apart) | Appearing together reads as two labels; staggering gives the rhythm of "saying them one by one" |
| Chip hover | ±8px, 2 periods, fading in over 24f starting 18f after the pop | Amplitude over ~12px competes with the breathing of the concentric circles |
| Chip font size | 36px / 600 weight + a 60px accent-color icon circle | At 1080p the chip is text to be read; do not go back to sticker sizes of 12-20px |

## Known pitfalls
- The chips are positioned against the outer edge of the phone with `right: 1920 − PX + CHIP_GAP` / `left: PX + PW + CHIP_GAP`; after changing the phone width PW the chips on both sides follow automatically, but confirm that the outer edge of a chip with long copy is still within the 96px safe margin
- The feed on screen is placeholder content of fake entries; when switching to real screenshots on adoption, the total height must be greater than "560px + screen height", otherwise scrolling to the bottom shows blank
- The phone screen is only ~390px wide: keep episode card titles to ~18 characters and meta info `nowrap + ellipsis`, otherwise wrapping makes the card taller
- The concentric circles are solid fills stacked (not outline rings), and the layer order must be appended from large to small; in the wrong order only the largest layer is visible
- ACCENT (the default sand terracotta #c4552d) applies to the covers / progress bar / play button on screen and the chip icons; to switch to a project's brand color, change just this one variable to reskin

## Reference implementation
demos/effects/radial-ripple-phone-chips/
(RadialRipplePhoneChips.tsx)
