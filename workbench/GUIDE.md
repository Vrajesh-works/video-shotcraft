# Motion Workbench · Illustrated Guide

After a film is delivered, keep editing it in the browser: move shots, change speed, swap text, adjust colours, add motion and SFX, then export in one click.
This page walks through every feature by interface region. The connection contract and production rules are in [references/workbench.md](../references/workbench.md),
and the technical note is in [workbench/README.md](README.md).

## How to open it

At the end of delivery the skill runs the command below and opens the browser; you can also run it by hand at any time:

```bash
node workbench/scripts/open.mjs <film project dir>     # the first run installs dependencies automatically
```

- The address is always `http://localhost:5198/`; opened with `?import=project`, the film is split into multiple tracks from its manifest.
- Opening the same version of the film again keeps your last edits; the film is re-imported only when its code changed (the manifest content hash differs), and the old edits go onto the undo stack, so Cmd+Z brings them back.
- Every change is saved automatically in the browser (localStorage), so closing the page loses nothing. Stop the server with `kill $(cat workbench/.dev.pid)`.

## Interface overview

![Workbench overview](docs/overview.png)

Five regions, left to right and top to bottom:

| Region | Position | What it does |
|---|---|---|
| Top bar | Top | Project name, undo / redo, export video, export / import JSON, reset demo |
| Library | Left column | Film units, project media, the demo motion cards, SFX and BGM; click to preview, drag onto a track |
| Preview | Centre | Live Remotion Player preview + transport controls |
| Property panel | Right column | Text / font size / colour, timing and speed, layer of the selected clip |
| Timeline | Bottom | Multi-track editing: move, trim, split, duplicate, speed, layer order |

All three dividers can be dragged to adjust the width of the side columns and the height of the timeline; the sizes are remembered.

## Top bar

![Top bar](docs/topbar.png)

- **Project name**: click to edit; the exported MP4 / JSON file names use it.
- **Undo / redo** (Cmd+Z / Shift+Cmd+Z): one step per edit gesture; continuous input on the same control within 0.8 seconds merges into one step.
- **Export video**: hands the current project to the dev server to render with Remotion, with the progress percentage on the button; when done it becomes "Exported · Show file", and clicking it locates the MP4 in Finder (output goes to `workbench/exports/`). The exported length is exact to the end of the last clip.
- **Export JSON / Import**: a project is one JSON file that can be archived, sent to someone, or pasted into the Props panel of Remotion Studio.
- **Reset**: switches back to the built-in demo project (undoable).

## Library

Three tabs; for every entry, **click = preview in the centre, drag onto the timeline = add a clip**.

### Media

![Media tab](docs/library-media.png)

- **Import film**: re-split and import from the film project `src/workbench.ts` manifest (one undo step).
- **Film units (can be added again)**: every kind of shot, title card, caption strip and transition in the film is one card, labelled with its length and "tunable". To get another copy of the same title card elsewhere, drag one onto a track.
- **Media files (project public/)**: the images and videos that ship with the film project, grouped by folder.

### Motion library

![Motion library tab](docs/library-cards.png)

- The "Workbench" group holds four native parameterised cards: generic text, Ink Press title card, caption strip and warm white flash; their copy, colour and size are all adjustable.
- Below it, every **demo motion card** is listed by category (the demos/<category>/ folders). Thumbnails are poster frames and **loop only while the mouse hovers**, so the screen does not strobe.
- The label shows the card length; cards marked "tunable" have content and style fields in the property panel. Once on a track, a demo card can be trimmed, retimed, frozen and layer-transformed.

### SFX

The SFX page offers a Freesound search entry, this film audio and BGM alternatives.

- **This film audio**: the sound effects in the film project `public/`; "in film xN" on the right is the number of times the original film uses it.
- **Freesound**: click the entry to find sounds, and have the agent download them into this film by the [sourcing flow](../references/sfx-sourcing.md); after reopening the workbench they are listed under this film audio.
- **BGM alternatives**: the 5 tracks in the repo `assets/audio/bgm/`.
- Once an audio clip is on a track it can be trimmed, retimed (playbackRate) and volume-adjusted, without going silent.

## Preview and transport

![Preview area](docs/preview.png)

- The centre is the Remotion Player; the picture matches the final render frame for frame (checked at pixel level); editing the property panel or dragging a clip updates the preview immediately.
- Transport bar: back to start, play / pause (Space), timecode (seconds.frames / total), loop switch, frame size and frame rate.
- Clicking the picture itself also plays / pauses; Left / Right step one frame, and holding Shift steps 10 frames.
- Clicking any library entry switches to **library preview** mode, which loops that one card on its own; click "Back to project" to return to the timeline preview:

![Library preview](docs/card-preview.png)

## Property panel

![Property panel](docs/inspector.png)

After selecting a clip on the timeline, the right column has three sections:

- **Content and style**: generated from the schema the card declares: text, multi-line text, sliders, colours, dropdowns, switches. For shots in a film, the context-level parameters (wordmark, eyebrow, annotation, font size, ink colour, amber accent colour, paper ...) are exposed here; the motion rhythm (spring-in length, easing, camera path) is deliberately not exposed, so the look cannot be tuned into a bad state.
- **Timing and speed**: start, length (seconds), a speed slider with 0.5x / 1x / 1.5x / 2x shortcuts, trim-in point, and "Restore original length". When the card frame rate differs from the project frame rate, a line of warning appears here.
- **Layer**: opacity, scale, offset X / Y.

"Delete clip" at the bottom is the same as the Delete key.

## Timeline

![Timeline](docs/timeline.png)

- **Toolbar**: Split (S, cuts the selected clip at the playhead), duplicate (Cmd+D, placed right after the original clip), delete (Delete), + Track (added on the top layer), Fit (zoom to see everything), and a zoom slider.
- **Track header**: drag the handle on the left to change the layer order (upper layers cover lower ones); the eye icon hides / shows the whole track; x deletes the track. When a film is imported the track order matches the original z order: transitions > captions > overlays > shots > music > SFX.
- **Clips**: drag the body to move it (it snaps to the starts and ends of other clips), drag up or down to another track, drag the handles on either side to trim (left trims in, right trims out); the badges on a clip show length, speed ratio, trim-in seconds and opacity.
- **Ruler**: click or drag the ruler to jump the playhead; the red line is the current playhead.
- Clips on one track may overlap (layering is expressed with multiple tracks).

## Keyboard shortcuts

| Key | Action |
|---|---|
| Space | Play / pause |
| Left / Right | Step one frame; hold Shift for 10 frames |
| S | Split the selected clip at the playhead |
| Cmd+D | Duplicate the selected clip |
| Delete / Backspace | Delete the selected clip |
| Cmd+Z / Shift+Cmd+Z | Undo / redo |

## A typical edit

1. After delivery the workbench opens by itself, with the film already split across the timeline.
2. Click "S1 Ink line opener" on the timeline, change "Wordmark" in the right column to the new brand name and drag "Wordmark size" larger; the preview updates at once.
3. If a caption comes too early, drag the caption clip a little later; to slow a shot down, slide the speed to 0.8x.
4. Drag a "Data Dawn Opener" card from the "Motion library" to the top track as an intro, and drag a whoosh from "SFX" to line up with its start.
5. Click "Export video", wait for the progress to finish, and use "Show file" to get the MP4.

## Going further

- To make your own film editable property by property: turn the contextual parameters of the shot components into props + schema and write a `src/workbench.ts` manifest; see [references/workbench.md](../references/workbench.md) sections 2 and 3.
- To verify that the split is lossless: `cd workbench && npm run parity` compares the import result with the original film frame by frame.
- Remotion Studio view: `cd workbench && npm run studio`; every card is a composition, and the Props panel shares its source with the workbench schema.
