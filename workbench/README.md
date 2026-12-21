# Vmotion Workbench

> A picture guide for users (regions, features, screenshots) is in [GUIDE.md](GUIDE.md); this file is the technical note.

A post-production desk in the style of a consumer video editor: multi-track timeline + library (film units / the shot card demos / SFX / backgrounds) +
schema-driven property panel + live Remotion preview + one-click export. After the skill delivers a film,
`scripts/open.mjs` opens it automatically, so users can move shots, change copy, swap SFX, change speed and export without going back to edit tsx.
The card source and the way a finished film is connected are described in the references below.

The methodology and the film connection contract are in [`references/workbench.md`](../references/workbench.md).

```bash
# After delivery (from the skill root): link the film project -> generate indexes -> start the dev server -> open the browser and import automatically
node workbench/scripts/open.mjs <film project dir>

# Play with it on its own (no film connected):
cd workbench && npm install && npm run dev      # http://localhost:5198
```

## What it does

- **Library, four tabs**: Media (film units + images and videos in the project public/) · Motion library (every demo under demos/, grouped into
  collapsible categories that follow the demos/<category>/ folders; each card shows a poster frame and plays only on hover) · SFX (this film audio + a Freesound search entry + 5 BGM tracks) · Themes. Backgrounds (paper / pure white / ink black / paper glow) are preset cards. **Click = preview in the middle panel, drag onto a track = add**
- **Timeline**: multiple tracks (upper layers cover lower ones, drag the track header to reorder), drag, trim at both ends, move across tracks, snapping, split (S),
  duplicate (Cmd+D), zoom / fit; the dividers between the three columns and the timeline can all be dragged
- **Seam transitions between clips**: click the "+" on the seam between adjacent visual clips on one track, then in the property panel choose dip to black, dip to white, black wipe,
  or "None (hard cut)", and change the length. A transition never moves clips or changes the project length or audio cuts, and preview and export share it.
- **Property panel (schema driven)**: copy / colour / font size / position of film units and native workbench cards can be tuned one by one;
  generic clip properties: start / length (freeze extension) / speed 0.25x to 4x / trim-in / opacity / scale / offset
- **Film split import**: one click splits a film into a multi-track project of shots / transitions / captions / overlays / music /
  SFX from the project `src/workbench.ts` manifest, landing exactly on the original `<Sequence>` frames (`npm run parity` proves it)
- **Saving**: autosave to localStorage (800ms debounce), project JSON export / import, undo / redo
- **Old project compatibility**: the 66 shots retired in 2026-10 are kept as frozen implementations in `demos/_legacy/`; old saves / JSON still preview and export with the original
  `cardId`, timing, speed and properties. Compatibility cards do not reappear in the library or in the Studio standalone composition list.
- **Interface text**: the interface is English only. Chrome strings live in the string table in `src/i18n.ts` (`t(key)`); card names, schema field names, categories, track names and manifest shot labels are plain
  English text stored as written. Demo names and categories are derived from the demo slug and its demos/<category>/ folder by gen-index
  (kebab case turned into Title Case), and demo cards have no one-line summary unless one is provided.
- **Film export**: the top bar "Export video" starts the Remotion CLI inside the dev server to render the current project to MP4 in `exports/`.
  Error messages keep the original filesystem and renderer diagnostics.
- **Remotion Studio**: `npm run studio` (each card Zod schema is generated automatically; compare `ProjImported` with `ProjOriginal`)
- **Lossless check**: `npm run parity`. Exit code 0 identical / 1 differences / 2 cannot compare (python3 + Pillow missing); it never reports a false green

## Connecting a film project

```bash
node scripts/open.mjs <film project dir>      # dir = the level that holds package.json, with the source in src/ or remotion/src/
node scripts/open.mjs                         # reuse the project linked last time (only restarts / reuses the dev server)
node scripts/open.mjs <dir> --no-open         # do not open a browser
```

What it does: `ln -sfn <project>/src proj`, links every `<project>/public/*` item into `public/`, runs `gen-index`,
starts vite (5198) and opens `http://localhost:5198/?import=project` (when the save is not this version of the film it is imported automatically from the manifest,
the old save goes onto the undo stack; if it is this version your edits are kept). On Windows directories use a junction, other platforms use symlinks.
When a Windows file symlink fails with `EPERM` (developer mode off), root-level files are copied instead, so images and audio are not skipped.
Copy ownership is recorded in `.public-copies.json`; switching projects only cleans up managed copies whose identity and content are unchanged, never overwrites real user files,
and reports a name conflict as an error. Copies do not follow the source file live: after updating the source media, rerun `open.mjs <project dir>`.
The links, the copies and the record are all machine-local products and are not committed.

Giving a project dir restarts the dev server (the `@proj` alias is fixed when vite starts), but only the one this script started itself
(verified through `.dev.pid` plus the process command line, so a reused pid is never killed by mistake); when the port is held by a manual `npm run dev` it fails with an error,
so stop that one first or add `--port`.

The project must provide a `src/workbench.ts` manifest for split import to work (see references/workbench.md section 2, example
`template/src/workbench.ts`); without a manifest it still opens, but the Media tab has no import button.

## Keyboard shortcuts

| Key | Action |
|---|---|
| Space | Play / pause |
| S | Split the selected clip at the playhead |
| Delete / Backspace | Delete the selected clip |
| Cmd+D | Duplicate the selected clip |
| Cmd+Z / Shift+Cmd+Z | Undo / redo |
| Left / Right (+Shift) | Step 1 frame (10 frames) |

## Architecture

```
src/
  types.ts                data model: Project -> Track -> Clip (time unit = frames)
  store.ts                zustand state (undo stack / autosave / ?import=project auto import)
  cutTransitions.ts       seam detection, usable frames, transition cover animation (independent of card content and theme)
  i18n.ts                 interface string table (English): t(key) / useT()
  projectImport.ts        manifest -> multi-track project (shots / transitions / captions / overlays / music / SFX, greedy packing)
  dnd.ts                  library -> timeline drag protocol
  preview/Composition.tsx clip -> <Sequence> + TimeRemap(Freeze) / native media path / durationProp injection
  preview/PreviewPanel.tsx Player + transport + library click preview
  timeline/               ruler / tracks / clip drag and trim / drop target
  panels/                 four-tab library / schema property panel
  remotion/               Remotion CLI entry (shared by Studio, render export and parity)
  cards/
    types.ts              CardDef / PropField (schema field types)
    manifest.ts           film project manifest type WorkbenchManifest
    registry.ts           registry: native cards + media cards + background cards + film unit cards + demo cards
    demoCards.ts          every demo under demos/ is wired in (demo-index.ts + demoMeta.ts are generated by gen-index)
    projectCards.ts       manifest units -> film unit cards (same cardId / same component share one card)
    inkpress/             parameterised native cards: title card / caption strip / warm white flash (derived from template components)
    text-basic.tsx        generic text card
scripts/
  gen-index.mjs           static indexes + media manifest + repo-level links (runs automatically on prepare / predev / prebuild / prestudio)
  open.mjs                one-step open after delivery (link project -> gen -> dev server -> browser)
  public-assets.mjs       public/ wiring, Windows file-copy fallback and managed copy cleanup
  parity.mjs              frame-by-frame comparison of ProjImported vs ProjOriginal
proj-stub/                fallback implementation when no film project is linked
demosrc -> ../demos       demo source (relative symlink, committed)
public/                   generated entirely by scripts from local links (not committed)
remotion.config.ts        CLI bundling config (@proj/@demos aliases + jpeg/angle/concurrency 4, same settings as the template)
vite.config.ts            Vite + export render API (POST /api/export -> Remotion CLI)
```

## Known limits

- Clips may overlap on one track (layering is expressed with multiple tracks); speed is a uniform remap (no speed curves)
- The card library is authored at 30fps and film units at the film fps; dragging a card onto a track in a non-30fps project converts the length and inverts the speed (media cards only convert the length), so playback speed does not change; demos that time in seconds (spring) drift in pace, and the panel warns about it
- Demo cards have an empty schema: they can be trimmed / retimed / frozen / layer-transformed, but their copy and colours cannot be edited; to make them tunable, first lift CONFIG into props
- Export goes through the dev server (available while `npm run dev` runs). The Remotion static server refuses to serve symlinks, so before export
  `public/` is dereferenced and synced into `.render-public/`; the same applies to a manual command-line render:
  `npx remotion render src/remotion/index.ts Main out.mp4 --props=<{"project":...,"renderExact":true}> --public-dir=.render-public`
- Project source is bundled into the workbench through symlinks, and `react`/`remotion` resolve to the workbench node_modules
  (remotion 4.0.484 / React 19; `@remotion/motion-blur` `@remotion/three` `three` `@react-three/fiber` `@remotion/google-fonts` are installed)
