---
name: glass-pill-dictation-typing
summary: A fixed-width glass pill pops out about 1.25x too large and eases down into place, with a layer of accent-color warm light spread inside it, faint on the left and dense on the right. The cursor leads, then a dictated sentence is typed at a steady pace, and the light (together with the ambient light behind the pill) gradually withdraws with typing progress, ending as a neutral frosted-glass bar.
use_when: The entrance of a voice/AI input box; interaction hint shots of "talk to it"; a quiet transition beat between high-energy passages
duration: about 3.3s (100f@30fps)
energy: Low (the quietest beat of the piece, only the light withdraws)
---

## Intent
"The light goes out as input arrives" tells one very small story: while on standby it glows (waiting for you to speak), and the moment you
start speaking it hands the light over to the text. In 3.3s it does just three things: pop out, type, light withdraws. Any extra action
(bounce, color change, icon animation) stops this beat from being a rest.

## Motion core
- Pill 1240x132, corner radius 66, `padding: 0 20px 0 58px`, **fixed width** (does not stretch with typing);
  dictated text 56px, a 92px round waveform button on the right end
- Entrance `scale 1.25->1`, snappy (strong ease-out) 20f; opacity is full within the first 2f, so it is "there" first and then settles into place;
  for the 14f before settling it carries a 6px->0 depth-of-field blur (the enlarged segment reads as "closer to the lens")
- Material: `backdrop-filter: blur(26px) saturate(1.3)` real frosted glass (the warm light spot behind it gets diffused by it),
  a light-top dark-bottom white volumetric gradient + 1.5px white stroke + a highlight line along the top edge fading at both ends + a dark inner edge at the bottom + two layers of warm landing shadow
- Embedded accent light: `linear-gradient(90deg, a0 -> a.18 @38% -> a.62 @78% -> apricot a.95 @100%)`, faint on the left and dense on the right,
  plus a screen-blended highlight at the lower right. The light is **inside** the pill
- Typing: the cursor leads at f2, characters start at f8 and lay out all 28 characters at a steady 2f per character; the cursor is removed at f66-74
- Light fade `g = 1 - smooth(f10->f72)`, on the same window as typing; `g` drives four things at once: the gradient inside the pill, the warm "sun" behind the pill,
  the floor reflection below the pill, and the waveform button (solid warm -> outlined neutral), with an outer bloom of `60g px`
- The 5 waveform bars have base heights `[30,16,24,13,20]` (high left, low right), with a very light breath of `+-2.4*sin(f*0.5 + i*1.7)` on top

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Pill fixed width | 1240px (about 1.8x the full sentence width) | **Fixed width is the key**: stretching with the text reads as a chip rather than an input bar |
| Entrance scale | scale 1.25->1, snappy 20f | 1.25x is the amount for "dropping back from in front of the viewer"; 1.5x becomes a pop-up window |
| Opacity timing | jumps to full within the first 2f (ahead of the scale settling) | Fading in in sync makes it look like it "gradually appears" and loses that slight sense of physical presence |
| Embedded light | 90deg, 0 -> .18@38% -> .62@78% -> .95@100% | The light must be inside the pill; turning it into an outer glow makes it "waiting for a notification" instead of "waiting for input" |
| Typing | 28 characters, from f8 at a steady 2f per character | Adding an ease reads as "someone is hesitating"; dictation is steady |
| Light fade | 1 -> 0, f10->f72 smooth | Sharing the window with typing is the only causality in the piece: the light yields to the text |
| Ambient light follows | warm light behind 0.15+0.6g, floor reflection 0.22g | If only the pill goes dark and the environment does not change, the "light withdraws" will not read on a bright stage |
| Waveform bars | 5 bars, +-2.4px | At 6px amplitude it becomes the active "recording" state, which contradicts "standby" |
| Cursor | leads at f2, removed at f66-74 | The cursor appearing before the text is the signal that "the input box is ready" |

## Known pitfalls
- backdrop-filter only diffuses the layers **behind** it: the warm light spot must be placed below the pill (drawn first in the same stacking context),
  and when the spot is too far from the pill the frosted glass just looks like a flat white board
- The light-dark contrast of light on a bright stage is much smaller than on a dark stage: the embedded light must reach the apricot .95 saturation, and the ambient light behind must withdraw too, otherwise "the light withdraws" does not hold;
  for a dark-stage version, swap the stage back to near-black and desaturate the light color, no need to touch the curves
- The waveform bars breathe continuously (not controlled by g), so the first and last frame heights differ. When using it as a loop asset, set the frequency to an integer multiple of 2*pi/duration
- Typing progress is `floor(p·len + 1e-6)`; that epsilon prevents the last character from failing to appear on an exact whole number due to float error, so do not delete it
- The two variables WARM / APRICOT are the brand colors shared by the embedded light, outer bloom, ambient light and button; when moving to another project change only these two
- When the sentence length changes, update the fixed pill width (keep it at about 1.8-2x the sentence width) and the typing window in sync

## Reference implementation
demos/interaction/glass-pill-dictation-typing/
(GlassPillDictationTyping.tsx)
