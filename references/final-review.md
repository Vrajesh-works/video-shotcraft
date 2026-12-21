# final-review: independent final review of the finished film

The independent review Agent uses this checklist to verify "whether the finished film meets the production baseline of the current creation mode", and combines it with
`aesthetic-rules.md` to check visual technical quality. The review Agent must be in a clean context and take no part in
production; do not give it reasons from the production process, excuses, edit history or expected conclusions.

## Review inputs

- The latest finished film MP4 and keyframes for each shot;
- The creation mode: direct template use, autonomous free creation or co-creation;
- The product video brief and the must-show features;
- The requirements-to-execution decision table;
- The visual direction, brand tokens, styleframe (or the reason it was skipped) and banned styles, confirmed by the user in co-creation or recorded by the Agent in autonomous free creation;
  in template mode, provide the original template structure and the actual replacement record;
- The feature-to-shot mapping;
- The shot card names and specific variants specified by the user or recorded by the Agent in the design spec;
- The exact demo TSX source located by the card documents;
- The final storyboard, captions, page states and SFX plan;
- The chosen `references/shots/*.md`;
- `aesthetic-rules.md`;
- The data compliance policy.

When an input is missing, mark it "cannot verify" and do not guess the production baseline yourself. When card documents and
demo source conflict with each other, report the source of the conflict explicitly and do not pick one as the truth yourself.

## Checklist

### P - Product goals

- P1: Are the product positioning, target users and core selling points clear;
- P2: Does the finished film put its attention on the feature priorities confirmed or recorded in the current mode;
- P3: Are there feature claims that do not exist in the project, are unconfirmed or easy to mislead.
- P4: Can the execution choices in the requirements-to-execution decision table be found landed
  in the storyboard, copy, page states, audio and assets; a fixed stereotype mapping of "audience / purpose to style" must not replace project evidence.

### F - Feature completeness

- F1: Does every "must-show feature" have at least one clearly recognizable shot;
- F2: Does each shot provide new information, and are there repeated features or repeated taglines;
- F3: Do the page states let the viewer understand the feature, and not only be decorative motion.

### V - Visual direction

- V1: Do typography, palette, material, corner radius, lighting and information density match the confirmed or recorded visual direction;
- V2: Do motion speed, overshoot, dwell and the energy curve match the confirmed or recorded motion personality;
- V3: Has it deviated from the production baseline and drifted into Ink Press, cyber neon or another unrelated style;
- V4: Were banned colors, effects or brand traits used.

### S - Shot cards and variants

- S1: Do the shot cards in the feature mapping actually appear in the corresponding shots;
- S2: When the user named `card-name · variant-name`, do the variant and the exact demo TSX point to the same variant,
  and does the finished film use that variant;
- S3: Against the exact demo TSX, does it keep the recipe card / demo's motion
  grammar, key durations, easing relationships and mask timing;
- S4: Does it violate the "known pitfalls / crux" marked on the card;
- S5: Do the adapted product screenshots, coordinates and brand tokens feel natural.
- S6: For styles marked "reference only, needs custom implementation", did the user name them explicitly, and is their
  implementation risk noted in the report.

Pixel-level identity with the card's demo is not required. What is checked is whether the motion grammar and key parameters are faithful, while
adjusting screenshots, coordinates, copy, brand visuals and necessary composition for the target product is allowed.

### B - Storyboard consistency

- B1: Do shot order, duration and feature information match the confirmed or recorded final storyboard;
- B2: Are the main action, page states, asset sources, captions, transitions and SFX consistent;
- B3: Does the brand wordmark hold for at least 1 second, and does batch motion end with at least 0.5 seconds of stillness;
- B4: After the final storyboard was released, were key shots deleted, replaced or added without basis.

### D - Data and asset safety

- D1: Is the real data, fictional data or redaction policy followed;
- D2: Are customers, individuals, secrets, internal addresses or other sensitive information exposed;
- D3: When showing real product pages, are real screenshots used and not low-quality hand-built recreations;
- D4: Are the screenshot states, fonts, images and dynamic data fully loaded.
- D5: Does public demo data have a verifiable public status; have customer, personal, internal, secret, live
  or other sensitive data been fictionalized, redacted or frozen.

### A - Audio and rhythm

- A1: Does the BGM match the confirmed or recorded audio direction, and does the volume leave room for SFX and optional voiceover;
- A2: Are SFX pinned to real action keyframes, and is there any obvious misalignment;
- A3: Is the cut-point error of strong-rhythm music no more than 3 frames;
- A4: Do the ending energy peak and the riser, impact, sparkle phrase hold up (if the storyboard uses it, with material chosen by the actual action);
- A5: Do all long samples (especially action samples over 5s) have an explicit `durationInFrames`, and does any sound drag on past the end of its action;
- A6: Can each SFX really be heard in the **rendered output** (do not go by preview, since the preview clamps volume to 1.0); material recorded quietly (peak <-12dB) can still be covered by the BGM even at 1.0, so has it been replaced / pre-normalized / given enough gain above 1, with max_volume unclipped after rendering;
- A7: Are UI-type sound effects real object textures suited to the film genre; if a synthetic tone / bleep / notification appears,
  is there a narrative reason of "system notification" (sound-design section 3.3).
- A8: For a film with BGM, were both versions delivered, with BGM / without BGM (SFX kept),
  and do both come from the same timeline (the no-BGM version's picture and SFX identical frame by frame to the with-BGM version);
- A9: For beat-synced / SFX-dense films, were the output track offset and the source peak
  lag measured on the finished film and compensated (sound-design section 4.6), is the compensation constant accompanied by a measurement record (the four render pipeline factors,
  probes, method, date), are the source analysis value and the output offset accounted for separately (SOURCE_BEAT0
  not contaminated); does the post-render backtest error table show no systematic same-direction offset (music-beat-sync section 5b).
- A10: Are newly produced / swapped SFX from Freesound (except sources specified by the user); for each file actually used,
  is there an asset page, author, exact license URL / version, a preview-or-original marker, hash and analysis record;
  for CC BY, is there attribution usable at release, and were unknown / BY-NC licenses excluded; was the record updated after processing;
  does Remotion read files saved with the project, and were no measurements or popularity passed off as audition conclusions.

### Q - Visual technical quality

Execute `aesthetic-rules.md` in full. At a minimum check text sharpness, composition, rounded-corner masks, 3D texture
clarity, element landing, camera shake, transition seams, cheap-looking light effects, readable duration and deterministic rendering.

## Report format

Each conclusion uses its ID, and issues carry a frame number or screenshot:

```text
P1 ✓ The product positioning and core selling points are clear.
F2 ✗ Frame 340: the confirmed knowledge graph feature does not appear in the finished film.
V3 ✗ Frame 420: the large amber paper texture deviates from the confirmed deep-blue tech direction.
S2 ✗ Frame 515: the user chose whip-pan, but the actual implementation is flash-cut.
Q2 ✗ Frame 615: body text is blurry after the 3D push-in, see keyframe f615.png.
```

Finally list must-fix items, suggested optimizations and unverifiable items by severity. Do not replace item-by-item checking with an evidence-free
"overall pretty good", and do not mark everything as passed just to make the report look good.
