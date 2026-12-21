# Aesthetic rules (precedent-based)

Source: precedents distilled from rework on many promo films (the finished-film template is in `template/`).

**How to use**:
- Each rule = the rule (one actionable sentence) + the precedent (the user's own words / how the rework went) + a self-check question. All three parts are required.
- At the pipeline.md stage 7 acceptance, **go through them one by one** and output a self-check report in the format `ID ✓` or `ID ✗(location)` (location = shot name / frame number).
- A rule may be broken deliberately (when the style needs it), but every violation must be written into that project's notes (which rule was broken and why).
- Numbering: R (rhythm) / Q (texture, camera, composition) / S (sound) / C (copy) / P (process). IDs are never renumbered once published, and new entries are only appended.

## Contents

- Rhythm (R)
- Texture, camera and composition (Q)
- Sound (S)
- Copy (C)
- Process (P)

---

## Rhythm (R)

### R1. Let key information breathe once it settles, and hold the brand wordmark a full second
Rule: after an information-carrying element (title card / number / full view of a grid) settles, hold still for at least 1s before cutting; give the breathing pause first to brand memory points (the moment the wordmark settles), not to ordinary content cards.
Precedent: the user said, "After the first title is typed out, stay on it for a second", and "It's not the first title card, I mean the AI field lab animation at the beginning and the end, hold it one second after it appears". The pause was first given to the wrong object and reverted before being redone; the final decision was to hold the wordmark a full second at both the opening and the ending.
Self-check: does every "frame you want the viewer to remember" have a complete still moment? Was the pause given to the brand / key information, or casually to an ordinary element?

### R2. Speed comes from acceleration, not constant fast speed; give group motion a physical metaphor and end with a 0.5s pause
Rule: fly-ins and scrolls always use nonlinear easing + uneven staggering, because constant-speed motion reads as a cheap slide deck. For a batch of same-kind elements entering, use a hard-accelerating "faster and faster" beat, ideally tied to a physical metaphor (such as dealing from a deck), and after the board is full hold still for 0.5s before the next beat.
Precedent: the user said, "When the cards keep stacking downward, they should get faster and faster, and the scroll speed should get faster and faster, and pause 0.5 seconds at the end", and "The speed at the end is still not fast enough... the cards should fly to their positions automatically in order, landing faster and faster". It was first made as an accelerating scroll + 0.5s pause, then changed to a deal-style hard acceleration: an abstract flood did not converge in five rounds, and switching to the dealing metaphor passed in one.
Self-check: is any element moving in constant-speed straight-line motion? Does a batch entrance get faster and faster, and does it end with a still breath?

### R3. Slow rather than fast: slow the first draft down a notch, main action arcs at least 3s, interaction demos at real human speed
Rule: the opening's main action (focus, hover, settle as one complete arc) takes at least 3 seconds; simulated real interaction (typing, filtering, clicking) runs at the speed a person really operates, so the viewer can follow along; when laying out the timeline, reserve a hold/rest frame budget, because the first version is almost always too fast.
Precedent: all six independent pieces of feedback on the whole film pointed to "slow down / linger", and there was never once a reverse "too slow". The user said, "The first shot is still too fast, slow it to 3 seconds", and "The part where you type in the search box and then filter out the cards is too fast, slow it down a bit". The opening was slowed several times into a 3s macro opening, and the interaction segment was changed to an unhurried type-and-filter.
Self-check: watch each shot as if for the first time: what could you not see clearly? Could you follow the interaction segment yourself and do it along?

### R4. Beat sync constrains timing, not amplitude: at most 3 full-frame beat impacts in the film, and by default only move the element layer
Rule: for a strong-rhythm BGM film, "cuts land on the beat" does not mean "hit the picture on every beat". Impacts that act on the whole picture / camera layer (a whole-frame scale pump / screen shake / flash frame / negative frame) are managed like big slams: at most 3 in the whole film, pinned to the strongest-hit list in music-beat-sync section 2b, with at least 16 beats between neighbors. On other beats, motion acts only on the protagonist element layer; a beat-pump pattern in a run is at most 4 beats at a time and at most once in the whole film. The kick hit table is a candidate pool, not a trigger. **The counting unit is one use of a technique / set-piece, not the number of internal sub-events**: one application of a card (paparazzi triple flash, trailer-bumper triple cut) takes one slot, and a card's own burst structure and its whole-film count cap still apply, so they are not counted frame by frame again under this rule.
Precedent: user feedback (2026-08-22): "If I add music, the shots shake with the rhythm, which hurts the viewing experience". The root cause was executing music-beat-sync's kick-to-impact mapping as a whole-frame pump on every beat: a strong-kick track has a kick on almost every beat, and being "slammed" on every beat plus the camera layer is picture shake at beat frequency. It is in the same family as Q3: Q3 bans noise-like shake (handheld), and this rule bans beat-like shake.
Self-check: take any 8 consecutive beats in a high-energy section and play them back frame by frame: is the whole-frame scale / offset pulsing on each beat? Count the impacts in the whole film that act on the whole picture / camera layer: more than 3? Does each match the strongest-hit list?

---

## Texture, camera and composition (Q)

### Q1. Recreating an existing page must use a real screenshot; hand-built UI only for non-recreation scenes where quality / clarity meet the bar; handle data by risk level
Rule: for any shot showing an existing page of the product, the first step is to take a real screenshot of the page with a headless browser (full-page texture + element-level cutouts + a coordinate json), and not to hand-build a simulated texture to recreate it. Non-recreation scenes (abstract openings / brand segments / standalone display components that do not exist on the page) may use hand-built UI, but quality (publication-grade texture, judged against the Q10 standard) and clarity of expression (the viewer sees at a glance what it is) are hard gates, and if they are not met go back to the screenshot route. Public demo data may be kept only after the product brief explicitly confirms it; customer, personal, internal, secret, live or other sensitive content must first be fictionalized, redacted or frozen. This same standard applies to hand-built material.
Precedent: the user said, "What I want is a real page, then add animation", and "Don't use real data, make a fake one, and don't mention customer names". The work was rebuilt with the real dashboard page, and the previous afternoon's hand-built texture recreation was entirely scrapped. Revised (2026-07-13 user ruling): "It doesn't have to come from real page screenshots, you can hand-build UI components, as long as the quality and clarity of expression are guaranteed", narrowing the precedent to "do not hand-build a recreation of an existing page".
Self-check: for each piece of UI material, is it recreating an existing page? If so it must come from a screenshot; do the texture and expression of hand-built pieces pass Q10-level scrutiny? Does the source data match the confirmed data policy and contain no unauthorized customer, personal, internal or secret information?

### Q2. In 3D perspective, rasterize UI textures at native size and use them scaled down; when text is blurry, check the texture resolution chain first
Rule: UI textures in a 3D scene are rasterized at 2-4x the display size natively and downsampled in 3D (enlargement goes through layout-level CSS zoom, not transform scale); when text is blurry, check the rasterization path first, and do not touch the camera / DoF first.
Precedent: the user hit it three rounds in a row: "The cards have clearly become blurry", "Still not sharp enough... there are pixelated blocks", and "The text clarity of the first shot is still not solved". Tuning DoF first only treated the symptom and did nothing; switching to rasterizing at native size gave a true 4x sharpness, and finally extending CSS zoom to all 3D page layers fixed it at the root.
Self-check: take frame-by-frame screenshots of zoom / perspective shots and look at the text edges: any pixel blocks? Is the texture source resolution at least 2x the display size?

Technique details (the former hires-rasterize-3d-text technique card is distilled here, reference implementation template/src/aifl/live/PageCam.tsx):
- **Root cause**: Chromium rasterizes 3D compositing layers at the 1920 layout width and then enlarges them on the GPU, so content that is downsampled first and enlarged after is bound to blur, regardless of camera / depth-of-field parameters.
- **Solution**: do the enlargement not via `transform: scale(zoom)` but via the CSS `zoom` property (layout-level scaling), so Chromium rasterizes at the enlarged device size and downsamples from a high-definition source. Coordinates must be converted as `Tx = 960/zoom - cx` to keep the framing consistent with flat mode (PageCam.tsx:100-114 has the full derivation); skipping the conversion loses the focal point.
- **Companions**: full-page 2x (deviceScaleFactor: 2), the hero element gets its own 4x element-level screenshot, and a 6f cross-fade during the push-in covers the low-resolution page texture (a fade that is too long shows the two layers misaligned).
- **Troubleshooting order**: blurry text means check the texture source resolution chain first (screenshot scale, then rasterization path, then scaling method), and only last consider the camera. DoF is only for atmosphere and is never the solution to sharpness (proven ineffective). Verify with frame-by-frame screenshots cropped and enlarged to look at the text edges; looking at thumbnails by eye will not find it.

### Q3. Keep the camera steady: product promo films default to no handheld shake
Rule: handheld shake is banned in light-field UI promo films; camera noise is used only at a tiny value in dark-field atmosphere films that explicitly pursue a documentary feel, and you must check the rendered frames yourself to confirm there is no unintended shake.
Precedent: the user said, "The shot's viewing angle is bad, and there is a small shake, I don't know why". After removing the handheld shake and recomposing there were zero complaints about shake; another dark-field atmosphere film kept shake=0.02 without complaint, which draws the applicable boundary (inferred boundary).
Self-check: look at the rendered frames shot by shot: is there any camera shake that is not narratively intended?

### Q4. Highlight / sweep effects: better none than many. No broadcast; at most once per shot, for the protagonist, and clipped inside the rounded-corner boundary
Rule: do not broadcast glint / bloom-sweep effects, since batch element entrances rely on the motion itself and not on each one glowing. Any light effect that is kept must be clipped by the host element's border-radius/overflow, because light spilling past rounded corners is a typical source of cheapness. The light-effect technique path itself is not banned: a single-point sheen / bloom for the protagonist with solid implementation quality is fine, and after making it look at the rendered frames and ask yourself "does it look good" before handing it in.
Precedent: the user rejected it twice: "There's no need for every card to flash once", and "Cancel the bloom sweep effect when the cards appear, it doesn't look good". Accordingly the per-card glint was removed, the bloom sweep withdrawn, and the chip highlight sweep clipped inside the rounded-corner boundary. Clarification (2026-07-13 user): the rejection was of "the implemented version does not look good", and "does not mean this technique path / effect type is not viable". The broadcast ban and rounded-corner clipping are unchanged, but bloom / sweep techniques may be retried to a higher implementation standard.
Self-check: count the glint / sweep appearances in the whole film: more than "once per protagonist element"? Is every light effect clipped by the rounded corners? For each effect kept, have you watched it at normal speed and found it good-looking?

### Q5. Give the opening only one protagonist: a single subject with a complete action arc beats a group dance
Rule: keep the opening information small and focused: one protagonist element, one complete arc (spotlight, push in, hover, outline glow, settle). A dance of many elements cannot support a first impression.
Precedent: the user said, "For the first shot, only focus on one card, and give it more texture". The opening was torn down six times in one night, and after the single-card structure was set the structure was not touched again until the finished film.
Self-check: how many things in the opening shot are "meant for the viewer to look at"? Is the protagonist's action arc complete (start, development, landing)?

### Q6. Camera position serves readability: head-on for information-dense shots, side-on level for text close-ups, and verify stylized tilts shot by shot
Rule: decide stylized camera positions shot by shot: narrative / emotional shots may tilt, while information-dense shots such as lists and stacks stay head-on; close-ups of cards with text use a side-on level camera, avoiding steep low or high angles that break text readability; applying one camera style across the whole film in one sweep is forbidden.
Precedent: a film-wide uniform tilt was rejected by the user: "It doesn't work well... the change to the content list page (the paper list in the template film) is not good either, roll it back", and the list page was immediately reverted to head-on on its own. The user also said, "Focus on one card... shot from the left side and not from below", which became a left-side hero camera.
Self-check: for each tilted-camera shot, what is the reason for the slant? Is the text in the frame still readable at this angle?

### Q7. The four ingredients of an object close-up: side tilt angle + perceivable height + orbit + a contrasting dark material background
Rule: give object / asset close-ups a full environment: a side-tilted camera, a stack with perceivable volume and height, a camera orbiting the subject, a dark material background (such as brushed metal) that contrasts with the main scene, and then a pull-back transition back into the main scene.
Precedent: the user said, "The camera should shoot from the side at a tilt, the stacked items should have some height, and then the camera should rotate around the stack. The whole scene should be a dark metallic-texture background. Then as the camera pulls back, the dashboard background appears at the same time". The pile close-up orbit went from the first version to the final: a dark brushed metal background + a taller stack + an orbiting camera move.
Self-check: does the subject of the close-up have a sense of volume and contrast with its environment? Is the camera a dead static position, or does it orbit / pull back?

### Q8. Make the ending a "launch-event group photo": elements from the whole film fly in from all sides around the wordmark, pushing energy to the film's peak
Rule: close a multi-feature product with a "family portrait" structure: take one representative element from each feature already shown and fly them in from many directions to freeze in place; the spec matches the film's energy peak (crane camera move + stage light + particles), and since the first draft of an ending is almost always too conservative, add a notch by default.
Precedent: the user said, "The core elements of each page fly in from different directions... forming a picture like a group photo", and "Add more effects, animation and camera moves... like a product launch". It went from a group-photo style assembly to launch-event level: crane camera move, stage light, gold dust.
Self-check: is the ending the highest energy point of the film? Does every feature shown have a representative element in the group photo?

### Q9. The destination of a fly-in animation must be a real slot in the page layout; elements do not hover above the page
Rule: after flying in, an element must "embed" into the page (settle into a real cell, extend the scroll flow); hovering above it without landing looks fake.
Precedent: the user said, "The research question list should fly in from the air and embed into the dashboard", and "Don't let the 10 project cards hover above, keep scrolling down and line up below, don't overlap". Accordingly the row elements fly in and embed into the layout, and the grid was changed to extend with the scroll (a near whole-file rewrite).
Self-check: after each flown-in element settles, does it have real coordinates in the page layout? Is any element permanently floating above the page?

### Q10. Mock content for document shots must be publication grade: native typography, text filling the page, full layout in frame
Rule: the viewer will read every word on screen. A mock for a document / report shot must fill the product's native typography with fake content at real density, with layout elements such as the sidebar / comment column fully in frame; a fake document at "texture + slogan" level means the whole shot is reworked.
Precedent: the user said, "The weekly report content text should match the current typography and style, only the content is mock, the text should fill the page, and the left sidebar and right comment column should be fully shown" (in the template film this shot is the weekly report page). The first version, a fake document at "texture + slogan" level, was redone for the whole shot, and the final version was a full mock in native typography with both columns fully in frame.
Self-check: pause on any frame of a document shot: does the content read as real? Is the layout (sidebar / comments / header) complete?

### Q11. Readability on a phone: convert uniformly by the short side of the frame, and measure text and key information lines on the finished film
Rule: landscape 1920x1080 and portrait 1080x1920 share the same baseline. With a short side of 1080px, shot-narrative captions have an **effective text height of at least 56px (the 60px tier is recommended)**, and auxiliary text meant to be read is **at least 32px**, including subtitles, stats, URLs, notes, corner tags, legends and axis labels. Other resolutions convert by `min(width, height) / 1080`; perspective, parent-layer scaling and the size after the animation lands all count, and acceptance measures the actual pixels on the rendered frame, not the fontSize in the code. Text has only two states: **"texture"** (small decorative text inside a screenshot cutout, clearly blurred / dimmed so viewers do not try to read it) or **"to be read"** (compliant size + enough contrast, with a scrim / drop shadow if needed). Text that cannot be read is better re-laid, enlarged or deleted. The closing URL / call to action is the line in the film that should least be small.

**Key lines**: when structure, relationships or current state must be recognized by lines, take the finished-film pixels at a 1080px short side as the standard. Try **4px** first for card outlines / state strokes and **8-9px** first for the main lines / key connectors of diagrams, converting by the short side at other resolutions. These are starting values, not hard minimums for all lines: secondary dividers, grids and decorative textures may be thinner; if on actual playback key information is still broken, blurry or mixed into the background, raise the contrast, thicken or simplify.
Precedent: the user (2026-07-25): "In a few shots you can see the text is very small... the text in those shots is too small, I can't see it at all". Auditing an intro film: S1/S2/S4 captions at 38-40px (about 3.5% of frame height), the S6 sub-line at 30px and the closing URL at 25px were all below the line, and the S2 panel's subtitle, "re-laid for readability", got only 19px: re-laying out without meeting the bar is the intermediate-state counterexample. After all six were uniformly raised to the 60/40/34px tiers the fix passed.
Self-check: for each shot containing key information, sample the frame where the information lands; for pull-backs or tilts, also take the frame where the information still needs to be read but is smallest. First measure the actual text height and effective line width at the output resolution, then scale each landscape and portrait frame proportionally to 480px wide (without enlarging a smaller source) to simulate a small phone window: can captions, corner tags and legends be read at a glance? Are card boundaries and main connector paths still continuous and distinguishable?

---

## Sound (S)

### S1. Choose music and sound effects by "film genre", not by "event": a strong-kick electronic base + a cinematic SFX vocabulary, no game sound pack timbres (the ban is on timbre, not on the action)
Rule: the product promo SFX vocabulary = whoosh (camera move) / impact (landing) / riser (build-up) / sparkle (light effect) / transition, and game sound pack timbres are banned; choose BGM with strong kicks and a strong rhythm on an electronic base (tech-house type), and candidate tracks must be auditioned laid under the finished film, since listening to a track alone cannot tell you its character.
Precedent: the user said, "This music and these sound effects are too much like a game. Find me ones with strong kicks and a strong sense of rhythm, and the sound effects should be the typical kind for product promo videos". Mixkit tech-house + whoosh/impact/riser/sparkle replaced the whole batch of Kenney CC0 game sounds introduced earlier; the BGM went through three drafts in 34 minutes and the final pick was kept.

**The ban is on timbre, not on the action** (easy to misread, keep it clear): this rule rejects the **texture** of game sound packs, such as "synth pluck / bloop, cartoon bounce, game-over scales", and it is not "do not give clicks a sound". If there really is a click / switch / shatter on screen, it should get its foley, and that is the S4 requirement. The test question: does this sound like **the sound that object makes in the real world** (shutter, mechanical switch, glass, paper), or like **a feedback chime from a game engine**? Use the former and discard the latter.
- The template film itself uses `click-camera.mp3` and gives it the highest SFX loudness in the film, 0.6: a real shutter sound, not a UI chime.
- Freesound UI search results must also be checked one by one: real switch foley and synthetic confirmation / tone / bleep / notification sounds are often mixed together; the latter are used only when the film deliberately shows a system notification, see sound-design section 3.3.
- Real glass, paper and other material sounds count as foley, chosen by what the picture needs.

Self-check: listen to the audio track alone with eyes closed: does it sound like a product launch trailer or a mobile game? Was the BGM chosen after auditioning inside the finished film? For each UI-type sound effect, is it real object texture or a game feedback chime?

### S2. Manage SFX pinned frame by frame; for repeated hits use two alternating samples + stepped-down volume + accelerating spacing, never the same loudness repeated
Rule: manage SFX in one declarative table of "frame number + source + volume", with each entry commented with the on-screen action it matches, to stop SFX being laid by feel. To avoid machine-gun feel when same-kind elements fire in succession, use three tricks: alternate two samples, step the volume down along the sequence (such as six levels from 0.40 to 0.25), and make the spacing follow the animation curve's acceleration; when it gets so dense it blurs into one mass, fade the sound out into a swoosh (this repo's evidence is that there is no playbackRate pitch shift, and anti-machine-gun does not rely on pitch shifting).
Precedent: the user said, "When each week appears in the weekly report's left sidebar, you could change the sound effect, one that fits each week's appearance" (in the template film this is the weekly report page). First the structure of an SFX frame table pinned beat by beat was set up (kept through the finished film), then pluck two-sample alternation with spacing accelerating 8 to 3f, and finally the volume of the per-week pop six-hit run was made a stepped decline of 0.40 to 0.25.
Self-check: is every SFX pinned to a specific frame number and commented with its action? Does a run of hits sound like "a countable rhythm" or a mechanical repeat?

### S3. Do sound after the picture is locked; once the timeline moves, re-pin the whole SFX table
Rule: arrange BGM / SFX after the picture structure is basically locked; any edit that changes shot duration / order always includes "re-align the whole SFX table's frame numbers" as a closing action: audio-picture misalignment is a must-check before delivery.
Precedent: the user said, "After you finish these changes, readjust the sound effect positions to match the new timeline". Accordingly the whole SFX table was re-pinned against the new timeline (1085f total); the chain of lessons: 11 hours after the first SFX pass a big picture change forced a whole-table re-pin, and two of the three re-pins were purely the side cost of picture rework.
Self-check: did any shot duration / order change in this round? If so, was the SFX table re-aligned entry by entry?

### S4. Foley before decorative sounds: give an on-screen action its real sound, and cut the audio to exactly the length of the action
Rule: whatever action happens on screen gets its matching sound (keyboard sounds for typing, a pop for each item dropping in), and a generic swoosh cannot cover a recognizable on-screen action; cut long samples to the picture segment (Sequence truncation), with the duration exactly equal to the action.
Precedent: the user said, "When the weekly report page content appears, you can add typing sound effects" (in the template film this is the weekly report page). Accordingly the document page reveal got a typewriter sound, and keyboard.mp3 was cut by context into two uses of 24f/44f.

Operating notes (sound-design section 4.1): determine the playback window and gain from measurements of the newly downloaded file.
**For action samples longer than 5s give an explicit `durationInFrames`**, lay ambience to the shot length, and keep the natural tail of impact reverb.
**For quiet material with peak below -12dB**: `volume` is a multiplier, and even at 1.0 it can still be covered by the BGM; first choice is to switch material or preprocess it, and if necessary apply gain above 1 and verify the peak on the render output, remeasure after processing and update the source record.

Self-check: does every recognizable on-screen action (typing / clicking / landing) have its own foley? Does any sound drag on past the end of its action? Can each sound effect really be heard in the finished film (is the volume enough for quiet material)?

### S5. Audio-picture alignment needs two more offsets: deduct the output track offset uniformly as measured per render pipeline, and measure each source file's peak lag individually
Rule: the whole audio track of a rendered film lags the video by a fixed amount, with the root cause in the output encoding / muxing chain (AAC encoder priming, typically 2048 samples at 48kHz, about 1.28f@30fps; Remotion tracks this at remotion-dev/remotion#7099) and not in the behavior of `<Audio>` / `Sequence.from`. Measure and record it per render pipeline (Remotion version + codec + sample rate + container): extract the audio track from a rendered film, take 2-3 sharp SFX original files and run a normalized cross-correlation, and the measurement counts as accurate only when the residuals agree; compensate by deducting it uniformly in the render layer's `from` formula, not by editing frame numbers entry by entry. A source's own peak lag (where the peak is not at the file head) is measured per file. The unified formula is `from = target peak frame - peak lag - output offset`; for the method and boundaries (truncated sound effect windows are not lengthened, and it cannot be fully compensated within the first 2f of a film) see sound-design section 4.6.
Precedent: AiflPromo measured click lag of 2032 samples and impact 2066 samples (about 1.27-1.29f), matching the AAC priming fingerprint, and the rendered file's elst declares no trimmed head padding; in the promo-ink era 4f was measured (about 133ms, far above priming scale, root cause not verified): the constant must not be carried across pipelines. Without compensation the two terms add up to the heaviest hit landing 0.27s late, clearly read as audio out of sync with picture; in a beat-sync film a 2-3 frame error is enough for reasonable beat-synced motion to read as groundless shake (one of the causes of the 2026-08-22 user feedback).
Self-check: has this pipeline's output track offset been measured (where are the Remotion version / codec / sample rate / container recorded alongside the value)? Is compensation deducted uniformly in the `from` formula, or scattered across individual frame numbers? For sources with a clear attack peak, was the peak lag measured?

---

## Copy (C)

### C1. Rewrite the copy against the final shots once the picture is locked, and give pure animation segments narration too
Rule: the first-draft copy is only a placeholder: after the picture is final, rewrite it shot by shot against the finished film; give pure animation shots a short narration caption and leave no "mute segments" (except the brand closing shot, kept clean).
Precedent: the user said, "Based on my current complete video content, rewrite the copy; I feel the current copy doesn't match the video picture well, and could you also add some narration in the animation parts?". Accordingly the title copy was rewritten and captions were added to the live-action shots.
Self-check: compare sentence by sentence: does each line of copy match the picture it sits on? Is there any animation segment longer than 3 seconds without narration?

### C2. Write the tagline as "team + product feature name + concrete benefit", and make abstract metaphor words concrete
Rule: taglines must be concrete and carry the product feature name (Paper Radar / weekly report), avoiding abstract metaphor words (generic slogans of the board / place kind); add a lead-in title card before an important feature appears.
Precedent: the user edited word by word: "Change 'All your research, one board' to 'All team's research, one place to go'... change the 'The morning reading' line to 'Paper Radar, tailored for your morning reading'", and "Before the final document page is shown, a text screen should be added" (in the template film this is the weekly report page). Accordingly the three lines were replaced word by word, and a document page lead-in title card was added.
Self-check: does every tagline contain a concrete feature name / benefit word? Is any sentence propped up only by a metaphor?

### C3. Annotation text in a 3D shot lives in the same 3D space: page-space, the same perspective, shot at an angle, with big type + marker highlight
Rule: when giving the subject of a 3D scene an in-picture annotation, the text must enter the same 3D space (page coordinate system, the same camera perspective, translateZ hover + cast shadow), since flat overlaid text disconnects from the scene; the style is large serif type with a marker highlight on key words.
Precedent: the user said, "Put the text on the left, make it bigger and more eye-catching, with a highlight, and the text's viewpoint should also be 3D hovering and shot at an angle" (the first version, a flat text card, was rejected and redone). The hero-hover annotation was changed to live in 3D: page coordinate system seen at an angle, marker highlight.
Self-check: for every piece of text in a 3D shot, does it move with the scene camera, or is it stuck on the screen glass?

---

## Process (P)

### P1. Render and check frame screenshots one by one yourself before delivery; do not hand the first inspection to the user
Rule: after every revision, first render keyframe screenshots yourself and check them one by one (composition / shake / text sharpness / glitches), proving with pixel-level tools (crop-and-enlarge / two-frame diff) when needed, before giving it to the user.
Precedent: the user questioned it the first time they watched the film: "Did you check the quality with screenshots yourself? The shot's viewing angle is bad, and there is a small shake, I don't know why". After that, crop / diff / measure self-check scripts and an out/qa/ per-version still-frame archive grew into the pipeline, and both sides moved to frame-based review.
Self-check: before handing this version out, which frames have I looked at myself? Is there screenshot evidence for the key shots?

### P2. Break down a reference into a list of techniques frame by frame first, then judge fit shot by shot; never apply globally
Rule: when there is a reference film, first extract frames and make a motion breakdown (a list of how every animation / transition / effect is implemented) and write it into the spec, choosing by the project's fit; an image reference describes the feel of "one kind of shot" and not a film-wide style rule: judge fit shot by shot before landing it, and self-check before handing in after the change.
Precedent: the user said, "Grab as many frames as possible from the original video... reproduce them and adapt them to our project, don't force-adapt what does not fit": after the reference film's motion breakdown was written into the spec, approvals followed in a row; the counterexample: three reference images were applied globally as a uniform tilted camera, rejected with "It doesn't work well... roll it back", and then redone shot by shot.
Self-check: does every technique of the reference have an explicit "adopt / discard" decision? Did I treat one reference image as a film-wide style rule?

### P3. Confirm the referent of vague feedback first; when a change lands wrong, revert the whole commit cleanly and do not patch on top of a wrong version
Rule: for vague feedback like "the first title", confirm what it refers to before acting; if the wrong object was changed, revert the whole commit at once and start over; keep each change as its own commit so rollback is clean.
Precedent: the user said, "It's not the first title card, I mean the AI field lab animation at the beginning and the end". It was first misunderstood and card1 was held; within 8 minutes it was cleanly reverted and then redone on the correct object and passed.
Self-check: am I sure of the referent of this feedback? If something goes wrong at the current commit granularity, can I roll back in one step?

### P4. List the features first and map each to a shot; one animation technique is the protagonist only once in the film, and repeated shots / information are all deleted
Rule: before shooting, list the product features (dashboard / detail / papers / weekly report / brand) and map each to a shot, since a core feature left unshot means rework; one technique (fly-in / stack / page turn) is the protagonist only once in the film; self-check the edit by filtering on "what new information does this shot give", and the same material / information appears only once in the film, with repeats deleted.
Precedent: the user said, "The other animations are a bit homogeneous. They don't fully show the features of the whole website", and "Pretty good, but isn't the weekly report part shown?" (in the template film this is the weekly report page): accordingly feature shots were added; "The second to last shot repeats the project card shot, it can be removed": accordingly the repeated overview shot was deleted and the closing tagline was deduplicated.
Self-check: does every item in the feature list have a corresponding shot? Are two shots using the same technique as protagonist, or telling the same thing?
