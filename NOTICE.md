# Notice

Vmotion includes and builds on the following work.

## video-shotcraft (Apache-2.0)

Shot recipe cards (`references/shots/`), demo components (`demos/`), the Ink
Press template (`template/`), the motion workbench (`workbench/`), shared
components (`assets/lib/`) and the sound tools (`assets/scripts/`) come from
[video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) by
Vincentwei1021, licensed under the Apache License 2.0 (see `LICENSE`). This
repository translated them to English, renamed them and changed them. Reference
clip and footage credits for individual cards are in
`references/shots/ATTRIBUTION.md`.

## claude-youtube (MIT)

`.claude/skills/claude-youtube/` is a vendored copy of
[claude-youtube](https://github.com/AgriciDaniel/claude-youtube) by Daniel Agrici
(MIT, license file included). Its API-key scripts were removed.

## Lemo-Opuscar (CC BY-NC 4.0)

`.claude/skills/lemo-opuscar/` and the adapted `STYLE.md` use style recipes from
[Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) by Lemomo (LemoLab).
See `.claude/skills/lemo-opuscar/NOTICE.md`.

## Audio

Background music: Mixkit Stock Music Free License, see
`assets/audio/ATTRIBUTION.md`. Sound effects: see
`template/public/audio/ATTRIBUTION.md`.

## Tools used at render time

Remotion, Three.js, Manim Community (MIT), librosa (ISC), pedalboard (GPL-3.0,
imported by `scripts/polish_voice.py` and installed from PyPI at render time), DeepFilterNet (MIT or
Apache-2.0), Rhubarb Lip Sync (MIT), FFmpeg, Inter and IBM Plex Mono (SIL OFL).
