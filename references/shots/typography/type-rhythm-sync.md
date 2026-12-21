---
name: type-rhythm-sync
summary: Two styles of text synced to sound: font-weight-pump (strokes thicken on the drum beat and spring back) and karaoke-fill-sync (words light up one by one with the narration)
use_when: Title / slogan sections strongly tied to the audio track; A is tied to the beat (drum hits), B is tied to speech (narration word by word)
duration: A FontWeightPump 165f / B KaraokeFillSync 150f; A 128 BPM with 14f per beat, decay window 9-13f, B 18-33f per word by speaking speed
energy: A high (club feel) / B medium (read-along guidance)
tags: rhythm
---

## Intent
Everything in the text-motion library so far was "how to enter", with no card governing "how text already on screen comes alive with the sound".
These two styles fill that gap: A turns the title into a rhythm organ: strokes twitch thicker on the kick drum and spring back,
the text dancing, suited to a visual subwoofer for high-energy sections; B turns the slogan into read-along captions:
whichever word the narration reaches fills with color and lights up left to right, the eye being led along, suited to voiceover /
slogan emphasis sections. What they share is that **the letters do not move, the properties do**: no displacement, no entrance or exit,
purely font weight / color breathing on the audio beat points.

## Two-style selection
| Style | Approach | Use |
|----|------|----|
| A font-weight-pump | On the hit frame thin-weight letters instantly swell into black weight (variable font weight interpolated continuously), decaying and springing back over 9-13f; accent beats additionally widen by 6%; from the 2nd bar top and bottom outline echo lines grow and follow the beat, and the drop beat settles into a bold gradient poster | Music-driven high-energy sections; the title as a subwoofer |
| B karaoke-fill-sync | A light-base two-line slogan (demo "FRAME MOTION / CRAFT SHOTS"), each word filling bright left to right with a soft edge, progress following the speaking speed, the word being read filled in the accent color, and once read it retreats to the primary ink color and holds; a read-along underline under the active word | Voiceover / narration emphasis sections; eye guidance for multi-word slogans |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A pulse envelope | `env=(1-t/D)^0.8` (t = frames since the hit; the demo staggers the rebound per letter from 9f at the center to 13f at the edges, returning exactly to 0 at >=D); fontWeight `250+650*env` interpolated continuously (SF Pro variable weight); each letter is pinned inside a slot laid out at **weight 900**: at rest the thin letters leave gaps, on a hit the strokes fill the slot and "close up", and the whole line does not reflow; without a variable font fall back to a 300 <-> 900 jump in the env>0.15 window + `-webkit-text-stroke` decaying continuously to bridge the transition | Laying out the slots at the heaviest weight is the key: laid out at the ordinary weight, the letters squeeze and overlap each other at the peak |
| A beat | 128 BPM one beat every 14f (16/30/.../114) + a drop on the 9th beat (128f); beat 1 of each bar is an accent with `scaleX = 1+0.06*env` and tinted pink; the drop surges to 900 and does not return to thin, ~16f falling back and freezing at weight 780 + a purple -> pink per-letter gradient + a horizontal light band | The beat spacing must be > the longest decay window (14>13), and two overlapping beats read as twitching |
| A echo lines | From the 2nd bar one line above and one below of the same text with a 2px outline, pulsing 2f late following the beat, pushed apart by 26px on each beat (the drop pushes them 60px apart then back) | Progression comes from "adding layers" rather than increasing amplitude; bringing the echoes in during bar 1 leaves no cards to play later |
| A beat reference | An 8+1 cell step sequencer below the frame (two bars + a DROP cell), the cell for the beat that hits lights up and enlarges 12%, and the cells already passed keep a dim glow | In a muted environment (preview / still frames) without this row of cells "following the beat" cannot be read; only the cells and the letters move, with no whole-frame beat-by-beat pumping |
| B word-level schedule | Per-word [start,end] frame intervals, linear fill within a word; 4-10f pauses between words (breaths) | In production the timestamps come from the narration marker sheet; even distribution reads as machine reading |
| B word-level schedule (demo) | FRAME 20-38, MOTION 42-75 (long word read slowly), CRAFT 85-103, SHOTS 107-130; 0-19f prep, 130-149f truly still | Give long words longer reading windows to read as a real person's speaking speed |
| B fill implementation | Each word has two layers of the same text stacked: the bottom layer light gray (13% transparent ink color) + the top layer uncovered by progress: `mask-image: linear-gradient(90deg, #000 e-4%, transparent e+4%)`, e=p*108-4 (+/-4% soft-edge front; for a hard cut use `clipPath: inset(0 (1-p)*100% 0 0)`); the word being read is filled in the accent color and after reading retreats to the primary ink color over 10f | Independent per-word layers avoid measuring word-width ratios; a single clip over the whole line needs an exact pixel table and easily drifts |
| B read-along | An 8px rounded underline under the active word (the demo uses the accent color), width = p*100%; after reading it retracts left to right over 6f | A 4px light gray is invisible at 1080p thumbnail size (a pitfall from this batch's real renders); words already read keep no line |
| B narration reference | A 48-bar vertical waveform of the narration below the slogan: rising and falling where words are read, dropping at breaths, with the played part tinted in the accent color | In a muted preview / still frame, without this waveform "reading along" cannot be read |
| Ending | After A's last beat decays to zero / after B's last word finishes filling, truly still >=20f | R1 breathing ruling |

## Known pitfalls
- The demo was tuned on grayscale / placeholder assets. The parameters are a tuning
  starting point, not a production-final setting. The first real use must be
  re-verified against real assets
- Both styles are **heavily sound-dependent** techniques: A's hit frames must be on the same frame as the drum hit, and B's fill intervals must follow
  the narration's word boundaries (pin frames relative to the start per sound-design section 4.5): used silent, A reads as
  a seizure and B reads as inexplicable color changes, so do not use them in sections without an audio track
- Style A relies on a system variable font (macOS SF Pro) for continuous wght interpolation; with a different font or on a render machine with no variable font
  it falls back to a few jumping steps, so first confirm font loading and renderer support, and if not use the stroke + jump fallback
- Style A at most 1 section per video (P4): a title that dances is a big stage-stealer, and two sections in one video undermine each other
- Style B at most 6 words per screen: with more words the fill progress cannot be followed, so split into lines or shots

## Reference implementation
demos/typography/type-rhythm-sync/
(FontWeightPump.tsx / KaraokeFillSync.tsx)
