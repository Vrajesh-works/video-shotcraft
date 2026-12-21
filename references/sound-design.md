# sound-design: sound design

Sound is a timeline-level asset: manage the SFX pin table centrally, and scene components do not embed audio.
New productions and sound swaps are all searched and downloaded from **Freesound**; see [sfx-sourcing.md](sfx-sourcing.md) for the operation.
The repository no longer maintains a shared SFX library; the template's historical audio is used only for as-is preview and regression verification.

## 1. Method

1. At the storyboard stage note down actions, materials, durations and timbres; pin SFX precisely only after the picture timeline is locked.
   For a beat-synced film where the user has specified a BGM, still analyze per [music-beat-sync.md](music-beat-sync.md) first, then storyboard.
2. Lay the BGM first to set the energy skeleton, then pin actions unique to the picture. Strong kicks already carry a beat, so do not add an impact to every beat on top.
3. Choose SFX by film genre and real sound source: whoosh (camera move), impact (landing), riser (build-up),
   sparkle (light effect), transition (transition), with recognizable actions additionally given real foley.
4. Audition candidates in the finished film's context. Download counts, ratings, descriptions and waveforms are screening evidence and must not be written up as "already listened to".
5. Download into the current project's `public/audio/sfx/`, keeping `audio-manifest.json` and
   `FREESOUND-CREDITS.md` with the files; Remotion reads only these fixed local files and does not go online to find sound at render time.
6. Derive the sound timetable from `SHOTS` and reuse it in the workbench; after timeline changes recheck entry by entry, and finally accept per
   the A items of [final-review.md](final-review.md).

## 2. BGM selection and mixing

The Freesound route handles SFX. BGM keeps the user-specified music or the alternatives in `assets/audio/bgm/`,
with licensing in `assets/audio/ATTRIBUTION.md`; an SFX license must not be applied to music.

- Music energy should match the film structure. Product promo films may first try an electronic base with clear kicks; the user's tonal requirements take priority.
  Audition candidate tracks laid under the finished film, and avoid choosing music that does not suit the product's character merely because it is "cheerful / pleasant".
- Set volume by measurement of the material. The BGM at 0.34 and SFX at 0.2-0.6 in the template are historical references only,
  `volume` is a multiplier and not a target loudness. After multiple tracks are layered, check clipping and whether voice / SFX are being masked.
- Use `interpolate` for fade in and out at the head and tail; with voiceover, duck the music during speech.
- The BGM `<Audio>` is controlled separately by the `bgm` inputProp (default true); a film with BGM is delivered from the same
  timeline in two versions, with BGM / without BGM (SFX kept). Cross-platform no-BGM rendering uses
  `--props=props-nobgm.json`, with the file content `{"bgm":false}`.

## 3. Timbre and material selection

### 3.1 Build search terms from the picture

The full selection rules and CLI are in [sfx-sourcing.md](sfx-sourcing.md). First settle the source, texture,
attack length and tail, then search Freesound; do not use broad terms like `click` or `impact` alone.

| Picture | Example query | Screening focus |
|---|---|---|
| Card fly-in / camera move | `short soft whoosh` | Attack peak position, no overly long tail |
| Paper card slide-in / page turn | `dry paper slide` / `single page turn` | Real paper sound, a single action |
| Switch / light tap | `mechanical switch click` | Short physical texture, avoid chimes |
| Wordmark landing | `short cinematic impact` | Sense of weight, low end that does not cover the BGM |
| Typing | `computer keyboard typing` | Rhythm density, segment length, noise floor |
| Assembly and afterglow | `cinematic riser` / `subtle shimmer` | Whether the crescendo reaches the landing point, whether the tail is natural |

### 3.2 Check repeated-hit candidates for duplicates first

Two names or two Freesound IDs may correspond to the same sound. Use the manifest's SHA-256 to find identical files,
then audition to confirm the timbre difference; the same recording in different encodings may have different hashes. A renamed copy of the same sound must not
be counted as two alternating samples. Do not download a whole library, and take only the candidates the current action needs.

### 3.3 UI actions still need timbre judged one by one

What S1 bans is the texture of game-style synthetic chimes, not the click action. Real switch, shutter, glass and paper foley is fine to use;
`confirmation tone`, `bleep` and `notification` are often synthetic feedback and must not
be chosen just because the search terms match. When the film deliberately shows a "system notification" they may be used, with the narrative reason stated in the design record.

A recording description that names a clear sound source and device is a useful clue; `made with my mouth` and `built-in mic`
may not suit a clean product film. A device name does not guarantee quality, so still audition in the film's context.

## 4. Alignment techniques

### 4.1 Pinning, duration and volume

- Keep the central registry as `{ from, src, volume }[]`, extensible with `durationInFrames`;
  each entry is commented with its action, and the render layer mounts with `<Sequence>`. The workbench derives its tracks from the same table.
- Go by the downloaded file's `analysis`, and do not treat the original file's duration / sample rate listed on the web page as measurements of the preview file.
  `get` analyzes automatically; after processing or swapping a file run `analyze` again to update the manifest and hash.
- Explicitly set the playback window for action sounds, especially long samples of keyboard, ambience and machinery over 5s.
  Sequence trimming matches the action duration; noise floors are laid across the corresponding segment; an impact's natural reverb may run past the landing point, so avoid hard cuts.
- For quiet material with a peak below -12dB, first consider switching to a cleaner candidate, or preprocess and reanalyze.
  If needed use a gain above 1, but preview and render may behave differently, so verify against clipping on the finished render.
- The tool reports a 10ms window RMS energy peak, sample peak and overall RMS, **not LUFS or true peak**.
  For multi-hit or crescendo material, choose the semantic landing point by hand; do not mechanically treat the whole file's maximum peak as every action's landing point.

### 4.2 Anti machine-gun feel for repeated hits

Alternate two samples, step the volume down (such as 0.40 to 0.25), and let the spacing follow the animation's acceleration.
When too dense to hear one by one, collapse into a swoosh or fade out, and do not let several long tails stack into noise.

### 4.3 riser, impact, sparkle: the shot-closing phrase

Start a riser as the assembly builds, pin an impact when the main subject lands, and give the afterglow a sparkle. Set the spacing
among the three by the shot's actual landing point, and choose three matching sources from Freesound; do not reuse the template's file names or absolute frame numbers.
Whether to use this phrase follows the storyboard, and do not force the same sound onto every ending.

### 4.4 Recheck after picture rework

When a shot's duration, order or action peak changes, recheck the corresponding sound window and all pins after it;
adjusting only the picture without checking sound leads to misalignment. Material selection can come early, and precise frame pinning is done after the timeline is locked.

### 4.5 Pin relative to the shot start

Write `SHOTS.<shot>.from + offset`, and for beat-synced films write `beatF(n)`; new projects do not write bare absolute frame numbers.
When a shot's start changes the SFX follow automatically, but after an action inside the shot changes you still need to recheck.

### 4.6 Audio-picture alignment needs two more offsets (hard rule)

The design intent is "the source peak lands on the target beat frame". Between intent and finished film there are two offsets, and
when neither is compensated they add up: in this repo the heaviest hit was measured 0.27s late, clearly read as audio out of sync with picture; in a beat-synced film an error of 2-3 frames is enough for the audience to not hear that
"this hit follows the drum", and reasonable beat-synced motion is read as groundless shake (the S5 precedent). The unified formula (computed in floating point, rounded at the last step):

```
Sequence.from = target peak frame - source peak lag frames - output track offset frames
```

**Offset 1: the final output track offset (measured per render pipeline).**
The whole audio track of a rendered film lags the video by a fixed amount. The root cause is in the **output encoding / muxing
chain**, not in the behavior of `<Audio>` or `Sequence.from`: the AAC encoder has
encoder priming (warm-up samples padded at the head), typically 2048 samples at 48kHz
= 1.28f@30fps. In this repo AiflPromo measured click lag of 2032 samples and
impact 2066 samples (about 1.27-1.29f), matching the priming fingerprint; and the rendered product
(aifl-ref.mp4)'s audio track edit list (elst media time=0) does not declare trimming of this
head padding, so after decoding it shows up as a real offset. Remotion officially tracks a related issue:
remotion-dev/remotion#7099.

- **Record per pipeline, not per film**: the offset is determined by four factors, Remotion version + audio codec +
  sample rate + container, and the measured value is recorded together with the four factors; if the four are unchanged it can be reused,
  and changing any one requires remeasuring. The priming magnitude depends on the encoder (ffmpeg's built-in
  aac about 1024, fdk-aac 2048, Apple about 2112 samples), so no constant can be assumed.
- In the promo-ink era **4f** was measured (about 133ms / 6400 samples), a magnitude far beyond what
  priming can explain, with the root cause unverified: it is kept only as warning data that "an old constant cannot be carried across pipelines",
  and not as a statement of mechanism.

Measurement method (done after rendering; once measured accurately it applies to the same pipeline):

```bash
ffmpeg -i out/promo.mp4 -vn -acodec pcm_s16le /tmp/render-audio.wav
```

Take the **original files** of 2-3 sharp SFX and run a normalized cross-correlation against the rendered track (numpy
`np.correlate` is enough); the peak position minus the designed frame number is the offset. The measurement counts as accurate only when several probes
have consistent residuals; testing a single point may hit the source's own peak lag.

**Offset 2: the source's own peak lag (measured per file).**
For many materials the energy peak is not at the file head (crescendo attacks, leading breath), so aligning by file head means arriving late. Measured examples: brush-write 2f, paper-slide 10f, ink-char as deep as 24f.
Locate the peak position with the audio energy envelope, and record it together with max_volume when a new sound enters the library
(see 4.1; the same principle as music-beat-sync section 4's "align material by internal peak, not by file head").

Render-layer implementation: the SFX table keeps the `{ from, src, volume }` schema of section 4.1 unchanged,
and the three-term split happens in the `from` computing expression (a complete audit chain, never hand-editing frame numbers entry by entry):

```tsx
// Measured for this pipeline: Remotion 4.x + AAC 48kHz mp4, 2026-08-23, click/impact dual-probe cross-correlation
const OUTPUT_AUDIO_OFFSET_F = 1.28;
const PEAK_F: Record<string, number> = { 'impact-deep-whoosh.mp3': 2 /* measured per file */ };
const sfxFrom = (targetPeakF: number, src: string) =>
  Math.max(0, Math.round(targetPeakF - (PEAK_F[src] ?? 0) - OUTPUT_AUDIO_OFFSET_F));
// In the table: { from: sfxFrom(SHOTS.outro.from + 35, 'impact-deep-whoosh.mp3'), src: ..., volume: 0.55 }
```

Two boundary notes:
- **Do not add the offset to durationInFrames**: once the window as a whole moves earlier, its start and end points
  come into place together by ear; lengthening the window of a truncated-type sound (one that trims a long sample with an explicit durationInFrames)
  would play extra content that should have been cut.
- The `Math.max(0, ...)` fallback means pins within about the first 2f of the film cannot be fully compensated,
  and the residual is recorded in the acceptance table; design head accents to avoid the first 2 frames.

The BGM side is the same but the accounting is in a different place: the source music grid constant `SOURCE_BEAT0` stays at the analyzed
ground truth, and the output offset is a separate constant taking part in the `beatT` conversion, see music-beat-sync
section 5b. Both use the same cross-correlation measurement method.

Acceptance: re-render after compensation and rerun the cross-correlation on 2-3 probes; a residual <=0.5f passes.
