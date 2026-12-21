# template/: Ink Press film template, a paper-and-ink "morning read" product promo (36.2s)

A complete, approved promo project that serves as the template for a near-exact
reproduction: swap in screenshots of another web or desktop product, adapt each
shot following this document, and you get a film of the same quality.

- Spec: 1920×1080 @ 30fps, 1085 frames (36.2s), SFX-only (no BGM version)
- Style: paper, ink and amber (paper background `#f2eee6`, ink text, serif headlines, amber accent)
- Run it: `npm install && npx remotion studio src/index.ts` (preview)
  / `npx remotion render src/index.ts AiflPromo out/promo.mp4` (render)
- Check a still: `npx remotion still src/index.ts AiflPromo out/qa/f150.png --frame=150`

## 1. Film structure (AIFL_SHOTS in src/aifl/Main.tsx)

Energy skeleton: brand opening (low) → three feature segments alternating with
title-card breathing spots (medium-high / low) → the closing assembly pushes to the
peak of the film. Both wordmark moments (opening and closing) hold a full 1s once they settle.

| # | Frames | Length | Scene file | Content | Matching shot card |
|---|--------|--------|------------|---------|--------------------|
| 1 | 0-220 | 7.3s | live/SceneOpen.tsx | Ink line drawing + wordmark press opening → dashboard wide shot → spotlight hero card (float + light beam sweep + settle back) | brand-ink-open / spotlight-hero-card (for the high-resolution rasterization technique see aesthetic rule Q2) |
| 2 | 220-275 | 1.8s | PaperTitleCard.tsx | Title card 1: "All your team's research, one place to go." | paper-title-card |
| 3 | 275-465 | 6.3s | live/SceneFlyIn.tsx | Card stack close-up orbit → deal cards flying into the grid → scroll → type in search → filter → click push-in | deck-deal-flyin / type-and-filter |
| 4 | 465-565 | 3.3s | live/SceneDetail.tsx | Detail page macro close-up, rows embed one by one | row-embed |
| 5 | 565-620 | 1.8s | PaperTitleCard.tsx | Title card 2: "Paper Radar…" (with a DigitRoll digit subtitle) | paper-title-card |
| 6 | 620-725 | 3.5s | live/ScenePapers.tsx | Paper radar list stacks and presses in + counter settles | list-stack-press |
| 7 | 725-775 | 1.7s | PaperTitleCard.tsx | Title card 3: "Every project, linked to your weekly report." | paper-title-card |
| 8 | 775-885 | 3.7s | live/SceneWbr.tsx | Weekly report page "writes itself" with a typewriter reveal + past weekly reports pop into the sidebar one by one | document-typewriter-reveal |
| 9 | 885-940 | 1.8s | PaperTitleCard.tsx | Title card 4: "The whole team, on the same page." | paper-title-card |
| 10 | 940-1085 | 4.8s | live/SceneOutroLive.tsx | Defocus → elements assemble into a group photo → letterpress wordmark slams down (riser→impact→sparkle) → 1s hold | outro-group-photo-launch |

Overlay layers (all managed declaratively in Main.tsx, and all `export`ed. The
`src/workbench.ts` manifest imports from there, and the motion workbench uses it to split the film into
multiple tracks, see ../references/workbench.md):
- **TITLE_CARDS**: the copy table for the four title cards (`*word*` = amber italic highlighted word, parsed by `parseWords`),
  card2 has a subtitle + rolling digits
- **CAPTIONS**: 6 full-width narration captions at the bottom (absolute frame table), laid over the feature segments, not added over title cards or the outro
- **FLASH_CUTS / FlashCut**: 4 warm white flash transitions, `from = cut point − 5`, 5f on each side straddling the seam
- **SFX pin table**: 30+ entries of `{from, src, volume}`, each commented with the on-screen action;
  the long keyboard sample is trimmed by context using the Sequence duration (`sfxDuration`: 24f/44f)

## 2. Shared foundation components

| File | Role | Key points |
|------|------|------------|
| live/Scene*.tsx · PaperTitleCard · Caption | Each scene exports `*_DEFAULTS` (copy / font sizes / palette) and reads them as props with defaults. The schema in `src/workbench.ts` references the same object, so what you change in the workbench property panel is exactly these values. Easing / timing / camera keys are not exposed | When switching products, edit DEFAULTS first rather than scattered literals. Color values are the sRGB renderings of the original oklch tokens (ink #13110f · amber #955905 · gray ink #65635f · deep amber #ae6700) |
| live/PageCam.tsx | 2.5D page camera, the foundation of every "real page" shot | Full-page screenshot + keyframes `{frame,cx,cy,zoom,rotX/Y/Z,persp}` interpolated into camera moves. Children are positioned in page CSS px (same coordinate system as layout.json). **3D mode uses CSS `zoom` for layout-level magnification** (transform scale downsamples first and then enlarges, which blurs text; see aesthetic rule Q2 for the full fix). Optional dof top gradient blur band |
| PaperTitleCard.tsx | Title card breathing spot | Large serif words enter one by one, accent words in amber. A DigitRoll digit subtitle can be attached |
| FlashCut.tsx | Warm white flash transition | Covers only 10f around a hard cut, not used as a decorative light effect |
| Caption.tsx | Bottom full-width narration | Small monospace text with letter spacing, a light nudge on entry and exit |
| DigitRoll.tsx | Odometer digit roll | Rolls digit by digit and settles |
| live-layout.json | Page element coordinate table | `{x,y,w,h}` for each element (full-page CSS px coordinate system) + pageH for each page. Scene code imports it to decide fly-in targets and mask positions |

## 3. Asset list (public/)

- `textures/live/*.png`: full-page 2x screenshots (projects-full / detail-full / papers-full /
  wbr-full), element slices (card1-10, paper1-5, float-*, nav), an empty board
  (projects-empty), and a high-resolution close-up card (card4-hires, captured separately at 4x)
- `audio/*.mp3`: the 11 SFX used in this film (legacy fixed dependency; sources and unverified items are in `public/audio/ATTRIBUTION.md`)

> Note: the screenshot assets in this template are rendered from the fictional demo pages in `themes/ui.cjs` (all data is made up). Regenerate them with `scripts/build-palette-assets.cjs` plus a Playwright screenshot of each clip listed in `src/themes/palette-assets.json`.
> Before distributing a film externally, replace the whole set with screenshots of the target product itself.

## 4. Guide to reproducing for a new product (the shortest path that keeps quality)

1. **Capture assets** (for the capture method see stage 4 of ../references/pipeline.md; the template route
   only borrows the capture method and does not run the free-creation stages 0-3):
   Copy `../assets/scripts/capture-template.mjs` into the target product project, change BASE_URL
   and the selectors, and produce the three deliverables: full-page 2x screenshots, transparent-background element slices, and layout.json.
   Name assets to match this template (projects-full/detail-full/…) so they can overwrite public/ directly.
2. **Swap the layout coordinates**: replace `src/aifl/live-layout.json` with the new layout.json.
   All fly-in targets, mask positions and floating element positions in the scene code are read from it, so when the coordinates change the animation follows.
3. **Adapt shot by shot** (in the order of the table in section 1):
   - For each shot, **first read the full matching shot card and the scene source**, and understand what the parameters mean before changing them;
   - Must change: PageCam keys (re-set cx/cy/zoom for the composition of the new page),
     element slice file names, card count / slot loops, copy;
   - Do not touch: easing curves, duration ratios, the hold frame budget, the SFX pin structure.
     These are where the quality lives, and changing them means redoing the tuning.
4. **Copy**: the `TITLE_CARDS` table (title cards, `*word*` marks emphasis), the CAPTIONS table, the outro brand name / tagline.
   If the shot structure changes, update `src/workbench.ts` too (add a `scene(...)` line for a new shot; follow `title(...)` for title cards),
   then run `cd ../workbench && npm run parity` to confirm the split is lossless.
5. **Swap the sound source**: for a new product, pick material from Freesound following `../references/sfx-sourcing.md`, download it to
   this project's `public/audio/sfx/`, and keep the source / attribution list. Keep the SFX action semantics and pin structure,
   update `src`, durations and gain, and realign to the peaks of the new files. Keep the legacy audio for as-is template previews / regression;
   if a user asks to reproduce the original sounds, follow their request and verify the original license.
6. **Acceptance**: after finishing each shot, run `npx remotion still` for a self-check still (at least three frames per shot:
   mid entrance / action peak / after settling); after everything is done, render the full film and pull frames with ffmpeg to review;
   finally go through the checklist in ../references/aesthetic-rules.md.
7. **Stretching or shrinking the length**: when adding or removing shots, shift the `from` values of AIFL_SHOTS as a whole (it is the single source of truth),
   and the absolute frame tables of CAPTIONS/SFX/FlashCut shift with it. Finalize the new timeline first, then touch the
   SFX table (every time the picture moves, the whole pin table is rearranged).

## 5. Quality checklist (hard targets when reproducing)

- Text must stay sharp under 3D and magnification: a 2x full-page texture + PageCam layout-level zoom +
  a separate 4x capture of the featured element. All three are required
- Always breathe after settling: wordmark hold ≥30f, at least 15f of stillness after a batch of motion ends
- One animation technique is the lead only once in the whole film
- Flying-in elements must land in the real page slots (layout.json coordinates), never hang in the air
- Use cinematic vocabulary for SFX (whoosh/impact/riser/sparkle/transition),
  no game UI timbres; the ending uses the fixed pattern riser→impact→sparkle
- If a reproduction adds BGM, the final render always delivers two versions: one with BGM + one without BGM (SFX kept).
  Wrap the BGM `<Audio>` in a `bgm` inputProp and render the no-BGM version from the same timeline with
  `--props=props-nobgm.json` (contents `{"bgm":false}`; on Windows, inline JSON
  gets its quotes stripped by the shell, so use a file)
- Deterministic rendering: no Math.random/Date.now, and all pseudo-randomness uses a fixed seed
