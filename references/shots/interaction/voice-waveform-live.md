---
name: voice-waveform-live
summary: A live voiceprint in a recording pill. 64 thin vertical bars rise and fall as if "speaking", towering in the middle while speaking and shrinking to a dotted line during pauses, with the waveform scrolling from right to left. A complete performance of speak -> pause -> speak -> submit collapse.
use_when: Feature shots of voice input / AI assistants "listening to you speak"; passages with no UI content to show that still need continuous liveliness to hold the frame
duration: 172f (~5.7s: 14f entrance + 1.4s speak + 0.8s pause + 1.4s speak + 0.8s submit collapse / tucking into the bubble + 0.7s hold)
energy: Medium (functional liveliness, not showing off)
---

## Intent
This card is a **functional** voiceprint: the real-time receipt of "listening to you speak". The lifeline is causality:
the waveform jumps with "the user speaking", it is the product feature itself, not decorative packaging that jumps with the BGM.
It towers while speaking, shrinks to a row of dots during a pause, and history scrolls out to the left. Viewers read "it is really listening" from the rise and fall of the waveform, and a 6s+ stretch of picture is held
entirely by this liveliness without needing any other content. Division of labor with gauge-readout-moves: a gauge is a
mechanical ritual of "reporting one value", while this card is the vital sign of "continuous listening", with no final value.

## Motion core
- **Frame-deterministic pseudo-randomness is the lifeline**: mulberry32 takes values at integer sample points + smoothstep
  interpolation between neighbors (value noise), with no Math.random, so the render is reproducible and adjacent frames are continuous
- The scrolling feel: the sample time of bar i = f - (N-1-i)·1.6,
  the rightmost bar is "now" and history flows left; it is not the bars translating, each bar reads the signal at a different moment
- Bar height = speech envelope (trapezoid seg with two levels, speak/pause, + syllable noise 0.55+0.45·noise)
  x center spatial weight sin^0.8 x per-bar jitter (0.35+0.65·noise);
  silence is clamped to a 6px dotted line
- Submit: the button compresses over 3f scale 1->0.82->1 and rebounds, the waveform collapses over 12f ease-in
  to 0.06, and the microphone breathing ring expands outward with the envelope
- The demo adds a layer of live transcription (92px bold): each word rises from faint to solid at the syllable start of its beat, the word just spoken is in the accent color,
  settling into ink color a few frames later, and the trailing cursor blinks during pauses; on submit the whole transcription moves up, shrinks and tucks into an accent-color message bubble,
  so the "pause" can be read from both the text and the waveform, and the end frame is a complete conversation poster

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Bar count / gap | 64 bars, gap 5px (1240px wide pill, voiceprint area ~820px) | Fewer than 40 bars reads as an equalizer; denser than 90 bars and individual bars cannot show the rise and fall |
| Scroll rate | 1.6 frames per sample point | Too fast and history flushes by like a glitch; too slow and the "scrolling feel" disappears, turning into jitter in place |
| Speak/pause envelope | seg trapezoid rise 5f / fall 7f; demo speaks 15-57f, pauses 80-124f | The pause segment must really collapse into a dotted line; without the contrast of a "pause", "speaking" does not hold |
| Syllable noise | 0.55+0.45·noiseAt(t/4.5) | Without the syllable layer the waveform is a smooth hill and the "cadence of a sentence" cannot be read |
| Center weight | sin^0.8 spatial envelope | Without the weight everything is the same height like an equalizer; an exponent >1.5 makes the center stand out alone like a single bar jumping |
| Silence clamp | max 6px dotted line (dotted line in a neutral faint color, speaking bars in an accent gradient) | Clamping to 0 makes the waveform vanish and reads as a broken line; the dotted line is "listening but you are not speaking" |
| Submit collapse | 12f ease-in to 0.06 + button compress-and-rebound 3f | The collapse is "this passage was taken away"; a fade-out does not read as a submit |
| Transcription rhythm | A word's appearance frame = that word's syllable start (inside the envelope rise segment), 8f from faint to solid | A word appearing earlier than the waveform reads as captions ahead of the sound; 10f or more late reads as delayed recognition |
| Tuck into bubble | 22f EASE.swift move up + shrink to 0.72, bubble fill / white text follows 10f later | Only fading out the transcription does not read as "sent" |

## Known pitfalls
- The demo was tuned on the warm bright stage of the vmotion voice-dictation storyboard ("Vmotion is listening"). The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- **With an audio track the waveform must follow the human voice**: if the piece has real narration/voice, the speak/pause segments of the envelope must align with the track's speak/pause, and being a second off gives the game away; the purely synthetic envelope is only usable for pieces with music and no voice
- The demo is a bright-stage warm-white solid pill (1.5px inner top highlight + two layers of landing shadow); for a dark-stage piece swap it for a glass pill with a 1.5px gradient border, and the voiceprint parameters stay the same
- The microphone is already an SVG line icon (the early emoji + grayscale placeholder has been replaced); in production just swap in the brand icon library
- Sound: the picture of this card is "the shape of sound", so it goes best with a human voice; the submit button gets one light pop, and the collapse gets a short downward glide

## Reference implementation
demos/interaction/voice-waveform-live/
(VoiceWaveformLive.tsx)
Source clip: raycast-teams 19.5-26.0s
