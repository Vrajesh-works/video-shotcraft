# guided-free-creation: the co-creation guided flow

Co-creation mode is for when the user wants to take part in the key business and creative decisions of a product short film. It hands the product brief,
requirement decisions, visual direction, shot mapping and final storyboard to the user for confirmation, and leaves the video engineering details to the
Agent. Autonomous free creation does not read this file and does not use the stage-by-stage confirmation points here.

## Contents

- Product brief and safe asset pre-check
- Requirements-to-execution decision table
- Visual direction and styleframe
- Feature-to-shot mapping
- Shot card name resolution
- Storyboard confirmation and production release

## 1. Product brief

First inspect the project read-only: do not write video code, do not modify the business project, and do not capture or export sensitive content. Check the tech stack,
entry points, launch commands, page routes, main components, interaction states, APIs, page copy, CSS visual tokens,
external dependencies and data risks, and judge which features can be expressed clearly through real page states.

Output a product brief table filled in by the Agent first. Every row must give a judgment or recommendation first,
then state the evidence; do not throw all the fields at the user to fill in as they are.

```text
Current stage: product understanding

| Item | Agent's judgment or recommendation | Evidence |
|---|---|---|
| Project positioning |  |  |
| Target users |  |  |
| Video purpose |  |  |
| Core selling points |  |  |
| Must-show features |  |  |
| Available pages / states |  |  |
| Above-the-fold claim |  |  |
| Desired duration / aspect ratio / language |  |  |
| Music / voiceover |  |  |
| Data compliance policy |  |  |
| Visual cues |  |  |

Needs confirmation:
1. List only items that cannot be determined from the project or the user's existing description.
2. For items that can be recommended but still need the user's decision, write "recommended plan + evidence" first, then ask here.
```

Filling rules:

- What can be determined from the README, source code, routes, page states, copy or computed styles is filled in directly
  as a judgment with evidence, and is not asked again;
- What cannot be fully determined but can be reasonably recommended from the project gets a dynamic recommendation, the basis for it and the options
  the user must decide;
- What cannot be judged at all is marked clearly "cannot be judged from current material" and put only in the questions below;
- Ask only 1-3 questions per round, the ones that most affect the video result; do not show a "confidence" field;
- Recommendations must come from the currently uploaded project or page, and fixed answers must not be used.

After the user confirms the brief, first do one **temporary safe asset pre-check** per the data policy: capture only the few page screenshots or tokens
needed to make the styleframe, with no full slicing, full export or final asset ingestion.
Public demo data may be kept only after the brief explicitly confirms it; customer, personal, internal, secret, live or other
sensitive data must first be replaced, redacted or frozen. Do not ask again for information already explicitly provided.

## 2. Requirements-to-execution decision table

Write the confirmed user requirements, project evidence and the Agent's execution choices into one traceable table. It is not
a fixed "audience to style" rule table: every row must state the basis brought by the current project and user material,
and the Agent may propose recommendations different from the usual routine.

```text
Current stage: from requirements to production decisions

| Confirmed requirement | Project / user evidence | Affected execution scope | Agent recommendation | Items to confirm |
|---|---|---|---|---|
| Video purpose |  | Narrative structure, information volume, CTA |  |  |
| Target audience and their situation |  | Scenes, language, rhythm, feature priority |  |  |
| Core selling points and must-show features |  | Page states, shots, copy |  |  |
| Duration / aspect ratio / language |  | Shot count, caption density, composition |  |  |
| Music / voiceover |  | Rhythm, pauses, SFX headroom |  |  |
| Data compliance policy |  | Capture, mock, masking, final review |  |  |
| Visual direction |  | Tokens, materials, transition tone |  |  |
```

The table records only items that will actually affect the current video. Items that cannot be determined stay in "Items to confirm",
and at most 1-3 are asked per round in total; items already confirmed must not be asked again. The later visual direction, shot mapping,
storyboard, asset capture, sound design and final review must all trace back to this table, and it is saved in the design spec.

## 3. Visual direction

Extract typography, palette, corner radii, information density, lighting and motion
personality from the pages, source code or computed styles. The visual direction is confirmed in two rounds:

1. First give up to 3 text directions generated from the current project. Each direction states: a name, a one-sentence
   visual claim, 3-5 keywords, typography / color / material, camera movement personality, why it fits and the trade-offs.
   List Ink Press as a candidate only when the product really suits a paper, editorial or narrative texture; it must not
   be added as a fixed choice just because it is in the repository.
2. The user picks 1-2 finalist directions, or explicitly authorizes the Agent to choose. For the finalists, make an actual pure
   HTML/CSS styleframe comparison page: each direction shows 2-3 static 1920x1080 key frames
   (for example brand opening, core feature, brand ending), using the current product's real
   page assets or already-extracted visual tokens, without writing Remotion code or rendering a full video.
3. Use Playwright/Puppeteer to capture the styleframe comparison image, showing the side-by-side typography, palette,
   materials, composition, lighting and information density of the directions. Only after the user confirms the final direction may you move on to feature-to-shot mapping.

A styleframe confirms the static visual language and cannot by itself prove easing, camera speed or rhythm; those still need to be judged from
motion tokens and the shot cards' demos. If motion differences cannot be judged from text and demos, make a
short motion test. When the user has provided strict brand guidelines or a clear reference film, directly chose Ink Press, or
explicitly authorized the Agent to choose and skip visual confirmation, the styleframe comparison may be skipped with the reason recorded.

## 4. Feature-to-shot mapping

First list the product features, then scan the purpose, energy, suggested duration and limits in the frontmatter of each card in `references/shots/`.
Recommend a first and a backup shot for each must-show feature:

| Feature | First-choice shot | Backup shot | What the picture should express | Required page state |
|---|---|---|---|---|

The user may accept, replace, delete, or authorize the Agent to choose. Once the mapping is settled, the chosen cards must be read in full,
and the exact demo source located through their "Reference implementation"; when no suitable shot exists a new one may be written, but the scope of the new work
and the verification risk must be explained. Styles marked "reference only, needs custom implementation" are not recommended by default; only after the user explicitly
names one may it be implemented as a custom one, with the risk written into the design spec.

This mapping table is not a full storyboard, and production must not start directly after the user confirms the mapping. It only decides "which
product feature uses which shot grammar", and afterward it must still go through section 6 to expand shot order, duration,
page state, concrete action, assets, captions, transitions and sound.

## 5. Shot card name resolution

The shot definitions and implementation source are all in this repository, under `references/shots/<category>/<card-name>.md`.
The user does not need to describe an animation and only needs to give the shot name.

After receiving a shot name, handle it in this order:

1. Find the matching `references/shots/*/<card-name>.md` file and read it in full; do not substitute fuzzy guessing for an exact lookup;
2. Following the card's "Reference implementation" with its explicit path, resolve the specific variant to the exact demo TSX; if the document only gives a
   demo directory, read the files in the directory and determine the matching file by export names, comments and variant semantics;
3. Record in the design spec: card name, variant, card document, exact demo TSX;
4. If the card needs shared components, read and copy the corresponding files from `assets/lib/`;
5. Keep the easing, duration ratios, mask timing and "known pitfalls / crux" parameters already tuned in the demo;
6. Replace only the target product's screenshots, layout coordinates, copy, brand tokens and necessary composition parameters.

A shot name may be given in two forms:

```text
spotlight-hero-card
shot-transitions · whip-pan
```

- Card name only: use the card's default variant; if the card's several variants differ clearly in expression, the Agent first recommends a specific variant from the
  neighboring shots and the product's temperament, explains why, and has the user confirm if necessary.
- `card-name · variant-name`: prefer the specific variant the user named, read the corresponding implementation, and do not swap variants on your own.
- The name does not exist: report that it cannot be matched and give the closest real card name in the repository; do not invent from a name.
- A style marked "reference only, needs custom implementation": do not recommend it proactively; after the user names it explicitly, state clearly
  that the style has no complete reusable implementation, make it from the recipe parameters, and write the implementation risk into the design spec.

It is strictly forbidden to write a new approximate animation just from the meaning of a card name. The card file provides the semantics, and the demo source is the source of truth
for parameters. After the user picks several shots, map them to product features and then continue to generate the full storyboard.

## 6. Storyboard confirmation

Combine the confirmed features and shots into a storyboard containing at least:

```text
| # | Time / frame | Feature information | Shot card | Main action | Asset source | Caption / SFX |
```

Check that each shot tells only one main motion, the brand wordmark holds for at least 1 second, batch motion ends with at least 0.5 seconds of
stillness, and there are no repeated taglines or one technique serving as protagonist again and again. After the user confirms the storyboard and the final design spec,
the two together form the **production release**: do not reopen business or creative questions already confirmed, and only fill in open items needed
for implementation. At this point do the final full asset capture (full-page 2x screenshots, element slices, layout.json),
turn the approved storyboard into a frame-level timeline, and then enter `pipeline.md` stage 4 final asset capture, stage 5
shot-by-shot implementation, stage 6 sound design and stage 7 final review.

Save the user-confirmed product brief, requirements-to-execution decision table, visual direction / tokens, the styleframe or the reason it was skipped,
the feature-to-shot mapping, the shot card names and specific variants, the final storyboard and the data compliance policy as a stable design spec
(or provide it in full at the final-review handoff), as the review baseline for `final-review.md`. Do not make the independent
review Agent guess from scattered chat history what the user confirmed.

## Defaults and skip rules

When the user authorizes the Agent to decide everything, you must still derive dynamically from the product content: generate directions from visual tokens,
choose shots from the core features and page states, recommend duration / aspect ratio /
language from the release channel, feature count and reading density, and recommend music from the brand's energy and rhythm. Only when neither the project nor the user's description has any relevant clue
use 30-38 seconds and 1920x1080 as the fallback. The data policy is decided by project risk: public demo data may be kept,
and customer, personal or internal data is replaced with fictional / redacted content. Before the first whole-film render you must still submit the storyboard for the record, unless
the user explicitly asks not to see intermediate artifacts.

## Reply format for each round

```text
Current stage:
Confirmed:
To confirm this round:
Delivered after confirmation:
```
