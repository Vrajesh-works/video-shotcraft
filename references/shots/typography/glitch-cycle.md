---
name: glitch-cycle
summary: One row of monospace slots cycles through 4 status phrases; each phrase's head and tail are fully scrambled by a probability keyframe [1,0,0,0.1,0,0,1], with occasional single-character jitter in the middle, and at the switch instant RGB split and whole-row displacement are overlaid; the last phrase's probability closes to 0 to ensure a clean ending
use_when: Status broadcast for loading / build / deploy processes; the "system narration" of a technical title sequence; a bottom-layer stretch that needs machine-voice pacing to push time forward
duration: about 5.6s (168f@30fps; in the demo each phrase is 38f, and the last one continues to the end of the piece as the ending hold)
energy: medium-high (continuous high-frequency noise pulses, the switch points are the peaks)
---

## Intent
The clumsiest way to broadcast status is four lines of text fading in one by one. The cycle squeezes them into **one slot**:
the head and tail of a phrase "melt down" and then "solidify" with scrambled characters, while the middle is almost clean with only an occasional twitch. What the viewer reads
is "the system is advancing step by step", not four independent pieces of copy. Scramble density is this card's grammar:
dense = switching, thin = resting in this state. A progress bar at the bottom strings the four beats into one timeline,
and the last phrase closes the probability to 0, ending as soon as it settles.

## Motion core
- The slots are pre-built as `MAXCH` spans according to the longest phrase (`min-width:0.66em` fixed slot width),
  with shorter phrases padded symmetrically with spaces on both sides (the row is centered): **characters are not added or removed, only their content changes**, and the whole row never reflows
- Time segments are divided equally: `slot = floor(frame / SLOT)`, in-phrase progress `p = (frame - slot*SLOT)/SLOT` (demo SLOT=38f;
  the last phrase runs `KF_LAST` on the same 38f and then stays clean until the end of the piece, leaving ~28f for the ending)
- The glitch probability keyframes `KF=[1,0,0,0.1,0,0,1]` are linearly interpolated by p: **1.0 fully scrambled at the start,
  0 in the middle, rebounding to 0.1 at about p=0.5 (an occasional character twitch), and back to 1.0 at the end melting into the next one**
- The last phrase uses its own `KF_LAST=[1,0,0,0.1,0,0,0]`, with the end probability returning to zero -> the picture is clean at t=1
- Per-character decision: only when `rand(i*31 + bucket*17 + slot*97) < g` is it replaced with a character from the glyph pool,
  and the hit characters randomly take an accent highlight color or a dark color (demo aurora: pink / dark purple); `bucket = floor(frame/2)`,
  i.e. re-rolled every 2 frames
- Whole-row jitter and RGB split intensity are all multiplied by g (values in 480 design coordinates; the demo is native 1920, phrase 104px): `jx = +/-g*10`px
  (demo +/-g*36), `jy = +/-g*4`px (demo +/-g*10), `text-shadow` offset `g*3`px to left and right (demo pink / ice blue each g*10,
  only enabled for g>0.04): **one noise-density variable simultaneously drives character swap, displacement and chromatic dispersion**, so the three never fight; when g>0.25 the same g
  also drives a horizontal tear band (the row cut into three sections, the middle one shifted sideways, the band height re-rolled every 2 frames), and when g>0.45 3 pixel-block afterimages are stacked on
- Demo layout: a status line on top (pulse dot + RENDERING / project name / render number), thin brackets at the four corners of the slot, and a 1100px progress track below
  running linearly to full (laid underneath independently of the four beats, three four-beat ticks + a glowing head) + `STEP n/4` / percentage (tabular-nums);
  when the last phrase cleans up it gets one soft bloom (given to the protagonist only once), and after the progress is full the status turns to RENDERED, the dot turns solid, and then an accent-color credit line rises (vmotion logo + brand name)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Phrase list | 4 phrases, the longest 17 characters (demo `LOCKING BEAT GRID`) | 42f per phrase is the lower bound for "being able to read one state"; with 5 or more phrases, a single phrase under 34f shows the viewer only a flash |
| Probability keyframes | `[1,0,0,0.1,0,0,1]` (6 segments) | The 0.1 in the middle is the evidence of being "alive"; delete it and the middle of the phrase is stiff; raise the 0 segments to 0.3+ and the whole piece smears into glitch |
| Re-roll frequency | Every 2 frames (`floor(frame/2)`) | Changing every 1 frame smears into a gray band; at 4 frames or more the scramble can be clearly seen to be "another word" and does not look like noise |
| Jitter amplitude | `x +/-g*10` / `y +/-g*4`px (480 coordinates; native 1920 about x3.6) | x larger than y is the key to horizontal tearing (proportional jitter reads as an earthquake); beyond ~2 character widths the whole row jumps out of the slot |
| RGB split | Red on the left and cyan on the right each `g*3`px, threshold g>0.04 | This is the identity card of "electronic glitch"; with no threshold the 0.1 probability in the middle makes the text have fuzzy edges all the time |
| Slot width and font | SF Mono 26px (480 coordinates; demo native 104px), slot `0.64-0.66em` | Monospace + fixed slot width is a must; 3px letter spacing gives the scramble room to breathe, and crowded together it reads as a block of garbage |
| Progress bar | 150x2px (demo native 1100x4px), accent-color gradient fill, linear + four-beat ticks | The only linear element, giving the four beats of noise a steady reference; delete it and the cycle cannot be read as "advancing" |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- **When switching to project copy, keep the character counts of the four phrases close (demo 12-17 characters)**: the slot count is built once according to the longest
  phrase, and shorter phrases are padded with spaces on the right. If one phrase has only 4 characters and another 30,
  the short one sits alone at the left in 30 cells, the row width is held up by the longest phrase throughout, and the rhythm reads as drifting
- The probability keyframes are mapped as 6 equal segments onto the in-phrase progress: when the number of phrases changes the single-phrase duration follows,
  but the keyframe shape stays the same. So the more phrases, the shorter the absolute duration of the two "fully scrambled" segments and the weaker the switch feel;
  beyond 5 phrases, the 1.0 segments at the head and tail should be widened
- The last phrase must use `KF_LAST` (closing to 0 at the end): with the ordinary KF, t=1 would stop on full scramble,
  and when cutting into the next shot it reads as unfinished rendering
- Dark base only: a dark base + cool / vivid noise colors are the foundation of the whole palette (the demo uses aurora deep purple-black + pink / ice blue split), and on a light base the RGB split
  is almost invisible; sound also depends on it heavily: the four switch points are naturally four rhythm points, and in production an
  electronic glitch / switch sound must be paired;
  for the pairing discipline see sound-design.md (same elements get the same sound, and for rapid fire alternate two samples to avoid a machine-gun feel)

## Reference implementation
demos/typography/glitch-cycle/
(GlitchCycle.tsx)
