# pipeline: the eight-stage production pipeline

Eight stages, so that directional questions never enter the expensive shot-by-shot stages.
Empirical details come from retrospectives on several delivered promo films (the template film is in `template/`).

## Contents

- Stage 0: Product understanding and execution constraints
- Stage 1: Visual direction and styleframe
- Stage 2: Feature-to-shot mapping
- Stage 3: Storyboard and production release
- Stage 4: Final asset capture
- Stage 5: Shot-by-shot implementation
- Stage 6: Sound design
- Stage 7: Independent final review and delivery

This file is the complete pipeline for **autonomous free creation**: the judgments of stages 0-3 are made and recorded by the Agent from the project content,
without waiting for user confirmation at each stage, and it then continues straight into stages 4-7. The purpose, audience, features, aspect ratio,
audio or data requirements the user has already given are hard constraints.

Using the Ink Press template directly does not go through this pipeline; follow the original replacement flow in `template/TEMPLATE.md`. When the template
documents refer to stage 4, they borrow only its asset capture method.

**When co-creation enters this file from `guided-free-creation.md`, do not rerun from the start.** That flow
has already completed and confirmed stages 0-3; continue directly from stage 4, final asset capture, without asking again or redesigning.

Two execution principles (absorbed from real-project retrospectives):

1. **The final design spec and storyboard together form the production release.** The storyboard table lives in the design spec
   (four columns `| # | Time | Shot | Key motion |`); confirming the release does not reopen business or creative questions
   already confirmed, and only fills in open items needed for implementation.
2. **Acceptance runs through the whole process and is not the last stage.** Every shot task ends with visual acceptance of a `npx remotion still`
   still frame (outputs archived by version in `out/qa/`), and the whole film is re-rendered after each round of feedback edits.
   Stage 7 only upgrades this running routine into a formal self-check report against aesthetic-rules.md.

A note on flexible ordering: the styleframe may first use HTML and a few safely pre-checked assets; what matters is that **before shot-by-shot
implementation starts, the final assets must be captured according to the settled storyboard**. If an asset direction is wrong and only shows up
after the shot-by-shot stage, the whole set of scenes is scrapped.

---

## Stage 0: Product understanding and execution constraints

Before writing video code or capturing final assets, do a read-only check of the project's positioning, main features, page states, visual
tokens, launch method and data risks. From project evidence and what the user has already described, produce a product brief and a requirements-to-execution
decision table, making clear how the purpose, audience, core selling points, must-show features, duration / aspect ratio / language, audio and
data policy actually affect this film.

In autonomous free creation the Agent makes dynamic judgments on omitted items and writes them into the design spec, without pausing for user confirmation.
When the user has specified a BGM, first analyze its rhythm per `references/music-beat-sync.md`; when not specified, the Agent
chooses one at stage 6 according to the product and release scenario. Public demo data may be used once its public status is confirmed; customer,
personal, internal, secret, live or other sensitive data must always be fictionalized, redacted or frozen first.

**Output**: product brief; requirements-to-execution decision table; clear data and audio constraints.

---

## Stage 1: Visual direction and styleframe

**Goal**: lock the whole film's color palette, typography, lighting and camera temperament with the cheapest artifact,
so that every directional argument happens before the first line of Remotion code is written.

**Steps**:

1. From the current project, generate up to 3 text directions. Attach to each direction a set of **motion personality tokens**
   (derivation method in the "brand to motion parameters" table below), but do not treat Ink Press as a fixed option.
2. The Agent chooses the best-fitting direction on its own from the product visuals, purpose and audience, and writes the choice and trade-offs into the
   design spec; it does not pause for the user to choose.
3. For the selected direction **do not render video and do not write Remotion code**; write one pure HTML/CSS
   styleframe page with 2-3 static 1920x1080 key frames.
4. Verify typography, palette, materials, composition, lighting and information density by screenshots with Playwright/Puppeteer;
   easing and camera speed are still judged from tokens, the shot cards' demos or a short motion test. If strict brand guidelines
   or a clear reference film already exist, you may record the reason and skip the styleframe.
5. If the user supplied a reference film: after downloading, extract frames with ffmpeg (`select=eq(n,...)` for about 100 frames,
   `tile=4x5` to make a contact sheet), do a motion breakdown of each animation / transition / effect,
   and write a three-column table "technique | reference film's implementation | adopt or drop" into the design spec: **selective adaptation,
   no forced application**. The same goes for image references: they describe the feel of "one kind of shot",
   not a film-wide style rule.

**Brand-to-motion parameter derivation**. Do not choose easing / duration by feel; first place the brand on two axes,
then start from the nearest preset:

- **Energy axis**: low (calm / premium / institutional) to high (sports / startup / entertainment),
  which decides duration, overshoot and squash amount;
- **Tone axis**: serious (finance / medical / enterprise) to playful (consumer / social / kids),
  which decides path straightness and the amount of secondary action. The product visuals themselves are evidence (sharp geometry means engineering feel,
  rounded corners + bright colors mean soft and playful); brand words stated by the user override visual inference.

| Preset (category) | Main duration @30fps | Entrance easing | Overshoot | squash |
|---|---|---|---|---|
| Professional trust (fintech / enterprise / B2B) | ~21f | bezier(0,0,0.2,1) | 1.0 no bounce | 0 |
| Refined premium (luxury / fashion) | ~48f | bezier(0.4,0,0.6,1) | <=1.02 | 0 |
| Energetic bold (sports / games / startup) | ~18f | bezier(0.16,1,0.3,1) | 1.12 | 0.25 |
| Lively delight (consumer / social) | ~27f | bezier(0.34,1.56,0.64,1) | 1.08 | 0.18 |
| Calm care (health / education) | ~42f | ease-in-out symmetric | 1.0 | <=0.04 |
| Warm friendly (small business / community) | ~26f | bezier(0.25,0.46,0.45,0.94) | 1.04 | 0.08 |

Usage: pick the preset, fine-tune along the two axes, and write the tokens into the design spec. Two self-checks:
(1) describe the finished film's motion in three words: do they match the brand words; (2) the same set of tokens must govern
entrances, transitions and hold rhythm: one brand, one motion voice, and mixing two sets reads as a patchwork.
Note that when a preset value conflicts with a hard precedent in the library, the precedent wins: where a landing must bounce, y1 must be >1,
and "professional trust does not bounce" refers to fade / slide actions that carry no landing metaphor.

**Output**: a styleframe for the selected direction; palette / typography / lighting tokens + motion personality tokens;
(when a reference film exists) the motion breakdown table.

**Common pitfalls**:

- Making style proposals with rendered video: too expensive, and the psychological cost of changing direction is high too. Static frames are enough to set the tone.
- Applying a reference-driven style move globally in one sweep: decide stylized camera positions shot by shot (information-dense
  list / stack shots are more readable head-on).

---

## Stage 2: Feature-to-shot mapping

**Goal**: choose a suitable motion grammar for each must-show feature, without writing the full storyboard ahead of time at this stage.

**Steps**:

1. **First list the product's features and map each to a shot**. A core feature left unshot means rework;
   one animation technique (fly-in / stack / page turn) is the protagonist only once in the film, and homogeneity is a rework signal.
2. Scan the frontmatter of all cards in `references/shots/` and, by purpose, energy, suggested duration,
   limits and required page state, choose a first and a backup card for each feature; the Agent settles this on its own and records the reasoning.
3. Read the chosen cards in full and locate the exact demo source through "Reference implementation". When no suitable card exists a new one may be written,
   but the scope and verification risk must be explained in the design spec.

**Output**: the feature-to-shot mapping table; chosen card names, variants and demo source locations.

---

## Stage 3: Storyboard and production release

**Goal**: arrange the settled feature-to-shot mapping into a complete shot sequence with an energy curve, and turn it into a frame-level
implementation plan. In autonomous free creation the Agent releases it on its own, without pausing for confirmation.

**Steps**:

1. First check whether `references/sequences/` has an applicable sequence template; if so, allocate slots
   and frame budgets by its fill-in process, then arrange the mapped shots as low-energy opening, then feature segments alternating with breathing slots, then high-energy close.
2. **When a BGM is already specified**: first produce a music structure table (full-energy start point / breakdown beat numbers,
   see music-beat-sync.md section 2), anchor all shot boundaries to beat numbers, and give the strongest hits to
   the film's 2-3 big slams; breakdown sections are naturally the brand's breathing slots.
3. Write the full storyboard table: shot order, duration, feature information, concrete page state, shot card and variant, main action,
   asset source, captions, transition and SFX. Each shot tells only one main motion.
4. When laying out the timeline, **reserve a hold/rest frame budget**: hold for at least 1s (30f) after the brand wordmark settles,
   0.5s of stillness at the end of batch motion, and at least 3s for the opening's main action. Rhythm rework is one-directional:
   too fast always gets reworked, and slowing down has never been rejected.
5. After the Agent checks that the storyboard matches the product brief, requirement decisions, visual direction and shot mapping, it releases it on its own,
   and translates the storyboard into a frame-level timeline in the implementation plan:
   `| shot | from | duration | content |` (for beat-synced films from/to are all written as `beatF(n)`),
   assigning each shot a source file and acceptance frame numbers.

**Output**: the design spec (with style tokens + motion breakdown + storyboard table);
the frame-level timeline.

**Common pitfalls**:

- Arranging shots by feel without checking the feature list: core features left unshot and homogeneous animation techniques both mean rework.
- Overloading the opening: keep opening information small and focused, one protagonist and one complete action arc.
- A duration budget with no breathing slots: motion fills every frame, and adding holds shot by shot later means shifting frames across the whole film.

---

## Stage 4: Final asset capture

**Precondition**: the final design spec and storyboard have been released. In co-creation the user's confirmation is the release; in autonomous
free creation the release is the Agent completing a consistency check and recording it. The few safe
screenshots taken earlier for the styleframe serve only as direction verification and must not directly replace the final assets.

**Goal**: strictly following the final storyboard, get all the real page assets every shot needs, including full-page textures, element
slices and coordinate tables, laying the foundation for 2.5D camera moves and page-space animation.

**Steps**:

1. Start the product's local dev server (for desktop products use a window screenshot tool, producing the same three-piece set).
2. Copy `assets/scripts/capture-template.mjs` into the project, change BASE_URL and the selectors,
   and run it once to produce the three-piece set:
   - **Full-page 2x screenshot**: viewport 1920x1080, `deviceScaleFactor: 2`; before the screenshot
     `document.fonts.ready` + a 600ms settle, and live-synced pages wait another 1.5-2s.
   - **Per-element cutouts**: screenshot element by element by semantic selector; floating pieces use a transparent background, and shots that need
     "cards flying onto an empty board" additionally capture an empty backplate.
   - **layout.json**: records each element's `{x,y,w,h}` bbox in the full-page coordinate system and each page's
     `pageH`, for direct use by fly-in targets, mask positions and entrance regions.
3. Support incremental recapture by page / element. Live data sources are first frozen, fictionalized or redacted per the stage 0 data policy
   before final capture.

**Output**: `public/textures/` full-page images, element slices and empty backplates; `layout.json`;
a re-runnable capture script.

**Common pitfalls**:

- Doing a full capture before the storyboard is released: page states and asset scope are not settled yet, causing repeated captures.
- Hand-building HTML to recreate an existing page: recreation goes through real screenshots by default; hand-built UI is only for non-recreation scenes.
- Not freezing live data sources, or screenshotting the whole page without recording layout coordinates.

---

## Stage 5: Shot-by-shot implementation

**Precondition**: there must already be a runnable Remotion project (30fps, 1920x1080, with Compositions registered in `src/index.ts`;
a new project can be initialized with `npx create-video@latest` and then the
`assets/lib/` components copied in; on the template route start directly from `template/`).

**Goal**: implement shot by shot according to the frame-level timeline, proving quality as each shot is done:
acceptance begins at this stage and is not left to the end.

**Steps**:

1. **For each shot, resolve, then read three things** (a hard rule, not skippable): confirm the card name and variant against the shot cards in `references/shots/`, then read the corresponding recipe card in full,
   then, following the card's "Reference implementation", locate and read the exact demo TSX in full, then copy the `assets/lib/`
   components into the project.
   Styles marked "reference only, needs custom implementation" are not recommended by default, and may be implemented only after the user names them explicitly,
   with the risk noted.
   The demo code is the tuned source of truth for parameters (easing, duration ratios,
   mask-off timing and the workarounds for known pitfalls are all in it). It may be adapted to the target product,
   but parameters marked as "known pitfalls / crux" on the recipe card must not be downgraded, and the quality bar only goes up.
   Writing it fresh from the card name and your own understanding means giving up all the tuning accumulated, and the measured texture is a notch worse.
2. **PageCam is the foundation of every "real page" shot**: full-page texture + keyframed 2.5D camera +
   page-space overlay, with children positioned in page CSS px, in the same coordinate system as layout.json.
3. **Pre-bundle + single-browser still acceptance (the highest-frequency action)**: move large textures / backup files (`.orig*`) out of
   `public/`, hardcode 2 acceptance frame numbers per shot in the plan, and run the single-browser batch still script
   `assets/scripts/render-stills-fast.mjs` as soon as the shot is done (passing `src/index.ts` re-bundles, and when a Remotion CLI exists
   it reads the project config. After a successful bundle it fully replaces `build/`, keeping no deleted assets; it replaces only an empty directory or an existing Remotion bundle,
   and the source entry and still outputs must be outside the bundle directory.
   Passing `build` reuses it as is and skips bundling): it opens **1** Chrome instance via `openBrowser('chrome', { chromeMode: 'headless-shell' })`
   and passes **`puppeteerInstance`** to `selectComposition` / `renderStill`
   (never pass `browserInstance`, which is silently ignored, and also avoid launching several `npx remotion still` CLIs concurrently,
   which makes many browsers fight over the CPU). After pre-bundling, 5 1080p stills measured about `1.8s`, not counting bundling time (single-card acceptance can also run `npx remotion still
   build <Comp> out/qa/<name>.png --frame=<N>` directly). Only after you have visually checked composition, glitches and text sharpness yourself is it done.
   For shots containing captions, corner tags, legends or key lines, follow [aesthetic rule Q11](aesthetic-rules.md)
   to measure the actual text height and line width on the finished film, then scale proportionally to 480px wide and recheck; when delivering both landscape and portrait, accept each separately.
   Archive still outputs by iteration version in `out/qa/`, so that when the user pastes frame feedback you can match it directly.
4. **Whole-film render after each round of edits, and single-project multilingual parameterization**: first run
   `npx remotion bundle src/index.ts --out-dir=build` to produce the bundle (`template/.gitignore`
   already ignores `build/`), then run `npx remotion render build <Comp> out/promo.mp4`
   (for multilingual versions, use `inputProps` in the **same project** to drive a copy dictionary and localized assets, and render each language from the same `build/` via
   `--props=props-<lang>.json`, without duplicating a second project directory),
   then use `ffmpeg -i out/promo.mp4 -vf "select=eq(n,...)"` to extract keyframes from the finished film for review.
   The actual form is "still the frames of whichever shot you changed, then re-render the whole film", a cost that is acceptable and eliminates surprises at the seams.
5. Keep small tools for pixel-level self-checks: crop and enlarge to see text sharpness (crop), two-frame pixel diff,
   measuring element bboxes against composition.
6. **Iron rules of determinism and concurrent fonts**: no `Date.now()` / `Math.random()` / argument-less `new Date()`.
   All pseudo-randomness uses a fixed seed (mulberry32 / hash function, with the seed derived from the index), and self-hosted
   `FontFace` subsets call `useState(() => delayRender('fonts'))` synchronously during component render and explicitly declare
   `unicodeRange`, ensuring multi-tab concurrent screenshots under `--concurrency` are reproducible frame by frame with zero fallback-font flashes.
7. Self-check against `references/aesthetic-rules.md` as you go (without waiting for stage 7):
   an easing for a landing that must bounce needs y1 >1, light effects are clipped into the rounded corners, when text blurs under 3D check
   the rasterization path first (CSS `zoom` layout-level enlargement, not transform scale) rather than tuning DoF;
   keep a single texture's width and height `<= 4096px` (avoiding the ANGLE WebGL `8192px` limit), pre-bake large blurred background images
   offline, and do not put a runtime `filter: blur()` / `backdrop-filter` /
   SVG `<feGaussianBlur>` on layers scaled by `>1.2x`.
8. For vague user feedback ("the first title"), confirm the referent before acting; if a change lands wrong, revert the whole
   commit immediately and start over, without patching on top of a wrong version: keep each change as its own commit
   for clean rollback.
9. **Leave an interface for the post-delivery motion workbench** (`references/workbench.md` sections 2-3): write the timetable only once
   (`SHOTS` is the single source of truth, and the caption table / SFX pins / transition points are derived from it and `export`ed); make a shot's context-level
   parameters (copy / color / font size / position) props with defaults, and keep rhythm-crux values constants;
   `src/workbench.ts` imports these tables and adds `component` / `props` / `schema` for each unit.
   The template route already includes this (`template/src/workbench.ts`), and in free creation it is added after the timeline is final;
   before delivery run `cd workbench && npm run parity` to prove the breakdown is lossless.

**Output**: per-shot commits; the `out/qa/` still archive; a whole-film mp4 render each round; the `src/workbench.ts` manifest.

**Stage output**: the whole-film rendered video (one version per iteration) + key stills. Autonomous free creation does not
pause for confirmation on this output; user feedback is folded into the next round when the user volunteers it.
The user may give feedback by "screenshotting frames from the finished film and pasting them", and both sides review on frames.

**Common pitfalls**:

- Leaving the first inspection to the user: you must extract frames and watch the film yourself before delivery; problems like "the shot's viewing angle is bad,
  and there is a small shake" should not be discovered by the user.
- Skipping the demo code and writing from scratch: the parameters were tuned through several rounds of real rulings,
  and a freshly written version almost certainly steps on known pitfalls.
- Product promo films default to no handheld shake; camera noise is used only when a documentary feel is explicitly pursued.
- Broadcasting decorative glint / bloom: batch element entrances rely on the motion itself. A single-point high-quality light effect is fine,
  but broadcast is cheap.
- Blurry text under a 3D push-in: the root cause is the texture source resolution / rasterization path, so check the asset chain first
  (2x texture + CSS zoom + separate 4x screenshots of key elements), and do not touch the camera and depth of field first.
- A fly-in animation whose end point hovers in the air: elements must land in real slots of the page layout (embed, settle,
  line up into the scroll flow); hovering above the page without landing looks fake.

---

## Stage 6: Sound design

**Goal**: BGM sets the whole film's energy skeleton, SFX are pinned beat by beat to motion keyframes,
and the timbre fits the "product promo film" genre and not UI event semantics.

**Precondition (the most expensive lesson about order)**: **start only after the picture timeline is locked.**
Every time the picture moves, the whole pin table must be re-aligned. If the picture really changed again, the closing action always
includes "re-align the whole SFX table's frame numbers", and audio-picture misalignment is a must-check.

**Steps** (details and precedents in `references/sound-design.md`):

1. Read `references/sound-design.md` and `references/sfx-sourcing.md`, and search Freesound for SFX according to the storyboard's
   actions, materials, durations and timbres. A new project does not pick sounds from the template or a shared local library.
   Default to CC0, and CC BY is optional where attribution is allowed; relevance and source match come first, with download counts / rating counts only as support.
2. Download to the project's `public/audio/sfx/` with `assets/scripts/sfx-source.py get`, check the license on the detail page,
   and save `audio-manifest.json` and `FREESOUND-CREDITS.md`. What the script downloads is an MP3 preview,
   not to be treated as the original lossless audio; for original sound quality requirements, obtain it through the flow supported by the asset page and remeasure.
3. **BGM**: when one is specified, reuse the earlier rhythm analysis; when not, choose one with the product direction in mind, and `assets/audio/bgm/`
   may supply alternatives. Candidates must be auditioned laid under the finished film, with the volume leaving room for SFX / voiceover by measurement.
   BGM is controlled independently by the `bgm` inputProp, and two versions, with BGM and without BGM (SFX kept), are delivered from the same timeline.
4. Judge timbre by film genre and the actual sound source: camera-move whoosh, landing impact, build-up riser, light effect sparkle,
   transition transition; clicks / switches / shatters need foley. Synthetic feedback chimes are used only with a clear narrative reason.
5. **Central SFX table + relative pinning**: `{ from, src, volume }[]`, with each entry commented with its action,
   and `from` using `SHOTS.x.from + offset` or `beatF(n)`, never a bare absolute frame number;
   deduct the source peak and output track offset per sound-design section 4.6. Remotion uses fixed files inside the project.
6. The analysis record from download is used to decide the playback window, gain and candidate peak. For action samples longer than 5s give an explicit
   `durationInFrames`, lay ambience by segment, and keep the natural tail of impact reverb. After processing, reanalyze and update
   the file hash and modification record; a 10ms energy peak is not LUFS/true peak and does not automatically equal the semantic landing point.
7. Anti machine-gun for repeated hits: alternate different samples, step the volume down, make the spacing follow the animation's acceleration, and collapse dense sections into a swoosh.
   In strong-kick films give SFX only to actions unique to the picture, and save accents for the few peaks in the storyboard.
8. Audition and verify peaks in the finished film's context, confirming foley is audible, does not clip, and does not cover necessary voice.
   Metadata and measurements cannot stand in for an audition conclusion; record honestly when a candidate has not yet been auditioned.
9. If the storyboard uses a three-beat ending phrase, match Freesound's riser, impact, sparkle to the actual actions,
   without copying the template's source names / frame numbers. A failed download is not silently replaced from an old library; retry only the failed items as results indicate.

**Output**: the finished film with sound; the SFX relative pin table; the fixed in-project audio, source license list, attribution file and analysis record.
Attribution for CC BY material ships with the delivery, and at release goes into the description or the film's credits.

**Stage output**: the whole-film render with sound. Autonomous free creation continues into final review without pausing for confirmation.

**Common pitfalls**:

- Pinning sound precisely before the picture is locked, and missing the SFX recheck on later changes.
- Choosing by download count alone and getting an unmatched source, or treating a synthetic chime as real UI foley.
- Not setting a playback window for a long sample, or copying a gain while ignoring the material's own peak.
- Treating an MP3 preview as original lossless audio, leaving the license as only a search tag, or leaving CC BY attribution only inside the project.
- Referencing remote URLs directly in the render timeline, so network changes make the finished film non-reproducible.

---

## Stage 7: Acceptance

**Goal**: upgrade the still-frame / whole-film self-checks running through the whole process into one formal whole-film inspection,
while also verifying that the finished film faithfully executes the product brief, requirements-to-execution decision table, visual direction, shot mapping and storyboard
confirmed or recorded in the current mode; produce a report item by item against the final review and the aesthetic rules, then do the final render and deliver.

**Steps**:

1. Render the latest version of the whole film and extract all keyframes with ffmpeg (at least three per shot: mid-entrance,
   action peak, after settling). For a film with BGM render two versions here: with BGM
   and without BGM (SFX kept); the no-BGM version is rendered from the same timeline via the `bgm` inputProp reserved at stage 6:
   write a `props-nobgm.json` (content `{"bgm":false}`)
   and then `npx remotion render ... --props=props-nobgm.json` (reliable across platforms;
   on macOS/Linux you may also inline `--props='{"bgm":false}'`, but the Windows shell strips the double quotes of
   inline JSON, so a file must be used). Do not create another project, and do not strip the track with ffmpeg afterward.
   Distinguish the names (such as `promo.mp4` / `promo-nobgm.mp4`).
2. **Independent final review (required)**: dispatch a subagent with a clean context for a third-party review.
   Do not give it excuses from the production process, the edit history or hints that it "should pass"; provide only: the latest finished film
   (both versions for a film with BGM, for the A8 check),
   the extracted keyframes, the creation mode, the product brief, the requirements-to-execution decision table, the confirmed or recorded visual direction / tokens, the styleframe or the reason it was skipped,
   the feature-to-shot mapping,
   the shot card names and specific variants, the exact
   demo TSX located by the card documents, the final storyboard, the chosen shot cards,
   `references/final-review.md` and `references/aesthetic-rules.md`.
3. The review Agent checks product goals, feature completeness, visual direction consistency,
   shot card / variant fidelity, storyboard consistency, data safety, audio-picture sync and visual technical quality per `final-review.md`. Going shot by shot,
   looking at frames and at the film, it gives conclusions like "F2 ✗ (frame 340 lacks the confirmed knowledge graph feature)" or
   "Q2 ✗ (text blurry at frame 615)", with each issue attached to a verifiable frame number / screenshot.
   Shot card adaptation is not required to be pixel-identical to the card's demo, but it must keep the motion grammar, key durations,
   known-pitfall / crux parameters and the specific variants the user named.
4. Content-level self-check: for each shot ask "what new information does it give", and delete repeated shots / repeated taglines;
   rewrite the copy against the final picture, and give pure animation segments narration captions too, leaving no mute segments.
5. Final audio-picture alignment check: play back each SFX at its frame and confirm there is no misalignment (if the timeline moved
   after stage 6, re-align first and then verify). For beat-synced films do the post-render backtest per music-beat-sync.md section 5;
   it passes only if all cut-point errors are <=3f.
6. Fix items from the review report go back to stages 3/5/6 as small loops: plan or storyboard deviations back to stage 3, picture implementation
   problems back to stage 5, sound problems back to stage 6; once the checklist passes, do the final render.
   The final render repeats the two-version render of step 1: a film with BGM is delivered in two versions, with BGM / without BGM,
   and the no-BGM version lets the user add their own music or platform music afterward.

**Output**: the independent review report (final-review + aesthetic-rules checklist + frame-number evidence)
+ the final-render film (two versions, with BGM / without BGM).

**Deliverables**: review report + the film in two versions (with BGM + without BGM).

After delivery, first proactively open the motion workbench with `node workbench/scripts/open.mjs <project directory>` (the browser automatically
splits the film into multiple tracks, and the user can fine-tune visually and export directly; see `references/workbench.md`).

**Common pitfalls**:

- Treating acceptance as "the last thing to do": this stage is only the wrap-up. If the first five stages skipped still-frame self-checks,
  the volume of problems piled up here makes the checklist meaningless: acceptance running through the whole process is the standing pattern.
- A self-check report that degenerates into "all ✓": the user reads every word on screen and screenshots frames to compare,
  so every conclusion in the report should come with a verifiable frame number / screenshot.
- The production agent writing its own review report: confirmation bias is unavoidable, and the independent subagent review
  cannot be omitted.
- Checking only "does it look good" and not "does it meet the production baseline of the current mode": a missing feature shot, visual direction drift,
  a wrongly used shot variant and unconfirmed data all count as final review failures.
