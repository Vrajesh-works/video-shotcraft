---
name: beat-step-list-theme-cycle
summary: A three-channel metronome. On a dark stage a list of adjectives steps up one row per beat, a fixed capsule at the center of the viewport "catches" the next word and changes color, and the whole stage's base color switches on the same beat; the rows, colors and stage lock to the same beat point on three channels.
use_when: Passages of "one product in many temperaments / multi-theme showcase" (modern/playful/expressive style rapid-fire adjectives); the densest passage of the piece; sync to the music
duration: setup 30f + 18f x number of beats per beat + closing hold; 4 beats about 4.7s (demo 140f)
energy: High (one beat every 0.6s with three channels jumping together, a density-type high energy)
tags: typography
---

## Intent
Changing a theme color once is a feature demo; changing it every 0.6 seconds, three times in a row, each time with "selected row + capsule color
+ whole-stage base color" jumping together on the same frame, becomes a metronome. The cheapest variable switch builds the
highest rhythm density in the piece. There are two lifelines: first, **the three channels must lock to the same beat point**; if any
channel is half a beat slow, the "jump together" degrades into three animations each doing their own thing; second, **the boundary between jump and glide**:
the jump takes only the 6f at the head of the beat and the other 12f are completely still. A beat point should "jump" and not "slide", and
a list scrolling at constant speed is just a list.

## Motion core
- The capsule is fixed on the center row of the viewport and **does not move**, while the list translateY steps beat by beat. Visually
  this reads as "the capsule jumps to the next row to catch the new word", but what actually moves is the world, not the capsule
- Beat length 18f (0.6s @30fps ~ 100BPM), the jump window only the 6f at the head of the beat:
  `snap(t) = 1-(1-x)^3.2` (steep ease-out), the remaining frames at rest
- The three channels are driven from one source: the same tInBeat simultaneously feeds the list displacement, the capsule/base color
  rgb per-channel cross-mix, and the capsule squash. One clock, with no curves hung separately on each
- The theme table swaps pairs beat by beat (demo "Make it modern -> playful -> expressive -> BOLD -> yours.":
  bone white/deep espresso -> orange/deep plum -> iris purple/deep indigo -> mint/deep teal -> sunflower yellow/deep navy), the capsule color and
  base color are a matched light-dark pair, not independent random colors; each theme also carries a typeface for the selected word (sans-serif / rounded /
  serif italic / all-caps Futura), switching on the same beat, so the reskin reads as "many temperaments" and not just a color change
- Capsule = lens: outside the capsule is a uniform dim white list, inside the capsule is a clipped copy of the same list (dark text + the theme font),
  and a word changes color and typeface only at the moment it crosses the capsule edge; the capsule width = measured width of the selected word + padding, interpolated along the same tInBeat
- Capsule landing squash: vertical 1.14->0.96->1, horizontal in opposite phase 0.97->1.01->1, completed over the 6f at the head of the beat; at the instant of catching
  the capsule brightens + a same-color glow swells (exponential, retracting in ~3f)
- Unselected words decay by row distance from the viewport center (adjacent rows 42% white, each farther row -15%, slightly smaller type, far rows blurred);
  the top and bottom base color gradients feather the viewport closed; the feather color must follow bgColor in real time, and a hard-coded color gives the game away when the stage changes
- Element-layer echo (optional): a corner theme counter 03/05 and a swatch row change state on the same integer beat, with no whole-frame impact added
- 30f of rest before the first beat as setup: let viewers see clearly "this is a list" first, then start hitting the beat

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Beat length | 18f (BEAT_LEN, change it to change the BPM to match the track) | <12f and viewers have no time to read the word, only flashing colors; >26f and the beat feel scatters into showing items one by one |
| Jump window | 6f at the head of the beat, ease-out exponent 3.2 | A window >10f or a gentle curve turns "jump" into "slide", and the metronome collapses into a scrolling list |
| Beat count | 3-4 beats | With 5+ beats viewers adapt to the rhythm and start to wander; with 1-2 beats the "metronome" persona cannot be established |
| squash | vertical 1.14->0.96->1 / horizontal in opposite phase 0.97->1.01->1 | Remove it and the capsule looks like a sticker changing color; >1.2 bounces and steals the color change's scene |
| Base color span | adjacent theme base colors must have the same lightness and different hues (all dark) | A lightness jump (dark -> light) reads as a screen flash rather than a reskin |
| Setup/ending | first 30f at rest; hold >=30f after the last beat | Without setup the first beat reads as a bug; cutting right at the last beat has no confirmation of "resting on the final color" |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Division of labor with theme-switch-moves: that card is the ceremony of a single reskin (sweep/ripple, one change
  tells one story), this card uses repeated reskins as a beat. Use that card to tell the "dark mode feature" story,
  and this card to tell the "many temperaments / multi-theme volume" story
- **Strongly dependent on sound**: the beat points align with the drumbeat (change BEAT_LEN to match the BPM), and the silent version's three channels
  jumping together read as the interface glitching
- The word list length must be >= beat count + 2: leave unselected words at the bottom of the list as padding, otherwise ending the last beat on the
  last row of the list shows "nothing below"
- Do not decide the reverse-white selected state by "integer beat": during the 6f jump the new word turns black while still below the capsule, which gives the game away.
  The demo uses a capsule lens (clipped copy): the text color / typeface are decided by the geometric boundary, and the color still follows the fractional tInBeat
- The capsule width is hard-coded from the measured width of the selected word (re-measure if the font / size changes), otherwise the text touches the edge or the capsule is half empty
- Theme fonts use system stacks: Chrome does not recognize `ui-rounded`, so the rounded face goes through Arial Rounded MT Bold, falling back to sans-serif if the font is missing

## Reference implementation
demos/rhythm/beat-step-list-theme-cycle/
(BeatStepListThemeCycle.tsx)
Source clip: bear-app 22.3-24.6s
