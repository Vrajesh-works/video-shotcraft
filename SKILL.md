---
name: vmotion-shots
description: Create cinematic product videos from frontend projects or webpages with Remotion, real page captures, shot cards, the Ink Press template, beat sync and sound design. Use for full product promos, reproducing Ink Press, single shot-card effects, or finding, adding, replacing and aligning sound effects in an existing product video or shot, including candidate-only SFX searches.
---

# vmotion-shots: cinematic product video production

A self-contained production library: 124 shot recipe cards (with demo implementation
source), a complete approved promo film template, reusable components, a Freesound SFX
sourcing tool with BGM candidates, and a staged workflow.
The current focus is web and desktop product promos, but the shot cards are a general
motion vocabulary, so you can also pull a single card to make one shot in any video.

## First decide the scope of the task

**Sound effects for an existing video or shot only**: read `references/sound-design.md` and
`references/sfx-sourcing.md` directly and go to the sound sourcing, analysis or alignment steps. There is no need to pick a full-film creation mode.
If the user only wants candidates, run `sfx-source.py search` and give the source pages and preview links. Do not download, change the picture or render.
When the action, material, target length and license requirements are enough to search, do not ask the user to provide a full video project first.
If the user already specified an audio file, keep using it. If it needs measuring, run `analyze`, and do not search for a replacement sound on your own.
Adjusting BGM alone follows the BGM flow in sound-design. When the user wants silence or explicitly no sound effects, do not trigger an SFX search.

**For a new full promo film**, continue with the modes below.

A full promo has three modes that are never merged. Before starting asset capture, storyboarding or implementation, check whether the user
has already chosen one. If so, execute it directly, do not ask again, and do not switch to another mode.

1. **Use the template directly**: keep the original Ink Press replacement flow. Read `template/TEMPLATE.md`,
   and replace the screenshots, copy and brand information with the target product's, following the existing shot structure.
2. **Autonomous free creation**: read `references/pipeline.md`. The agent decides the visual direction, shot mapping, storyboard, assets and audio
   on its own, based on the user's existing requirements and the project content, and pushes straight through to the finished film. It does not pause for user confirmation
   at the product brief, styleframe, shot mapping or storyboard stages.
3. **Co-creation**: read `references/guided-free-creation.md`. The agent first proposes grounded
   judgments and plans, and the user confirms in turn the product brief, requirement decisions, visual direction, shot mapping and final
   storyboard. Once the storyboard is released, move on to the final asset capture and production stages of `references/pipeline.md`.

If the user supplied a project path, URL, screen recording or page screenshots but has not chosen a mode, first do one **minimal,
read-only product check**: understand the product positioning, main features, page visuals, states that can be shown and asset risks.
Do not modify the business project, do not capture sensitive data, and do not write video code. After the check, present the three modes and state:

- Whether Ink Press suits the product, with the specific reasons it does or does not;
- Whether autonomous free creation and co-creation each suit it, and which product visual cues each is expected to keep;
- Which mode the agent recommends, with the reasons and trade-offs.

Then ask explicitly: **"Based on the product check above, I recommend the XX mode. Shall we continue with this mode?"**

If the user has not yet provided a project or page that can be checked, briefly introduce the three modes and then ask. Do not recommend Ink Press by default
just because it is a ready-made template.

- User chooses the template: read `template/TEMPLATE.md` in full and follow the original template flow.
- User chooses autonomous free creation: read `references/pipeline.md` in full, and the agent proceeds on its own without waiting for confirmation at each stage.
- User chooses co-creation: read `references/guided-free-creation.md` in full and collaborate at its confirmation points.
- User has not decided: stop here and wait for the choice. Do not choose for the user by default, and do not start production.

**Exception 1: if the user has already named the Ink Press template, treat template mode as chosen.**
For example, "Use the Ink Press template to make a promo for my product." Do not ask again; read
`template/TEMPLATE.md` in full and follow the template route.

**Exception 2: if the user has explicitly said to use or refer to certain shot cards, the shot constraint is already chosen.**
For example, "Use `deck-deal-flyin` and `row-embed` for this video" or "Refer to the effect of
`spotlight-hero-card`." Do not introduce the template or ask whether to use it. Confirm the named shots by matching the
card names against the `name` frontmatter under `references/shots/`, read each card in full, and locate the exact demo source from the card's
"Reference implementation" section. A single shot can be executed once the target assets are clear. For a full promo, if the user has not said whether
to use autonomous free creation or co-creation, ask only about those two modes, and treat the named shots as a constraint on later production. They are not
automatically co-creation.

## Four ways to use it

1. **Full promo (template route)**: you want a result highly similar to the template film →
   read `template/TEMPLATE.md` and follow the "guide to reproducing for a new product", replacing assets and adapting shot by shot.
2. **Full promo (autonomous free creation)**: you want a new style and authorize the agent to decide →
   read `references/pipeline.md` and run from product understanding straight through to the final check, with no stage-by-stage confirmation.
3. **Full promo (co-creation)**: you want to take part in key decisions → read
   `references/guided-free-creation.md` and confirm the product brief, requirement decisions, visual direction,
   shot mapping and final storyboard. After release, continue from the final asset capture stage of the pipeline.
4. **Single shot or single effect**: pick a card from `references/shots/`, read the card in full and locate the exact demo source from its
   "Reference implementation" section, then adapt it to the target assets.

## Boundary between autonomous free creation and co-creation

**Autonomous free creation** hands the creative and engineering decisions to the agent. The agent derives the product focus, visual direction,
shot mapping, storyboard, asset handling and audio plan dynamically from the project content, records the key judgments, and executes directly. Unless a necessary
input is missing and cannot be safely inferred, it does not ask questions, does not pause at each stage, and does not ask the user to confirm intermediate products.
The user's explicit existing requirements are always constraints and cannot be overridden by the agent's defaults.

**Co-creation** is the only mode with stage-by-stage confirmation. By default read `references/guided-free-creation.md`, ask only
1 to 3 questions per round, the ones that best reduce rework, and pause for user confirmation at the product brief, requirement decisions, visual direction, shot mapping and final storyboard.
The user confirms the business and creative direction; the agent independently handles the capture method, implementation parameters,
SFX pinning, the Remotion project, rendering and technical QA.

In co-creation, when the user explicitly says "you have full authority" or "skip confirmation and just do it", switch to autonomous free creation
and record that choice. Do not claim to proceed autonomously while still asking for confirmation at every stage.

A feature-to-shot mapping only answers "which motion grammars to use". It is not a complete storyboard. After co-creation confirms the mapping,
the agent must continue to give the shot order, durations, concrete pictures, page states, asset sources, captions, transitions and
SFX. Only after the complete storyboard is confirmed does the process move to final asset capture. When the user copies shot names from a card listing, they only need to
give the card name or "card name · style name", and the agent is responsible for reading the local recipe card and demo source.

## Core principles

1. **Reproducing an existing page must use real screenshots. Hand-built UI is limited to non-reproduction scenes, and quality and clarity
   of expression are hard gates.** When showing a product's real pages, the first step is to start a local dev server
   and use a headless browser to capture a full-page 2x texture + element-level cutouts + a layout.json coordinate table.
   Non-reproduction scenes (abstract openings, brand segments, standalone showcase components) may use hand-built UI, but if it cannot reach
   publication-grade quality or the audience cannot tell what it expresses, go back to the screenshot route. Page data is handled by risk:
   public demo data may be kept only after the product brief explicitly confirms it. Customer, personal, internal, secret,
   live or other sensitive data must be replaced with fictional or redacted content, and frozen before capture.

2. **The visual language of the whole video must grow out of the product itself. Do not invent an unrelated
   "promo skin".** Before making a styleframe, extract from the product or website design system, source code or
   computed styles, and write into the design spec: font families and weights, type scale,
   line height and letter spacing, grid, spacing, alignment, information density and corner radii, plus the background / surface / body text /
   accent / status colors, gradients and materials. All titles, captions, numbers, title cards, layouts,
   transitions, particles, light effects and other motion colors in the film must reuse or restrainedly extend these tokens,
   and match the product's tone, taste and texture. On the template or shot card route, inherit only the
   shot structure, motion grammar, rhythm and already tuned parameters; fonts, typography, colors and materials must be re-skinned for
   the target product. If the narrative requires departing from the product's visuals, co-creation states the reason first and lets the user
   confirm; autonomous free creation writes the reason and trade-offs into the design spec and continues.

3. **Cinematic feel comes from the combination of camera moves, light, rhythm and sound, not from showy animation.**
   What has been repeatedly approved: a single hero with a complete action arc (spotlight → push in → float → settle back),
   acceleration driven by a physical metaphor (dealing cards), side-angle orbit close-ups,
   and the riser→impact→sparkle sound phrase. Batch elements enter through the motion itself,
   not by glowing one by one. Decorative glint / bloom sprayed everywhere looks cheap, while a single high-quality light effect works.

4. **Each shot tells one motion idea. Once key information lands, it must breathe.**
   One animation technique (fly-in / stack / page turn) is the lead only once in the whole film. Delete repeated shots and repeated
   taglines. The pacing preference is one-directional: all historical feedback points to "slower / hold longer",
   and never once "too slow". A brand wordmark holds ≥1s after landing, batch motion ends with 0.5s
   of stillness, and the opening main action gets a full 3s. When laying out the timeline, reserve frame budget for hold / rest in advance.

5. **For a film with a strong-rhythm BGM, all transitions and motion must land on the beat.**
   If the user has already picked the music → before starting work, run rhythm analysis (librosa grid fitting to get the true
   BPM / phase + kick / snare / hihat three-class drum hit localization), and storyboard only after the grid passes
   acceptance by transient coverage. Write the timeline in beat units with `beatF(n)`, pin sparse accents to real
   transients rather than grid interpolation points, and after rendering extract the audio from the finished film and back-test the cut error to ≤3f.
   Beat sync governs timing, not amplitude: a beat impact applied to the whole frame or camera layer counts as a
   big slam, at most 3 in the whole film (aesthetic-rules R4), and motion on the other beat points only moves element layers.
   See `references/music-beat-sync.md` for the method.
   A film with BGM always delivers two versions in the final render: one with BGM + one without BGM (SFX kept),
   rendered from the same timeline through the `bgm` inputProp, so the user can add their own music later.

6. **Using a shot card's motion requires finding the card and reading the exact demo implementation code first.**
   First check the card name against the `name` frontmatter of the cards under `references/shots/`, then follow the card document's
   "Reference implementation" to locate the specific TSX. A recipe card gives semantics and a parameter table, but the exact demo source
   is the truth for the tuned parameters (easing, duration
   ratios, mask-removal timing, how known pitfalls are avoided). Adaptive changes are allowed, but parameters marked
   "known pitfall / critical" on the card must not be downgraded: the quality bar only goes up, never down. Writing a new version from the card name and
   your own understanding = throwing away all the accumulated tuning.

7. **Co-creation moves the cheap confirmable artifacts to the front; autonomous free creation keeps the same judgments as an execution record.**
   The order product brief → requirement-to-execution decision table → text direction → styleframe → shot mapping → storyboard does not change.
   Co-creation hands each level to the user to confirm, while autonomous free creation has the agent decide and push on continuously. In both modes,
   do not start shot-by-shot implementation before the direction is settled.

8. **Acceptance runs throughout + an independent review before delivery.** From stage 5 on, check each shot with a
   `npx remotion still` frame, and after every round of changes render the whole film and review extracted ffmpeg
   frames. Before delivery you must dispatch a clean-context subagent for an independent final check. The review input
   includes the finished film, key frames, the product brief, the requirement-to-execution decision table, the current mode confirmation or the recorded visual direction / styleframe, the feature-to-shot mapping,
   the shot card names / variants, the exact demo TSX, the final storyboard, the chosen shot cards and the
   aesthetic rules. Following `references/final-review.md`, it
   checks plan consistency, feature completeness, shot fidelity, visual / audio technical quality and data safety together,
   and produces a report with frame-number evidence for each item. The maker has confirmation bias toward their own output, so the first check can never be handed to the user.

9. **Deterministic rendering**: no `Date.now()` / `Math.random()`, and all pseudo-randomness uses a fixed
   seed (mulberry32 / hash, with the seed derived from the index), so every frame is reproducible.

10. **Pre-bundle reuse, single-browser stills and one project for many languages**: after source changes, pre-bundle `build/` once
    and keep backup files (`.orig*`) outside the project, to avoid repeatedly copying large textures during bundling. When extracting 3 to 8 preview stills in batch,
    avoid launching several `npx remotion still` CLIs concurrently (they start several Chrome instances that compete for CPU), and use
    `assets/scripts/render-stills-fast.mjs` instead (it accepts `src/index.ts` to refresh the bundle before extracting frames, or `build` directly to reuse it,
    and auto-detects `REMOTION_BROWSER_EXECUTABLE` or the user-directory cache. When hand-writing a script, use
    `openBrowser('chrome', { chromeMode: 'headless-shell' })` and pass
    **`puppeteerInstance`** to `selectComposition` / `renderStill`. Note that `browserInstance` is silently ignored by `@remotion/renderer`).
    Multi-language versions are switched inside the **same project code** through `inputProps` + `--props=props-<lang>.json`,
    rendering from the same `build/`. Keep a single texture's width and height `<= 4096px` (bake large blurred images offline,
    and do not attach runtime `filter: blur()` / `backdrop-filter` to a container scaled by `>1.2x`), and register self-hosted subset fonts
    synchronously in `useState(() => delayRender(...))` with `unicodeRange` declared.

## Workflow

Autonomous free creation runs continuously from stage 0 of `references/pipeline.md`, without waiting for user confirmation at each stage.
Co-creation first completes the product understanding, visual direction, shot mapping and storyboard confirmation of stages 0-3 following `references/guided-free-creation.md`,
then continues from the final asset capture of pipeline stage 4, without asking again or redesigning.
In stages 2-3, scan the frontmatter of each card in `references/shots/` and choose shots along the energy curve. In stages 5-7, keep checking yourself against
`references/aesthetic-rules.md`. In stage 6, read
`references/sound-design.md` and `references/sfx-sourcing.md` and download SFX from Freesound as needed. A beat-synced film follows `references/music-beat-sync.md` throughout.

### Delivery wrap-up (shared by all modes)

After the film is delivered, **proactively open the motion workbench first** (do not wait for the user to ask):

```bash
node workbench/scripts/open.mjs <finished project directory>   # link the project → start the dev server (5198) → the browser imports the film automatically
```

Tell the user the address http://localhost:5198 and explain in one sentence: the film has been split into
tracks by shot / transition / caption / sound effect, and the title card copy, color, font size, position and speed changes can each be adjusted visually,
and when done they click "Export film". To import a split film, the project
needs a `src/workbench.ts` manifest. Write it during production following `references/workbench.md` §2-3
(the template route already includes it).

## What to read when

| When | Read |
|------|----|
| Project starts and the mode is undecided | Minimal read-only check, then offer the three full-promo modes and make a recommendation |
| Autonomous free creation | pipeline.md (the agent completes stages 0-7 on its own, without waiting for confirmation at each stage) |
| Co-creation | guided-free-creation.md (confirm stages 0-3), then continue from pipeline.md stage 4 |
| User has chosen a BGM | music-beat-sync.md (analyze first, then storyboard) |
| Template route | template/TEMPLATE.md in full |
| Storyboard design | sequences/ sequence templates (fill in the whole-film skeleton first); all of the shots/ frontmatter; read chosen cards in full |
| Shot-by-shot implementation | The full shot card + the full exact demo source located from "Reference implementation" + the matching component in assets/lib/ |
| Sound design | sound-design.md + sfx-sourcing.md (Freesound sourcing, download, licenses and source records) |
| Acceptance | final-review.md + aesthetic-rules.md in full, run through the checklist (executed by an independent subagent) |
| Writing the `src/workbench.ts` manifest / shot props + schema during shot-by-shot implementation | workbench.md §2-3 (example `template/src/workbench.ts`) |
| After delivery (opening the motion workbench) | workbench.md (`node workbench/scripts/open.mjs <project>`; the workbench's own documentation is `workbench/README.md`) |

## How to use the assets

- Components in `assets/lib/` should be **copied into the new project** and then freely modified (do not import this library).
  List: PageCam (2.5D page camera, the foundation of every "real page" shot), ClipCard (wraps an external
  video mp4 into a "card hero" that the shot cards' camera skeleton can drive, with an OffthreadVideo
  cross-fade loop that continues seamlessly when the footage is shorter than the shot), DigitRoll,
  FlashCut, Caption, FlatPanel, VerticalTicker (3D infinite scrolling wall),
  helpers (rand/shake/camera/motion). FlatPanel and helpers/camera need
  the `three` + `@react-three/fiber` + `@remotion/three` dependencies; the others only need remotion.
- `assets/scripts/capture-template.mjs`: copy it and edit the CONFIG at the top (BASE / routes / selectors).
- `assets/scripts/render-stills-fast.mjs` is a single-browser batch preview still script (it accepts `src/index.ts` or the pre-bundled directory `build`, `--props=props.json` and `--browser-executable`, works across `Win/macOS/Linux`, and reuses one `headless-shell` + `puppeteerInstance`).
- **SFX come directly from Freesound**: read `references/sfx-sourcing.md`, and use
  `assets/scripts/sfx-source.py` to search and download into the current video project's `public/audio/sfx/`.
  CC0 by default, with CC BY optional when attribution is allowed. The license is re-checked on the detail page at download time, and the source list,
  credits file, hashes and audio measurements are generated automatically. What is downloaded is an MP3 preview and must not be labeled as original lossless audio.
  Rendering only reads fixed files inside the project. The shared local SFX library has been removed. The template's legacy audio is only for running it as is,
  and a new product, even when it uses the template, picks sounds from Freesound, keeping the action semantics and realigning.
- `assets/audio/bgm/` keeps 5 BGM candidates, with licensing in `assets/audio/ATTRIBUTION.md`.
  The SFX sourcing rules do not replace BGM selection. Music or sound effects the user explicitly specifies always take priority.
- Demo source for each card in `demos/`: self-contained film-grade demos (shared parts are in `demos/_fixtures/`: `Look.tsx` visual system,
  `Polish.tsx` texture pieces, `Brand.tsx` brand pieces and so on, and a few import real-page textures from `demos/_textures/`),
  which run once copied into a Remotion project. The logo / brand copy in the picture is vmotion's own, so swap in
  the user's logo and copy when using it for the user's product.
  A few demos use `@remotion/motion-blur` (CameraMotionBlur) and need
  `npm i @remotion/motion-blur`; the list is in `demos/README.md`.
- `template/` is a complete renderable project: `npm install && npx remotion render
  src/index.ts AiflPromo out/promo.mp4`.
- **Tests (automatic verification inside the repo, run after adding a demo or component)**:
  - Pure function and tool unit tests: `npm test` (vitest at the repo root, covering `assets/lib/helpers` and
    the CLI arguments and bundle refresh regression of `assets/scripts/render-stills-fast`).
  - Demo render smoke test: `python3 assets/scripts/smoke-render-demos.py` renders the first frame of every
    demo with a duration export and asserts it does not crash (needs `cd template && npm ci` +
    motion-blur, see the testing and verification section of `demos/README.md`).
  - Freesound offline regression: `python3 -m unittest discover -s assets/scripts -p "test_sfx_source.py"` (license, source retention, failure handling and audio measurement).
  - CI (`pr-checks.yml`) already runs automatically: strict tsc compilation of all demos + vitest + smoke render.
