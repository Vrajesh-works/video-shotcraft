<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/brand/logo-lockup-reverse.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/brand/logo-lockup.svg">
  <img alt="Vmotion" src="./assets/brand/logo-lockup.svg" width="320">
</picture>

**A cloud-only video studio where every frame is drawn by code.**

</div>

Vmotion turns a topic into a finished YouTube episode without any AI video
models and without anything installed on your own computer. You message Claude
from your phone. Claude writes the script and storyboard into this repository.
You record your own voice and upload it. GitHub Actions then renders a 16:9
video, a 9:16 version split into Shorts under 3 minutes, a thumbnail and the
upload metadata.

- **Any genre.** Education, science, history, finance, tutorials, reviews,
  storytelling. Scenes are chosen by what the content is: relations, numbers,
  exact motion or sources.
- **Code-drawn frames.** Remotion, Three.js and Manim. Your voice is the only
  recorded material.
- **Zero API keys.** The workflow runs only the scripts in this repository.
- **One episode, two aspect ratios.** The 9:16 cut stacks the full stage, so
  diagrams and text are never cropped.
- **A 3D presenter.** An optional `avatar.glb` is lip-synced from your voice
  and cuts in for 20 to 30 percent of each episode.

## How an episode gets made

```
you (phone)   "make an episode about habits"
Claude        episodes/<slug>/script.md, script.txt, storyboard.json, manim/*.py
you           read script.txt aloud, upload episodes/<slug>/voice.mp3
GitHub Actions  clean voice -> lip sync -> timing map -> Manim -> Remotion x2 -> music mix
you           download final-16x9.mp4, final-9x16.mp4, shorts/, thumb-16x9.png, metadata.md
```

Details: [episodes/README.md](episodes/README.md) for recording and uploading,
[CLAUDE.md](CLAUDE.md) for how Claude works in this repo.

## What is in the repository

| Path | What |
|---|---|
| `studio/` | The Remotion renderer: scene types, avatar, 16:9 and 9:16 compositions |
| `scripts/` | Voice cleanup, lip-sync timing, Manim rendering, timeline, metadata, audio mix |
| `episodes/` | One folder per video, plus `example-template/` |
| `STYLE.md` | The locked house style (grid, one signal color, snap motion) |
| `.github/workflows/render-video.yml` | The render engine, triggered by an uploaded voice file |
| `assets/avatar/` | Where `avatar.glb` goes ([requirements](assets/avatar/README.md)) |
| `assets/audio/` | Background music and attribution |
| `references/`, `demos/` | The shot library: 124 motion recipe cards with Remotion demo source |
| `template/` | The Ink Press promo film template |
| `workbench/` | A browser timeline editor for fine-tuning Remotion films |
| `.claude/skills/` | Skills Claude uses: scripts, episodes, styles, media tools, shot library |

## Quick start

1. Copy `episodes/example-template/` to `episodes/<your-slug>/` or ask Claude to
   create an episode.
2. Record `script.txt` and upload it as `episodes/<your-slug>/voice.mp3`.
3. Open the Actions tab, watch "Render video", then download the
   `vmotion-<your-slug>` artifact.

To preview scenes without a voice recording:

```bash
cd studio && npm ci
python ../scripts/build_timeline.py ../episodes/example-template
npx remotion studio src/index.ts
```

## The shot library

`references/shots/` holds 124 motion recipe cards (camera, data, effects,
interaction, opening, outro, rhythm, transition, typography, UI entrance). Each
card describes one move and points to a working Remotion component in `demos/`.
The root [SKILL.md](SKILL.md) explains how to use them for product promo films,
and [template/TEMPLATE.md](template/TEMPLATE.md) documents the Ink Press film.

## Credits and license

Vmotion is built on the open-source
[video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) project by
Vincentwei1021 (Apache-2.0): its shot cards, demos, template, workbench and SFX
tools. Skills and tools it vendors or uses are credited in [NOTICE.md](NOTICE.md).

Licensed under the [Apache License 2.0](LICENSE).
