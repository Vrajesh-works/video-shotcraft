# demos/ - reference implementation source for shot cards

Most shot cards point to this directory under "Reference implementation". Read the
card first, then locate the exact demo file from the path it gives. Do not guess the
directory layout from the card name. The components here are tuned Remotion
implementations, so **read the exact source before using a card** (SKILL.md principle 5).

`_legacy/` only keeps retired shots for old workbench projects. It is not part of the
current shot library and must not be used to pick cards for new videos. It is excluded
from asset scans and the sample smoke-render sweep; see
[`_legacy/README.md`](_legacy/README.md) for compatibility notes.

How to use: copy the .tsx files you need into your Remotion project (30fps / 1920x1080)
and register them as Compositions. Every component does `export const <Stem>: React.FC`
and also exports `<UPPER_SNAKE>_DURATION` (frame count at 30fps), so you can use it
directly when registering:

```tsx
import { BlurSlide, BLUR_SLIDE_DURATION } from './blur-slide/BlurSlide';
<Composition id="BlurSlide" component={BlurSlide}
  durationInFrames={BLUR_SLIDE_DURATION} fps={30} width={1920} height={1080} />
```

All animation is a pure function of the frame (no true randomness, no Date), so every
frame renders deterministically. In 2026-10 the whole library went through two redesign
rounds. For each shot the author picked one of the original, the first pass (texture
polish) or the second pass (final-quality redesign), and 66 shots were dropped
(decision record: `shot-polish/decisions.json`). A brand replacement followed: every
logo or brand name that appears on screen is vmotion, and suitable copy was
swapped for its tagline. To use a demo for your own product, replace the pieces in
`Brand.tsx` with your own mark and copy.

Shared dependencies (copy the ones you use along with the demo and fix the import paths):

- `_fixtures/Brand.tsx` - vmotion brand pieces: the logo mark `<VmotionMark>`
  (can be drawn on in segments), the wordmark `<VmotionWordmark>`, the brand colors
  `BRAND`, and the pitch copy library `PITCH` (spec in `assets/brand/BRAND.md`).
  Depends only on react.
- `_fixtures/Look.tsx` - the second round's visual system: 8 palettes `LOOKS` (dark:
  midnight / aurora / ember / graphite / lime; light: paper / porcelain / sand), the
  type scale `TYPE` and `type()`, the stage `<Stage>` with key light, rim light, horizon
  glow band, vignette and grain, the perspective grid floor `<GridFloor>`, deterministic
  floating dust `<Dust>`, a one-shot sweep light `<Sheen>`, per-character / word / line
  reveal `<TextReveal>`, plus `stagger` / `springAt` / `glow`. All second-pass demos
  import it; it depends on `./Polish`.
- `_fixtures/Polish.tsx` - texture utilities: the Bezier easing table `EASE` and
  `ramp` / `mix` / `velocity`, the velocity-driven directional blur `SpeedBlur`, the
  material helpers `softShadow` / `hairline` / `surface`, and `Grain` / `Vignette` /
  `Backdrop`. Depends only on remotion and react.
- `_fixtures/Fixtures.tsx` - fake UI scene pieces (FakeDashboard / Card / TitleBlock /
  the G palette). The sidebar and top bar carry the vmotion mark and name
  (depends on `./Brand`). About twenty first-pass and original demos use it.
- `_fixtures/Motion.tsx` - `DesignStage` in 480x270 design coordinates, plus the E easing
  table and seg / lerp / rand / useT. Used by the original and first-pass Motion-family
  demos (fracture, bezier-source-converge-merge, radial-wave and a dozen more).
- `_fixtures/PageCam2D.tsx` - 2.5D page camera (same coordinate math as the template's
  PageCam, self-contained). Used by spotlight-hero-card / type-and-filter / row-embed /
  list-stack-press / outro-group-photo-launch.
- `_textures/` - real page screenshots and `live-layout.json`. Demos that use
  `staticFile('textures/live/xxx.png')` (both crash-zoom-punch variants, depth-layer-moves,
  the shot-transitions whip-brake, the speed-ramp-freeze freeze-and-annotate,
  spotlight-hero-card / type-and-filter / deck-deal-flyin / row-embed / list-stack-press /
  document-typewriter-reveal / page-waterfall-wall / outro-group-photo-launch) need the
  same-named files from `_textures/` copied into your project's `public/textures/live/`.
  The screenshots stand in for "the product's existing pages" (aesthetic rule Q1). The
  page-header site name was changed to the vmotion mark plus wordmark (the weekly
  report page title is Vmotion Weekly); the rest of the page content is untouched.

A few demos use `@remotion/motion-blur` (CameraMotionBlur), which needs
`npm i @remotion/motion-blur`. The list (4 files / 4 cards):

- `camera/space-camera-moves/DroneDiveLanding.tsx`
- `opening/crane-rise-reveal/CraneRiseReveal.tsx`
- `opening/fracture/Fracture.tsx`
- `opening/magician-card-flourish/MagicianCardFlourish.tsx`

All other fast motion uses a directional blur computed from measured speed (`SpeedBlur`
or a local implementation). CameraMotionBlur multi-sampling is expensive, and on
near-static frames it tints the whole picture gray or yellow.

Fonts: only system font stacks (SF / Helvetica Neue / Iowan Old Style / Avenir Next
Condensed / Futura and other fonts bundled with macOS); no dependency on
`@remotion/google-fonts`. A few demos hardcode glyph widths and glyph-center coordinates
measured with SF Pro on the author's machine (for example letter-drop-physics,
letterform-zoom, beat-step-list-theme-cycle, pill-chip-slot-cycle-handled). If you change
the font or size, re-measure following the comments. The variable-weight animation
(font-weight-pump) relies on a system variable font and falls back to stepped weights
without one.

## Real video footage (ClipCard, assets/lib/ClipCard.tsx)

All 152 shot cards in the library originally assumed the subject was generated DOM/SVG or
a page screenshot, and none could carry real mp4 footage directly. `assets/lib/ClipCard`
fills that gap: it wraps a video in a rounded "card", so the camera skeletons tuned for
rectangular card elements (spotlight-hero-card / magician-card-flourish /
neon-frame-orbit-drop / quad-split-parallel-scenes) can drive real footage unchanged.
Copy `assets/lib/ClipCard.tsx` into your project to use it.

```tsx
import { ClipCard } from './assets/lib/ClipCard';

// Put the footage in public/clips/demo.mp4. If it is shorter than the shot, pass
// loopDurationInFrames to enable a crossfade loop (OffthreadVideo has no loop prop
// and freezes when it ends)
<ClipCard src="clips/demo.mp4" size={560} caption="Sample footage"
  loopDurationInFrames={60} durationInFrames={120} />
```

| Prop | Default | Description |
|------|------|------|
| `src` | required | Video path under public/ (resolved with staticFile) |
| `caption` / `captionSize` | none / 17 | Mono sub-line under the card; for small cards or far camera positions raise captionSize to 32px or more (Q11) |
| `size` / `radius` | 560 / 20 | Card side length (for square footage) / corner radius |
| `muted` | true | When `false`, the looping crossfade complements the audio so two full tracks never stack |
| `startFrom` | 0 | Which video frame to start from (trim) |
| `loopDurationInFrames` | none | Playable length of the video (composition frames); enables looping |
| `loopCrossfadeInFrames` | 8 | Overlap-fade frames for the loop layers |
| `durationInFrames` | Composition duration | Duration of the enclosing shot. **Always pass it**, otherwise a short shot inside a long project generates invisible layers |

Known pitfalls:
- When `durationInFrames` is not passed, the layer count is computed from the total
  Composition duration (the short-shot-in-long-project problem).
- If `startFrom` is at or beyond the playable length, or step < crossfade, it falls back
  to single-layer playback automatically (no loop).
- Looping footage should be 30fps and square (the camera skeletons are calibrated for
  square cards).

Reference demo: `demos/ui-entrance/clipcard-looping/ClipCardLooping.tsx`
(three regression scenes: muted=false loop, startFrom>0 plus loop, short Sequence in a
long Composition).

## Testing and verification

1. **Type check** (`pr-checks.yml` verify job): every file from `find demos -name '*.tsx'`
   goes through `tsc --noEmit --strict`. New demos must compile under strict mode.
2. **Render smoke test** (`assets/scripts/smoke-render-demos.py`): scans every demo that
   exports a duration (`_DURATION` / `_DUR`), generates `template/src/smoke-root.tsx`
   registering all of them, renders the first frame of each with `remotion still`, and
   asserts the output is non-empty and the process does not crash. This catches demos
   that compile but do not run (for example an illegal composition id, a missing runtime
   import, or a missing texture). To run the full sweep locally:

   ```bash
   # Needs the template dependencies plus motion-blur (installed temporarily in CI)
   cd template && npm ci && npm i --no-save "@remotion/motion-blur@$(node -p "require('./package.json').dependencies.remotion")"
   cd .. && python3 assets/scripts/smoke-render-demos.py        # full sweep
   python3 assets/scripts/smoke-render-demos.py --subset BlurSlide,GlitchCycle  # subset
   python3 assets/scripts/smoke-render-demos.py --list          # list renderable demos
   ```

   When `--subset` names a demo that does not exist or is not found, the script exits
   with code 1 (an explicit error). Demos that need real mp4 footage (for example
   ClipCardLooping uses `public/clips/`) are skipped and reported in the output, without
   blocking the full sweep.
