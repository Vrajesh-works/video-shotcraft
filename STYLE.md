# Vmotion Grid: house style for every episode

Based on Swiss Motion Graphics (swiss-motion) from Lemo-Opuscar.
Default size: 1920x1080, with a stacked 1080x1920 cut from the same data.

> An explainer drawn on a visible grid: warm grey page, black type, one red
> signal element per frame, and motion that snaps on the beat. A presenter
> steps in between chapters; the rest of the time the ideas themselves are on
> screen.
> References (grammar only): mid-century Swiss posters for the grid, flush-left
> type and scale contrast; modern identity systems in motion for snaps on the
> beat; good lecture blackboards for building one idea at a time. Copy no
> specific poster, layout, channel or typeface file.

This file is locked. Change it only on purpose, in its own pull request, and
update `studio/src/style/tokens.ts` and `assets/manim/vmotion_style.py` in the
same change. Per-episode tweaks go in `storyboard.json` (`"style": {...}`).

## 1. Essence, and what it is not

- **The idea is the picture.** 70 to 80 percent of the runtime is full-frame
  diagrams, Manim animation, numbers and lists. The presenter fills the other
  20 to 30 percent: the hook, key takeaways, section turns and the outro.
- **Everything sits on a 12-column grid**, and the grid stays faintly visible.
- **One signal colour, one protagonist.** In any frame exactly one thing is red:
  the number that matters, the node being discussed, the chapter marker.
- **Extreme scale contrast.** A chapter numeral fills half the frame next to
  22 px technical notes.
- **Cuts are colour-block wipes**, alternating signal and ink, always covering
  the cut.

Not a talking-head vlog (the presenter never carries more than a third of the
film), not a keynote (no gradients, glows or device mockups), not a lyric
video (words do not fly or spin), not a meme edit (no zoom punches, no emoji).

## 2. Materials and rendering

- **Stage**: 1920x1080, 12 columns, 96 px side margins, 24 px gutters, 24 px
  baseline. Every motion scene is drawn on this stage. The 9:16 cut scales the
  whole stage to the frame width and stacks a label band above it and a large
  caption below it, so nothing is ever cropped.
- **Surfaces**: page, paper (cards, nodes, presenter panel), ink, grey, rule,
  signal. Flat fills only. No drop shadows, no blur, no grain, no gradients.
- **Lines**: 1 px rules above captions and list rows; 3 px ink for diagram
  edges, 5 px when the edge is the signal one; arrowheads are solid triangles.
- **Presenter**: a 3D avatar (`assets/avatar/avatar.glb`, or the geometric
  stand-in) on a paper panel taking about half the frame in 16:9 and a square
  in 9:16. It is the only place with dimensional light; keep that light soft
  and frontal. A signal bar marks the panel edge.
- **Manim clips** render on the page colour at 1920x1080 so they sit on the
  stage with no visible seam.

## 3. Colour logic

- Page `#EAE9E5`, paper `#FFFFFF`, ink `#111111`, grey `#8A8984`, rule
  `#C9C7C1`, signal `#E30613`.
- Ink on page for all reading text. Grey only for lead-ins, notes, inactive
  list rows and axis labels.
- **Signal is reserved** for: the single protagonist element, chapter numerals,
  the active list number, the accent edge or node, the thumbnail accent word,
  and every other wipe. Never body text, never a background.
- An episode may swap the signal hue (ultramarine `#1F3FFF`, orange `#FF5A00`,
  green `#00A651`) to suit its topic. Never add a second accent.

## 4. Type and captions

- **Inter** for everything (400, 500, 700, 800), **IBM Plex Mono** for series
  labels, technical notes and numbers in diagrams. Both are SIL OFL and load
  through `@remotion/google-fonts`.
- Flush left, ragged right, always starting on a column line. Tracking about
  -2 percent at 90 px and above.
- Sizes on the 1920 stage: chapter numeral 420 to 620 px, headline 84 to 112 px,
  list rows 54 px, captions 40 to 60 px, notes 20 to 26 px.
- **Captions belong to the layout**: a 1 px rule, a small grey mono lead-in,
  then a bold statement, each word rising out of its own clip box. In 9:16 the
  caption is 64 to 68 px so it reads on a phone at arm's length.
- A caption holds for at least max(1.8 s, its spoken length + 0.6 s).

## 5. Motion quality

- **Two curves only**: snap `cubic-bezier(0.7, 0, 0.2, 1)` for arrivals and
  wipes; linear for lines being drawn and counters. No spring, no overshoot,
  no bounce.
- **Entrances are wipes and clip reveals, never fades.** Words rise from below
  their baseline; rules grow along their length; nodes wipe up from their
  bottom edge; edges draw from source to target.
- **Build one idea per step.** Diagram steps and list rows are spread over the
  first 70 to 75 percent of a scene so the last state holds while it is
  discussed.
- Numbers climb in visible eased steps, not a smooth blur of digits.
- The presenter is alive but calm: slow head sway, small nods that follow the
  loudness of the voice, blinks every 2.4 to 5.4 seconds, lips from Rhubarb
  cues with a 2-frame blend. Everything is a function of the frame number.

## 6. Camera grammar

The camera is mostly locked; layout does the work. A vocabulary, not a route:

| Move | Expresses | Typical use |
|---|---|---|
| Locked stage, step build | cause then effect | system diagrams, processes, timelines |
| Chapter card (giant numeral) | a new section | every chapter change |
| Wipe to presenter | "here is what that means" | takeaways, re-hooks, outro |
| Full-stage Manim | the exact behaviour of a thing | math, algorithms, morphing shapes |
| Single stat | scale | one number per scene |
| Stacked 9:16 frame | the same idea, vertical | Shorts cut, automatic |

Transitions are colour-block wipes only (horizontal in 16:9, vertical in
9:16). No dissolves, no zoom transitions.

## 7. Sound palette

- **Voice first.** The voiceover is cleaned (DeepFilterNet, high-pass,
  compression, limiting) and long pauses are capped at 0.7 s.
- **BGM**: one steady bed from `assets/audio/bgm/` (default
  `tonight-hiphop.mp3`, about 103 BPM), looped, faded in and out, ducked about
  10:1 under the voice with `sidechaincompress`.
- **SFX**: dry and short, from `template/public/audio/`. Optional soft whoosh
  under each wipe (`wipeSfx`). No risers under speech.
- **Master**: -14 LUFS integrated, true peak at or below -2 dBTP before AAC.

## 8. Native moves

- **The grid means something.** Columns become steps, years or layers.
  *Fits:* a timeline, a request path, a recipe.
- **One red thing.** Move the signal to whatever the voice is talking about.
  *Fits:* the bottleneck node, the outlier, the answer.
- **Programme.** Show the rule once, then the same rule applied many times.
  *Fits:* an algorithm, a design pattern, a habit.
- **Scale contrast card.** A giant numeral or stat beside small notes.
  *Fits:* a chapter number, a record, a price.
- **Presenter interrupt.** A short avatar cut-in right after a dense scene
  says the takeaway in one sentence. *Fits:* every 60 to 90 seconds.

## 9. Pitfalls of the medium

- Too many diagram nodes read as a wiring chart: six nodes at most per scene,
  split the rest into the next scene.
- Two red things in one frame: the eye no longer knows where to look.
- Text inside the 9:16 stage shrinks to 56 percent; anything that must be read
  on a phone also goes in the scene's `caption`.
- Avatar scenes longer than about 20 seconds feel like a vlog; cut away.
- Manim `MathTex` needs LaTeX in CI (installed automatically, slower). Prefer
  `Text` when there is no real math.
- A cut placed mid-sentence feels wrong; leave the cut snapping to pauses
  (`build_timeline.py`) unless a scene is pinned with `start`.

## 10. Engine

`studio/` (Remotion 4): `src/style/tokens.ts` (palette, grid, snap ease, wipe
length), `src/components/ClipText.tsx` (clip-reveal words),
`src/scenes/*` (title, bullets, diagram, stat, quote, media/Manim),
`src/avatar/*` (GLB loader, Rhubarb viseme mapping, procedural stand-in),
`src/episode/Episode.tsx` (sequencing, wipes, 16:9 and 9:16 layouts).
Pipeline scripts in `scripts/`. Manim palette in `assets/manim/vmotion_style.py`.

## 11. Variation space

Free in every episode: structure, opening, ending, which scene types appear,
the signal hue, the BGM bed. Some directions far from the example episode:

- Structures: a countdown (chapters as numerals from 5 to 1); a myth versus
  fact split (left column myth in grey, right column fact in ink, signal on
  the verdict); a single diagram that grows across the whole episode, one node
  per chapter.
- Openings: a cold-open stat before the presenter appears; the finished diagram
  first, then taken apart; the presenter asking one question in silence.
- Endings: the empty grid after the last node is cut; one word flush left; the
  presenter with the chapter list stacked beside them.

---

Changes from swiss-motion (Lemo-Opuscar, CC BY-NC 4.0): added the presenter
cut-in and its 20 to 30 percent budget; fixed the palette to one example;
replaced canvas-specific engine notes with the Remotion and Manim engine;
added the stacked 9:16 rule; replaced the canvas camera list with explainer
moves; set the sound palette to voice, ducked bed and sparse SFX.
