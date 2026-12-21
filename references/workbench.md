# Motion workbench: visual fine-tuning after the finished film is delivered

`workbench/` is a browser workbench in the style of a desktop video editor (multi-track timeline + asset library + properties panel + live Remotion
preview + one-click export).
After the skill renders the finished film it **proactively opens it**, so that the user can do all of this without going back to tsx code:
move a shot, lengthen a hold, edit the text of a title card, swap a sound effect, change the speed of a section,
and export an MP4 directly after editing.

**When to trigger**: in any mode, after the finished film is delivered, first run the command below to open the workbench and tell the user the address,
and then wrap up the delivery. Do not wait for the user to ask.

```bash
# Run from the skill root; <project directory> = the level containing package.json / remotion.config.ts
node workbench/scripts/open.mjs <project directory>
# → link the project's src/ and public/ → generate the index → start the dev server (5198) → open the browser and auto-import the finished film
```

The first run does `npm install` automatically (one time, about 1 minute). The dev server stays resident in the background; stop it with `kill $(cat workbench/.dev.pid)`.
The dev server uses port 5198 (strict), so it never silently moves to another port.

## 1. Three levels of editability: what can be changed and what the code must satisfy

The workbench splits a film into clips (Project → Track → Clip), and each clip has three editable surfaces:

| Layer | What the user can change | Requirement on the motion code |
|---|---|---|
| **Time and layers** (every clip has it) | Start / duration (frames beyond the original length freeze on the last frame) / speed 0.25x-4x / trim-in point / opacity / scale / offset / switch track / hide the whole layer | Components are pure functions of `useCurrentFrame()`, all tweens are clamped, and there is no `Date.now`/`Math.random`: guaranteed by this skill's iron rule 9. **Existing demos (150 of 152 are wired in automatically, see section 4) and all finished-film shots need no changes** to go on the timeline |
| **Content and style** (properties panel) | Copy / color / font size / position / toggles / enums, adjusted visually item by item | The component exposes context-level parameters as **props with defaults** and provides a `schema` (field list, see section 3). The top-of-file `CONFIG` constants in a demo cannot be tuned unless changed: only time / layers can be moved |
| **Breakdown import** (one click splits the finished film into multiple tracks) | Every shot / transition / caption / sound effect becomes its own segment that can be moved, deleted or duplicated individually | The finished-film project provides a `src/workbench.ts` manifest (section 2), with its timetable **from the same source** as Main.tsx, so after import the render equals the original without changing anything |

Finished films are symlinked into the project via `@kbsrc` and broken down by the `SHOTS`/`SFX_CUES`/`WIPE_TIMES` tables, with per-shot parameterization done by hand-writing a `kscene-sNN` card for each shot.
In this repo: all 150 demo components are wired in **as is** (no per-card parameterized copies, to avoid maintaining two copies),
and the per-shot editability of a finished film is declared by the **`schema` in the manifest**, so "whether a future film can be edited property by property"
depends on whether the shot components were written per section 3 at production time, and not on changing the workbench afterward.

## 2. The finished-film project's wiring manifest `src/workbench.ts`

Export a `WORKBENCH` constant with this structure (the TypeScript types are in `workbench/src/cards/manifest.ts`; the project
files do not need to import them, and a compatible structure is enough):

```ts
export const WORKBENCH = {
  name: 'Ink Press · AIFL promo',
  fps: 30, width: 1920, height: 1080,
  total: AIFL_TOTAL,                 // total frames of the finished film
  background: '#f2eee6',             // background color of Main's outermost AbsoluteFill
  revision: undefined,               // optional revision; if absent, "is it the same version of the film" is judged by a hash of the manifest content
  shots: [                           // shots: from/duration correspond one to one with <Sequence> (absolute frames)
    { id: 'morning', label: 'S1 Ink line opening', from: 0, duration: 220, component: SceneOpen },
    { id: 'card1', label: 'Title card 1', from: 220, duration: 55,
      component: TitleCardUnit,                     // a component that takes props
      props: { text: 'All your team’s research, *one* place to go.' },  // actual values in the finished film
      schema: [{ type: 'textarea', key: 'text', label: 'Copy', default: '' }],
      durationProp: 'duration',                     // inject the clip duration into this prop (the tail fade-out follows)
      cardId: 'title-card', cardName: 'Title card' },     // the four title cards share one card
    ...
  ],
  transitions: [...],                // transition layer (white flash / light bar), same structure as above
  captions: [...],                   // captions / narration strips
  overlays: [...],                   // overlay layers resident across the whole film (grid / vignette)
  sfx: SFX.map(s => ({ from: s.from, duration: 90, src: `audio/${s.src}`, volume: s.volume })),
  bgm: [{ from: 0, duration: TOTAL, src: 'audio/bgm.mp3', volume: 0.34 }],
  order: ['transitions', 'captions', 'overlays'],   // overlay z-order (top to bottom), this is the default
  original: AiflMain,                // the original composition, for the parity comparison
};
```

**How parameterized the example is**: the template's six scenes + title card + narration strip all export `*_DEFAULTS` (copy / font size / palette) and read them as props
with defaults, and the manifest schema directly references the same object, so what you change in the properties panel is the value on screen, while easing / durations / camera keys are not exposed.
Scene constants in demos (`CONFIG` / top-level `const`) can be wired in by lifting them to `DEFAULTS + Partial<typeof DEFAULTS>` in this pattern.

**Same-source principle**: every table in the manifest is `import`ed from Main.tsx (`SHOTS` / `CAPTIONS` / `SFX` / the title card copy table),
and a second copy must not be hand-copied. Example: `template/src/workbench.ts` + `template/src/aifl/Main.tsx`
(`AIFL_SHOTS` / `TITLE_CARDS` / `CAPTIONS` / `SFX` / `FLASH_CUTS` / `sfxDuration` are all `export`ed,
so rendering and the manifest share one set of data).

**Version criterion**: when opened with `?import=project`, the project is re-imported only if the saved `source` differs from `manifestKey(manifest)`. key = name + total frames + `revision`;
when `revision` is not written, a hash of the manifest content is used (timetable / label / props / the unit-to-card grouping topology / component displayName / sound effect table). Changing shot positions, copy,
sound effects or swapping components counts as a new version; the old save is pushed onto the undo stack and Cmd-Z can bring it back.

**Grouping rule**: units with the same `cardId` (or the same `component` reference) share one "finished-film unit card",
which appears only once in the asset library and can be dragged onto the timeline again; `label` is the display name on the timeline (any language works: the workbench UI is English by default, and when displaying it translates the labels into the current UI language through the dictionary in `workbench/src/i18n.ts`, showing them as-is when not found). The card id is
`proj:<kind>:<cardId|first unit id>`; when an explicit `cardId` collides with another group's first unit id (or a unit id is duplicated),
the group that appears later gets a `~2` suffix and a console warning: give the unit a different id or write an explicit `cardId`, and do not rely on the suffix.

**Asset paths**: `sfx[].src` and the like are always relative to the project's `public/` (the workbench links the project's `public/*` into its own
`public/`; on Windows directories use a junction, and when a file link reports `EPERM` it is wired in by copying and the ownership is recorded). When switching projects only unmodified or unreplaced
managed copies are removed, the user's real files are kept, and same-name conflicts raise an error. After a copied source file is updated, rerun
`open.mjs <project directory>`. The `*word*` notation in caption / title card copy is Ink Press title cards' accent-word DSL (`parseWords`);
other projects may define their own DSL, and as long as props are strings / numbers / booleans they can enter the properties panel.

## 3. How to write shots when making a new film (so that it is "editable in future")

When implementing each shot in pipeline stage 5:

1. **Context-level parameters become props (with defaults)**: copy, color, font size, position, toggles, data (for multiple entries use a line-by-line
   text DSL). **Keep rhythm-crux values constant** (spring-in duration, stagger interval, easing curve, camera path): they decide
   the quality of the motion, and exposing them makes them easy to break.
2. **`duration`/`dur` type props must actually be used** (the exit fade-out is computed from them), and the manifest declares `durationProp`,
   so that after a clip is lengthened the fade-out moves with it instead of freezing at the original duration.
3. **Write the timetable only once**: `SHOTS` in `timeline.ts`/`Main.tsx` is the single source of truth, and the SFX pins, caption
   table and transition points are all derived from it and `export`ed; `workbench.ts` only imports and adds component/schema.
4. **Pure functions, deterministic**: do not read `useVideoConfig().durationInFrames` to make absolute time assumptions (the motion-lab
   family's `useT()` normalization is an exception and is handled correctly by the workbench: lengthening a clip slows the animation).
5. Run `npm run parity` once before delivery (section 5) to confirm the breakdown is lossless.
6. **The live preview must run smoothly**: the Player composites in real time, unlike rendering where each frame waits for rasterization to finish before the screenshot. Procedural gradients / `backdrop-filter`
   covering giant planes (thousands of px square) placed inside a 3D layer like PageCam that changes `zoom` every frame cause the whole block to come and go when
   Chrome's rasterization cannot keep up: the metal desktop of the Ink Press template's S3 once flickered wildly in preview because of this,
   with 0 anomalies in the other shots of the film (measured by brightness pulses frame by frame with CDP screencast). For such purely decorative repaint-heavy content
   branch on `getRemotionEnvironment().isRendering`: rendering keeps the original effect, and preview uses a flat color / lighter stand-in, with geometry
   and timing unchanged (`METAL_PREVIEW` in `SceneFlyIn.tsx` is the example). Parity compares only render results, so it still holds.

Schema field types: `text` / `textarea` / `number` (min/max/step/unit) / `slider` / `color` /
`select` (options) / `boolean`, defined in `workbench/src/cards/types.ts`.

## 4. The motion library (demos/) inside the workbench

`scripts/gen-index.mjs` scans `demos/<category>/<card>/<component>.tsx`, and any file exporting `<component>: React.FC` (no required
props) is wired in as a card (150 of the 152 tsx files are wired in: `ClipCardLooping` needs a real mp4 asset and
`page-waterfall-wall/VerticalTicker` is a helper component, so those two are skipped). The preview loops live in the Player.
The duration lookup chain: the demo's exported `*_DURATION|*_DUR` → the `NNNf` in the shot card md "Duration:" line → the in-file
`const *DUR*` → default 150f; the source is written in `DEMO_MODULES[].durationSource`, and once a clip is on the timeline it can be trimmed at any time.
All demo schemas are empty (time / layers are editable, properties are not): to tune properties one by one, lift CONFIG
to props per section 3 and add an `export const schema`... this is not read automatically at present and is a future extension point.

The workbench comes with 4 parameterized native cards: generic text, the Ink Press title card, the narration caption strip, and the warm white flash transition
(`workbench/src/cards/inkpress/`, sourced from the template components, with the motion identical word for word and copy / color / font size open).

## 5. Export, Studio and lossless verification

- **Export the finished film**: the top bar's "Export film" starts the Remotion CLI inside the dev server to render the current project (`workbench/exports/`).
  Before rendering it dereferences and syncs `public/` into `.render-public/` (Remotion's static server refuses to serve symlinks).
  `remotion.config.ts` uses the same settings as the template: jpeg frames, ANGLE GL, concurrency 4.
  The export API's error format is `{ error: { code, details? } }`; the polling result of a failed job also includes `error`.
  `code` is one of `alreadyRunning`, `invalidProject`, `syncFailed`, `spawnFailed`, `notFound` or
  `renderFailed` (see `workbench/src/export-errors.ts`). The client translates the hint for the current English / Chinese / Russian / Portuguese (Brazil)
  interface and keeps the original technical details; `lastLine` / `logTail` remain the original render log.
- **Remotion Studio**: `cd workbench && npm run studio`: `Main` (paste the project JSON), `ProjImported`
  (the film just imported), `ProjOriginal` (the original composition) + one composition per card (the schema is converted to Zod automatically, tune with the official Inspector).
- **Lossless verification**: `npm run parity -- --frames 150,240,470,1000` renders PNGs of the same frames from `ProjImported` and `ProjOriginal`
  and compares them pixel by pixel (needs python3 + Pillow); a differing pixel share <0.1% counts as identical. Exit code 0 means identical / 1 means differences /
  2 means no conclusion could be reached (Pillow missing, comparison not executed), so it never gives a false green. Run it once after changing the manifest or Main.tsx's timetable.

## 6. Known limits

- **Seam transitions** are a different thing from the draggable transition cards in the finished-film manifest. The "+" on a seam acts on
  two visual segments that meet exactly on the same track, and supports dip to black, dip to white and black-field wipe; it does not cross tracks and does not act on cut points with a gap or an overlap conflict.
  The transition is split across both sides of the cut point, each side using at most half of the corresponding segment (at least 2 frames), needing no extra material and not changing the audio.
  It processes only the picture of these two segments, keeping opacity and transforms, and does not cover the lower tracks.
  When the two segments are moved apart the transition pauses, and it resumes when the same pair meets end to end again; the project JSON and the undo history save the relationship.
- Clips on the same track may overlap (layering is expressed with multiple tracks); speed change is a constant-rate remap (no curve speed ramps).
- Card library cards (demo / native cards) are choreographed at 30fps (`CARD_FPS`), and finished-film unit cards use the finished film manifest's fps (`CardDef.sourceFps`);
  when the project fps differs, dragging a card onto the timeline converts the duration via `clipDefaultsFor` and reverses the speed, with the playback speed unchanged; media cards
  (video / audio / image, `timing: "realtime"`) only convert the duration and do not change speed. Freeze does not change `useVideoConfig().fps`,
  so if a card uses per-second timing such as `spring({fps})`, the rhythm shifts in a non-30fps project, and the properties panel warns about this; finished-film units are unaffected
  (their frame rate matches the project). Timecodes / clip seconds / preview headroom are all counted in the project fps.
- `open.mjs` only restarts the dev server it started itself (`.dev.pid` + verification of the process command line); when the port is
  occupied by a manually started server it errors out and exits, because the `@proj` alias is fixed when vite starts and a refresh does not switch projects.
- Audio clips are trimmed to the finished film's total length on import (a `<Sequence>` in the original film that runs past the composition end is already cut off).
- The grayscale textures demo cards need (`textures/live/*.png`): when the project brings its own `public/textures` the project's wins,
  otherwise the workbench falls back to linking `demos/_textures`; when a project texture and a demo texture have the same name but different images, the demo preview gets "reskinned".
- The project's `src/` is bundled into the workbench by symlink, and `react`/`remotion` resolve to the workbench's node_modules
  (remotion 4.0.484 / React 19); if the project uses packages other than `@remotion/three`, `three`, `@remotion/motion-blur` and
  `@remotion/google-fonts`, first install the same versions in `workbench/`.
