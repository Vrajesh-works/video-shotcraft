---
name: vmotion-episode
description: Create or update a Vmotion episode end to end (any genre) from a phone request. Turns a topic into a retention script (with claude-youtube), an annotated script.md, a plain script.txt, and a storyboard.json with avatar cut-ins, diagrams, Manim scenes, stats and lists, then previews stills in the cloud session and pushes so GitHub Actions can render once the voiceover is uploaded. Use for "make an episode about...", "new video on...", "turn this into a Short", "change scene 4", "re-render".
---

# Vmotion episode workflow

Read `/CLAUDE.md` first if it is not already in context. Style rules live in
`/STYLE.md`. Script and packaging rules live in
`.claude/skills/claude-youtube/VMOTION.md`.

## The loop

```
phone request -> you: script.md + script.txt + storyboard.json (+ manim/*.py)
             -> you: preview stills in this session, push to a branch
user records script.txt -> uploads episodes/<slug>/voice.m4a, voice.mp3 or voice.wav on GitHub
             -> Actions: polish voice -> Rhubarb -> librosa -> Manim -> Remotion x2 -> mix
             -> artifact vmotion-<slug>: final-16x9.mp4, final-9x16.mp4, shorts/, thumb-16x9.png, metadata.md
```

## 1. Script (claude-youtube)

1. Ask only what is missing: topic, target length, audience, channel niche.
   Default to 6 to 10 minutes for long form, 30 to 55 seconds for a Short.
2. Run `/youtube hook` then `/youtube script` (or `/youtube shorts`) from the
   claude-youtube skill, writing paragraphs with the cue tags from
   `VMOTION.md`.
3. Save `episodes/<slug>/script.md` (annotated) and `episodes/<slug>/script.txt`
   (spoken words only, one paragraph per scene, numbers written as words if
   the user should say them that way).

## 2. Storyboard

Copy the shape of `episodes/example-template/storyboard.json`. One scene per
cue paragraph, same order, `say` = that paragraph's words exactly.

Top level:

| Key | Notes |
|---|---|
| `title`, `series` | `series` shows as the mono label top left |
| `fps` | 30 |
| `bgm` | `{"track": "<file in assets/audio/bgm>", "volume": 0.15 to 0.25}` or `{"track": "none"}` |
| `wipeSfx` | optional, e.g. `"transition-soft.mp3"` from `template/public/audio/` |
| `style` | optional per-episode token overrides (`signal`, `page`, ...) |
| `avatarRig` | `auto` (default), `oculus` or `arkit` |
| `titles`, `thumbnail`, `youtube` | packaging from `/youtube metadata` and `/youtube thumbnail` |
| `scenes` | ordered list, below |

Scene keys: `id` (unique), `type`, `chapter`, `say`, `caption` (short, used
on avatar scenes, Manim/media scenes and in 9:16), `props`, and optionally
`start` (pin, seconds), `seconds` (fixed length), `weight`, `sfx`
(`[{"src": "pop.mp3", "at": 0.4, "volume": 0.5}]`).

| type | props |
|---|---|
| `avatar` | `framing`: `close` / `bust` / `wide`; `side`: `left` / `right` |
| `title` | `kicker` (numeral), `headline` |
| `bullets` | `heading`, `items` (3 to 5) |
| `diagram` | `heading`, `nodes` [{id, label, x 0..1, y 0..1, sub, accent, w, h}], `edges` [{from, to, label, accent}], `steps` [[ids], ...] where an edge id is `"from->to"` |
| `stat` | `value`, `decimals`, `prefix`, `suffix`, `label` |
| `statement` | `text` (one big line), `kicker` (small label), `accent` (one word in the signal colour). Use it in place of `avatar` when an episode has no presenter |
| `quote` | `quote`, `attribution` |
| `manim` | `file` (e.g. `manim/sorting.py`), `scene` (class name) |
| `media` | `src` (file in `episodes/<slug>/media/`), `fit` |

Rules that `build_timeline.py` checks or relies on:

- Avatar scenes total 20 to 30 percent of runtime (it warns outside 18 to 32).
  Place them at the intro, key takeaways, section turns and the outro.
- Exactly one `accent: true` element per diagram (STYLE.md section 3).
- Up to six nodes per diagram; split bigger systems over two scenes.
- Timing comes from the voice: weights from `say` word counts, cuts snapped to
  real pauses. Only pin `start` when a beat must land at an exact time.
- New scene types: add a component in `studio/src/scenes/`, register it in
  `registry.tsx` and `types.ts`, add it to `SCENE_TYPES` in
  `scripts/build_timeline.py`, and document it in this table.

## 3. Manim scenes (optional)

Put each in `episodes/<slug>/manim/<name>.py`, start with
`from manim import *` and `from vmotion_style import *`, use the palette
constants, keep one `SIGNAL` element, prefer `Text` over `MathTex`, and size
the animation to roughly match the scene's spoken length. See the
`headless-media-tools` skill for commands.

## 4. Preview before pushing (cloud session)

Without a voice you can still check layout and timing:

```bash
cd studio && npm ci
python ../scripts/build_timeline.py ../episodes/<slug>      # preview timing from word counts
npx remotion still src/index.ts Episode-16x9 /tmp/f.png --frame=120 --props=public/episode/props.json
npx remotion still src/index.ts Episode-9x16 /tmp/v.png --frame=120 --props=public/episode/props.json
```

Look at the stills (Read tool) for overlaps, clipped text and more than one
red element. If the session has Manim installed, render the Manim clips too
(`python scripts/render_manim.py episodes/<slug>`) and preview them. Do not
commit anything under `episodes/*/out/`.

## 5. Hand off

Commit `script.md`, `script.txt`, `storyboard.json`, `manim/*.py` and any
`media/` files on the working branch and push. Then tell the user, briefly:

- which file to read aloud (`episodes/<slug>/script.txt`),
- where to upload (`episodes/<slug>/voice.mp3` through the GitHub app or web,
  "Add file" then "Upload files"; MP3 keeps a 10 minute take under the 25 MB
  web upload limit),
- that the render starts on upload and the result is the
  `vmotion-<slug>` artifact on the Actions run.

## Changing an existing episode

Edit `storyboard.json` (or `script.txt` plus `storyboard.json` when words
change; a new recording is then needed). Re-render without a new voice from the
Actions tab: "Render video", "Run workflow", episode = `<slug>`.
