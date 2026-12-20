---
name: video-shotcraft
description: The original video-shotcraft skill (shot recipe cards, Ink Press Remotion template, beat sync, BGM and Freesound SFX tools). Use when a Vmotion episode needs a specific motion recipe (a shot card from references/shots/), beat-synced cuts, sound design, or a product promo in the original Ink Press style. 用 video-shotcraft 的镜头卡、模板、卡点与音效工具。
---

# video-shotcraft (upstream skill, unchanged)

The full skill lives at the repository root: read `/SKILL.md` and follow it.
It is kept exactly as upstream so it can be updated from the original repo.

How it fits Vmotion:

- **Shot cards** (`references/shots/**`, gallery at
  https://vincentwei1021.github.io/video-shotcraft/) are a motion vocabulary.
  When an episode needs a move the built-in scene types lack, read the card and
  its demo source in `demos/`, then port it into `studio/src/scenes/` as a new
  scene type (see the vmotion-episode skill, "New scene types"). Keep the
  STYLE.md palette and the two easing curves.
- **Beat sync**: `references/music-beat-sync.md`. `scripts/analyze_audio.py`
  already writes the BGM beat grid to `audio-map.json` with the same method.
- **Sound design and SFX**: `references/sound-design.md`,
  `references/sfx-sourcing.md`, `assets/scripts/sfx-source.py`. SFX files in
  `template/public/audio/` can be referenced from a storyboard scene's `sfx`.
- **BGM**: `assets/audio/bgm/` (licences in `assets/audio/ATTRIBUTION.md`).
- **Ink Press template** (`template/`) and the workbench (`workbench/`) are
  untouched and still work as documented.
