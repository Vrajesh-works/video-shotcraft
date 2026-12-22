# Vmotion Dark Keynote: house style for every episode

Based on Dark Tech Keynote (dark-keynote) from Lemo-Opuscar.
Default size: 1920x1080, with a stacked 1080x1920 cut from the same data.

> An explainer on a near-black stage: hairline grid, soft cool light, quiet
> surfaces and exactly one lime accent per frame. The ideas themselves are on
> screen the whole time, built one step at a time with snap precision.
> References (grammar only): dark software launch films, snap-grid interface
> motion and the lone giant number. Copy no specific film, product, layout or
> typeface file.

This file is locked. Change it only on purpose, in its own pull request, and
update `studio/src/style/tokens.ts` and `assets/manim/vmotion_style.py` in the
same change. Per-episode tweaks go in `storyboard.json` (`"style": {...}`).

## 1. Essence, and what it is not

- **The idea is the picture.** Full-frame diagrams, Manim animation, numbers,
  lists and big statements carry the whole episode. A presenter is optional
  (see section 2); an episode without one is fully supported.
- **Everything sits on a 12-column grid**, and the hairline grid stays faintly
  visible.
- **One accent, one protagonist.** In any frame exactly one thing is lime: the
  number that matters, the node being discussed, the chapter marker.
- **Extreme scale contrast.** A giant number or line of text beside 22 px
  technical notes.
- **Cuts are colour-block wipes**, alternating the accent and a raised surface
  step, always covering the cut.

Not a glass product render, not a screencast, not a hologram HUD (no
scanlines), not a lyric video (words rise, they never fly or spin), not a
meme edit (no zoom punches, no emoji).

## 2. Materials and rendering

- **Stage**: 1920x1080, 12 columns, 96 px side margins, 24 px gutters, 24 px
  baseline. The base is near-black with a soft cool lift at the upper centre
  and a corner vignette, both static. The 9:16 cut scales the whole stage to
  the frame width and stacks a label band above it and a large caption below
  it, so nothing is ever cropped.
- **Surfaces**: stage, one raised surface step (cards, diagram nodes,
  presenter panel), hairline rules. Flat fills; no drop shadows on content, no
  grain.
- **Lines**: 1 px rules above captions and list rows; 3 px light lines for
  diagram edges, 5 px when the edge is the accent one; arrowheads are solid
  triangles.
- **Presenter (optional)**: an avatar on a raised panel. It needs
  `assets/avatar/avatar.glb`, or it falls back to a plain geometric stand-in.
  Episodes may skip it and use `statement` scenes instead; the avatar share
  check only runs when an episode has avatar scenes.
- **Manim clips** render on the stage colour at 1920x1080 so they sit on the
  stage with no visible seam.

## 3. Colour logic

- Stage `#07090D`, surface `#11151C`, ink `#EEF2F8`, grey `#8A93A3`, rule
  `#1C222C`, accent `#B7F34A`, text on accent `#07090D`. All neutrals are
  slightly blue, never warm.
- Ink on the stage for all reading text. Grey only for lead-ins, notes,
  inactive list rows and axis labels.
- **The accent is reserved** for: the single protagonist element, chapter
  markers, the active list number, the accent edge or node, the thumbnail
  accent word, and every other wipe. Never body text, never a background for
  paragraphs. If two things are accent coloured, one is wrong.
- An episode may swap the accent (electric violet `#8B7CFF`, signal orange
  `#FF7A1A`). Never add a second accent.

## 4. Type and captions

- **Inter** for text (400, 500, 700, 800), **Inter Tight** 600 for giant
  numerals and statements (tracking about -4 percent), **JetBrains Mono** for
  series labels, technical notes and numbers in diagrams. All are SIL OFL and
  load through `@remotion/google-fonts`.
- Flush left, ragged right, always starting on a column line.
- Sizes on the 1920 stage: chapter numeral 420 to 620 px, statements 112 px,
  headlines 84 to 112 px, list rows 54 px, captions 40 to 60 px, notes 20 to
  26 px.
- **Captions belong to the layout**: a 1 px rule, a small grey mono lead-in,
  then a bold statement, each word rising out of its own clip box. In 9:16 the
  caption is 64 to 68 px so it reads on a phone at arm's length.
- A caption holds for at least max(1.8 s, its spoken length + 0.6 s).

## 5. Motion quality

- **Two curves only**: snap `cubic-bezier(0.7, 0, 0.2, 1)` for arrivals and
  wipes; linear for lines being drawn and counters. No spring, no bounce.
- **Entrances are wipes and clip reveals, never fades.** Words rise from below
  their baseline; rules grow along their length; nodes wipe up from their
  bottom edge; edges draw from source to target.
- **Build one idea per step.** Diagram steps and list rows are spread over the
  first 70 to 75 percent of a scene so the last state holds while it is
  discussed.
- Numbers climb in visible eased steps, not a smooth blur of digits.
- Everything is a function of the frame number (Remotion renders frames out of
  order): no `useFrame()`, no `Date.now()`, no unseeded randomness.

## 6. Camera grammar

The camera is locked; layout does the work. A vocabulary, not a route:

| Move | Expresses | Typical use |
|---|---|---|
| Locked stage, step build | cause then effect | system diagrams, processes, timelines |
| Chapter card (giant numeral) | a new section | chapter changes |
| Statement | one claim, nothing else | hooks, section turns, the outro |
| Full-stage Manim | the exact behaviour of a thing | math, algorithms, morphing shapes |
| Single stat | scale | one number per scene |
| Stacked 9:16 frame | the same idea, vertical | Shorts cut, automatic |

Transitions are colour-block wipes only (horizontal in 16:9, vertical in
9:16). No dissolves, no zoom transitions.

## 7. Sound palette

- **Voice first.** The voiceover is cleaned (DeepFilterNet, high-pass,
  compression, limiting) and long pauses are capped at 0.7 s.
- **BGM**: one steady bed from `assets/audio/bgm/` (default
  `tonight-hiphop.mp3`), looped, faded in and out, ducked about 10:1 under the
  voice with `sidechaincompress`.
- **SFX**: dry and short, from `template/public/audio/`. Optional soft whoosh
  under each wipe (`wipeSfx`). No risers under speech.
- **Master**: -14 LUFS integrated, true peak at or below -2 dBTP before AAC.

## 8. Native moves

- **The grid means something.** Columns become steps, years or layers.
  *Fits:* a timeline, a request path, a recipe.
- **One accent thing.** Move the accent to whatever the voice is talking
  about. *Fits:* the bottleneck node, the outlier, the answer.
- **Programme.** Show the rule once, then the same rule applied many times.
  *Fits:* an algorithm, a design pattern, a habit.
- **Scale contrast card.** A giant numeral or stat beside small notes.
  *Fits:* a chapter number, a record, a price.
- **Statement turn.** A short one-line statement right after a dense scene
  says the takeaway. *Fits:* every 60 to 90 seconds.

## 9. Pitfalls of the medium

- Too many diagram nodes read as a wiring chart: six nodes at most per scene,
  split the rest into the next scene.
- Two accent things in one frame: the eye no longer knows where to look.
- Text inside the 9:16 stage shrinks to 56 percent; anything that must be read
  on a phone also goes in the scene's `caption`.
- Long node labels wrap and overflow the node box: keep labels to about ten
  characters and put detail in `sub`.
- Avatar scenes longer than about 20 seconds feel like a vlog; cut away.
- Manim `MathTex` needs LaTeX in CI (installed automatically, slower). Prefer
  `Text` when there is no real math.
- A cut placed mid-sentence feels wrong; leave the cut snapping to pauses
  (`build_timeline.py`) unless a scene is pinned with `start`.

## 10. Engine

`studio/` (Remotion 4): `src/style/tokens.ts` (palette, stage lighting, grid,
snap ease, wipe length), `src/style/fonts.ts`, `src/components/ClipText.tsx`
(clip-reveal words), `src/scenes/*` (title, bullets, diagram, stat, quote,
statement, media/Manim), `src/avatar/*` (optional presenter),
`src/episode/Episode.tsx` (sequencing, wipes, 16:9 and 9:16 layouts). Pipeline
scripts in `scripts/`. Manim palette in `assets/manim/vmotion_style.py`.

## 11. Variation space

Free in every episode: structure, opening, ending, which scene types appear,
the accent hue, the BGM bed. Some directions far from the example episode:

- Structures: a countdown (chapters as numerals from 5 to 1); a myth versus
  fact split; a single diagram that grows across the whole episode, one node
  per chapter.
- Openings: a cold-open stat; the finished diagram first, then taken apart;
  one question on screen in silence.
- Endings: the empty grid after the last node is cut; one word flush left; the
  next episode title as a single statement.

---

Changes from dark-keynote (Lemo-Opuscar, CC BY-NC 4.0): replaced the canvas
engine and 24 fps rule with the Remotion and Manim engine at 30 fps; fixed the
palette to one accent; made the presenter optional; added the stacked 9:16
rule and the statement scene; limited camera moves to a locked stage; set the
sound palette to voice, ducked bed and sparse SFX.
