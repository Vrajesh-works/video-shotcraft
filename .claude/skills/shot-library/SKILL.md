---
name: shot-library
description: The Vmotion shot library (124 shot recipe cards, the Ink Press Remotion template, beat sync, BGM and Freesound SFX tools, the motion workbench). Use when a Vmotion episode needs a specific motion recipe (a shot card from references/shots/), beat-synced cuts, sound design, or a product promo in the Ink Press style.
---

# Shot library

The full skill lives at the repository root: read `/SKILL.md` and follow it.

How it fits Vmotion:

- **Shot cards** (`references/shots/**`, demo source in `demos/`) are a motion
  vocabulary. When an episode needs a move the built-in scene types lack, read
  the card and its demo source, then port it into `studio/src/scenes/` as a new
  scene type (see the vmotion-episode skill, "New scene types"). Keep the
  STYLE.md palette and the two easing curves.
- **Beat sync**: `references/music-beat-sync.md`. `scripts/analyze_audio.py`
  already writes the BGM beat grid to `audio-map.json` with the same method.
- **Sound design and SFX**: `references/sound-design.md`,
  `references/sfx-sourcing.md`, `assets/scripts/sfx-source.py`. SFX files in
  `template/public/audio/` can be referenced from a storyboard scene's `sfx`.
- **BGM**: `assets/audio/bgm/` (licences in `assets/audio/ATTRIBUTION.md`).
- **Ink Press template** (`template/`) and the workbench (`workbench/`) are
  independent of the Vmotion renderer in `studio/`.
