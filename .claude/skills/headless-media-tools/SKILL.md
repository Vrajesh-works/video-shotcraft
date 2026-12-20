---
name: headless-media-tools
description: Reference for the headless CLI tools in the Vmotion render chain (Manim Community for math and algorithm animation, librosa for pause and beat maps, Rhubarb Lip Sync for mouth cues, DeepFilterNet and pedalboard for voice cleanup, FFmpeg for mixing). Use when writing a Manim scene, debugging an audio or lip-sync step, changing ducking or loudness, or running part of the pipeline by hand in a cloud session.
---

# Headless media tools

Everything runs on `ubuntu-latest` in `.github/workflows/render-video.yml`
with no display, no GPU and no API keys. Versions are pinned there and in
`scripts/requirements.txt`.

| Tool | Version | Installed by | Used in |
|---|---|---|---|
| FFmpeg | Ubuntu 24.04 package (6.1) | apt | every audio step, final mux |
| DeepFilterNet `deep-filter` | 0.5.6 static musl binary | GitHub release download | `polish_voice.py` |
| pedalboard | 0.9.26 | pip | `polish_voice.py` |
| librosa | 0.11.0 | pip | `analyze_audio.py` |
| Rhubarb Lip Sync | 1.14.0 Linux zip | GitHub release download | workflow step 2 |
| Manim Community | 0.22.1 | pip (+ libcairo2-dev, libpango1.0-dev) | `render_manim.py` |
| Remotion + chrome-headless-shell | 4.0.484 | npm, `npx remotion browser ensure` | studio renders |

## Running them in a Claude Code cloud session

```bash
pip install -r scripts/requirements.txt         # needs libpango1.0-dev for manimpango
mkdir -p ~/bin && cd ~/bin
curl -fsSL -o deep-filter https://github.com/Rikorose/DeepFilterNet/releases/download/v0.5.6/deep-filter-0.5.6-x86_64-unknown-linux-musl && chmod +x deep-filter
curl -fsSL -o rh.zip https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v1.14.0/Rhubarb-Lip-Sync-1.14.0-Linux.zip && unzip -q rh.zip
export PATH=~/bin:~/bin/Rhubarb-Lip-Sync-1.14.0-Linux:$PATH
scripts/run_episode.sh episodes/<slug> --preview   # whole chain, stills only
```

## Manim (math, algorithms, morphing)

- Files: `episodes/<slug>/manim/*.py`, one `Scene` subclass per clip, named in
  the storyboard (`"props": {"file": "manim/x.py", "scene": "ClassName"}`).
- `from vmotion_style import *` gives `PAGE, PAPER, INK, GREY, RULE, SIGNAL,
  FONT, MONO` and sets the background to the page colour.
- Rendered as: `manim render -qh --fps 30 -r 1920,1080 --format mp4
  --disable_caching -o <Scene> <file> <Scene>`. The clip plays from the start of
  its scene and holds its last frame if the narration runs longer.
- `Text`, `MarkupText`, shapes, graphs, `ValueTracker` need no LaTeX.
  `MathTex`/`Tex` work too, and the workflow then installs TeX Live
  automatically (adds a few minutes).
- Avoid `Axes(include_numbers=True)` / `add_coordinates()` unless LaTeX is
  fine: they use `MathTex` under the hood.
- Determinism: no `random` without a seed, no wall-clock time.

## librosa (audio-map.json)

`scripts/analyze_audio.py` writes `pauses` (cut points), `speech` spans,
`onsets` (stressed syllables), a 10 Hz `energy` envelope (drives avatar nods)
and, for the BGM bed, a least-squares beat grid (`bpm`, `t0`, `period`,
`beats`) using the method in `references/music-beat-sync.md`. The silence line
adapts to each take; force one with `--top-db 35`.

## Rhubarb Lip Sync (mouth-cues.json)

```bash
rhubarb -q -f json -d episodes/<slug>/script.txt \
  -o episodes/<slug>/out/mouth-cues.json episodes/<slug>/out/voice.clean.wav
```

- `-d` gives the exact words, which improves accuracy a lot. Keep cue tags out
  of `script.txt`.
- Non-English voice: add `-r phonetic` (language independent recognizer).
- Output shapes A to H and X; `studio/src/lib/visemes.ts` maps them to Oculus
  visemes (`viseme_aa`, ...) or ARKit blend shapes (`jawOpen`, ...), with a
  2-frame crossfade. Unit tests: `cd studio && npm test`.
- Takes about 20 to 40 seconds per minute of audio on a CI runner.

## DeepFilterNet + pedalboard (polish_voice.py)

- `deep-filter --atten-lim-db 40 --compensate-delay -o <dir> in.wav`.
  40 dB keeps a little room tone so the voice does not sound underwater; raise
  `--atten-lim-db` for very noisy takes.
- pedalboard chain after RMS levelling to -20 dBFS: `HighpassFilter(80 Hz)`,
  `Compressor(-24 dB, 3:1, 6 ms / 140 ms)`, `Limiter(-1.5 dB)`.
- Dead air: FFmpeg `silenceremove` with the threshold measured from the take;
  pauses longer than `--max-pause` (0.7 s) shrink to about 0.7 s, shorter ones
  are left alone.

## FFmpeg mix (mix_audio.py)

- Bed looped with `-stream_loop -1`, trimmed to the video, 1.5 s fade in, 3 s
  fade out, then `sidechaincompress` keyed by the rendered voice and SFX
  (threshold 0.02, ratio 10, attack 20 ms, release 400 ms).
- Two-pass `loudnorm` to -14 LUFS, true peak -2 dBTP, LRA 11, then AAC
  192 kbps; video is stream-copied (no re-encode).
- The script prints the measured loudness of the final file.
