---
name: lemo-opuscar
description: Pick, adapt or lock a visual style for a Vmotion episode using Lemo-Opuscar STYLE.md recipes (Swiss motion graphics, data storytelling, radar documentary and about 100 more). Use when the user asks for a new look, wants to change the house style, names a style ("make it look like a documentary", "Swiss design", "data story"), or asks which styles exist. The locked house style lives in /STYLE.md.
---

# Lemo-Opuscar style recipes (Vmotion edition)

Lemo-Opuscar is a library of style prompts for films made entirely in code.
Each style is one `STYLE.md` with fixed sections: essence, materials, colour
logic, type, motion, camera, sound, native moves, pitfalls, engine, variation.
Vmotion borrows that recipe format and nothing else: no image generation, no
voice synthesis, no local installs.

## What is here

| Path | What |
|---|---|
| `/STYLE.md` (repo root) | **the locked house style** every episode uses unless the user says otherwise |
| `styles/swiss-motion/STYLE.md` | the previous house style (warm grey page, black type, red signal) |
| `styles/dark-keynote/` | the current house style is based on this one (fetch the library to read it) |
| `styles/dataviz/STYLE.md` | data storytelling: the chart is the film |
| `styles/dark-documentary/STYLE.md` | radar sweep documentary: black until scanned, instrument readings |
| `MY-STYLES.md` | upstream guide for turning a base style into your own |
| `scripts/fetch_library.sh` | shallow-clones the full library into `.cache/lemo-opuscar/` (gitignored) when another style is needed |
| `NOTICE.md` | licence and credit (docs are CC BY-NC 4.0) |

## How to use it

1. **Default: follow `/STYLE.md`.** Do not restyle an episode on your own.
   The Remotion tokens in `studio/src/style/tokens.ts` and the Manim palette in
   `assets/manim/vmotion_style.py` mirror it.
2. **One-off tweak for one episode** (a different signal colour, say): set
   `"style": {"signal": "#8B7CFF"}` in that episode's `storyboard.json`. Allowed
   keys: `page`, `paper`, `ink`, `grey`, `rule`, `signal`, `onSignal`. The house style is
   unchanged.
3. **User wants a different style for a series**: read the base `STYLE.md`
   in full, then follow `MY-STYLES.md` sections 1 to 3 in conversation (one
   question at a time, up to five changes). Write the result as a new
   `STYLE.md` and propose it as a replacement for `/STYLE.md` in a pull
   request, together with matching token changes. Keep the
   `Based on ... from Lemo-Opuscar` line under the title.
4. **A style that is not vendored**: run
   `sh .claude/skills/lemo-opuscar/scripts/fetch_library.sh`, then read
   `.cache/lemo-opuscar/styles/<slug>/STYLE.md`. Styles marked with an image
   generator requirement (the upstream list marks them) are out of scope for
   Vmotion; suggest the closest code-only style instead.

## Mapping a STYLE.md onto Vmotion

| STYLE.md section | Lands in |
|---|---|
| 1 Essence, 2 Materials | scene components in `studio/src/scenes/` |
| 3 Colour logic | `studio/src/style/tokens.ts`, `assets/manim/vmotion_style.py` |
| 4 Type | `studio/src/style/fonts.ts` (Google Fonts via `@remotion/google-fonts`) |
| 5 Motion | `snapEase` and `ClipText` in `studio/src/` |
| 6 Camera, 8 Native moves | which scene types and diagram steps you choose per episode |
| 7 Sound | `bgm` and `wipeSfx` in `storyboard.json`; ducking in `scripts/mix_audio.py` |
| 9 Pitfalls | check rendered stills against them before pushing |
| 11 Variation | free per episode: structure, opening, ending |

Never copy a demo's story, shots or timings (the upstream rule).
