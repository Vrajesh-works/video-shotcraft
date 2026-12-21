# music-beat-sync: BGM rhythm analysis and beat-sync methodology

For a film with a strong-rhythm BGM, **all transitions and key motion must land on the beat**. This document gives a fully reproducible flow from
"you have a track" to "finished film cut-point error <=3 frames". Measured: a
70s, 18-shot, 131.97 BPM strong-kick promo film made this way had all cut points within
2.2f in the post-render backtest (the perception threshold is about 3f).

## Contents

- When to use
- Beat grid measurement
- Drum hit classification and energy structure
- Grid acceptance and artifacts
- Laying out the timeline in beat numbers
- Post-render backtest
- Tool notes

## 0. When to use

At stage 0, first check whether the user has specified music.
- Already chosen: follow this document: analyze the rhythm first, then anchor every cut point / motion of the storyboard to beat numbers
- Not chosen: BGM selection goes to stage 6 (see pipeline.md); in the meantime the motion timeline is laid out
  by content rhythm and is not forced to beat-sync

**Iron rule: music first.** Do not design the storyboard before the grid passes acceptance; when durations do not fit, change
the timing parameters and do not cut or edit the user's copy. Record moments throughout the analysis in floating-point seconds, and **convert to frames only
at the last step before entering Remotion** (rounding early makes errors snowball down the pipeline).

## 1. Beat grid measurement (do not trust beat_track's tempo scalar)

Run a one-off script with `uv run --with librosa --with scipy --python 3.11`:

```python
import numpy as np, librosa

y, sr = librosa.load("bgm.mp3", sr=None, mono=True)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, tightness=400, units="time")

# Key step: fit an equally spaced grid to the beat sequence by least squares to get the real BPM and phase.
# The tempo scalar returned by beat_track can be off by 2%+ (measured 129.2 vs true 131.97),
# but the beat time sequence it outputs is good: fit the line t_i = t0 + i*T to the whole sequence:
i = np.arange(len(beats))
A = np.vstack([i, np.ones_like(i)]).T
(T, t0), *_ = np.linalg.lstsq(A, beats, rcond=None)
bpm = 60.0 / T
residual = beats - (t0 + i * T)
print(f"BPM={bpm:.2f}  t0={t0:.4f}s  T={T:.5f}s  residual +-{np.abs(residual).max()*1000:.0f}ms")
```

Acceptance criterion: a residual <= +-15ms (within half a frame) means the track has machine drums and the grid is trustworthy;
a large residual means there are tempo-change sections and a piecewise fit is needed.

**The half-time / double-time ambiguity must be checked**: beat detection often jumps between 2x/0.5x (70 BPM reported as
140). The criterion is not by ear but the drum hit data in the next section: under the correct grid the kicks should
mostly land on whole beats; if half the kicks land on beats and half on half-beats, the grid is most likely twice as fast.
Compute a score for each of the 0.5x/1x/2x candidates using the section 3 metrics and choose the one with the highest coverage.

**For complex tracks separate the drum stem first**: arrangements with heavy vocals / bass bury the drum attacks,
and beat_track and onset both drift. A lightweight option is `librosa.effects.hpss` to take the percussive
component; the heavy option is Demucs to separate the whole drum track (see section 6), after which all drum hit detection is done
on the drum stem, not on the full mix.

## 2. Drum hit classification and energy structure (decides what gets pinned to which beat)

### 2a. Three-class transient detection

Different drum pieces drive different types of motion; measure each band separately (on the drum stem or the hpss
percussive component):

| Class | Band | Motion it drives |
|------|------|-----------|
| kick | 40-160 Hz | Impact / slam / sudden shrink: the beat where the picture "gets slammed" |
| snare | 150-500 Hz body + 1-3 kHz strike surface (both must be present) | Replace / flash cut / composition change: the beat of "changing the subject" |
| hihat | 6-14 kHz | Micro-motion density: in sections with dense hihats micro-motion may be dense, and in sparse sections it must pull back |

```python
from scipy.signal import butter, sosfilt
def band_env(y, sr, lo, hi):
    sos = butter(4, [lo, hi], btype="band", fs=sr, output="sos")
    env = librosa.onset.onset_strength(y=sosfilt(sos, y), sr=sr)
    return env, librosa.times_like(env, sr=sr)

kick_env, times = band_env(y, sr, 40, 160)
# List the env energy at each integer beat position and sort to find the strongest hits:
for n in range(int((times[-1]-t0)/T)):
    t = t0 + n*T
    e = kick_env[np.argmin(np.abs(times - t))]
    # Record (beat number n, energy e), and take the top few as "big slam candidate beats"
```

Archive the hits as a list of `{t seconds, s strength, k class}` and pick from it by class when designing the storyboard.

**The hit table is a candidate pool, not a trigger.** Each detected kick does not mean a picture impact is needed.
In strong-kick tracks (tech-house type) there is a kick on almost every beat, and executing
"slammed" on every beat is "the shot shakes with the rhythm" (an actual user complaint, see aesthetic-rules R4).
The kick-to-impact mapping is only used to select the section 2b strongest hits from the candidate pool (2-3 in the whole film);
the other kicks serve only as **timing** references for cut points and element-level motion, and do not drive picture amplitude.

### 2b. RMS energy curve and structure table

Pull the whole track's energy curve with `librosa.feature.rms` and, together with drum hit density, cut out section boundaries.
Produce two things into the design spec:

- **Music structure table**: from which beat the energy is full and at which beat the breakdown / silent section falls.
  The storyboard's energy curve is laid to hug it (placing the brand breathing slot at a breakdown is a natural structure),
  and high-energy shots can run several layers of motion in parallel while low-energy sections pull back to 1-2 layers
- **Strongest hit beat list**: the film's 2-3 biggest slams (opening / climax / ending)
  must be pinned to these beats

**Easy-to-miss pitfall (stepped in for real)**: the biggest slam was pinned at b52.5 (between two beats) while the strongest
kick was on whole beat b52, and the post-render backtest showed a deviation of +5.75f. The accents of strong-kick tracks are almost always
on whole beats, and pinning to a half beat must be backed by env data, not by ear.

## 3. Grid acceptance and artifacts (accept first, storyboard after)

Align the candidate grids (including 0.5x/1x/2x) one by one to the nearest real drum transients and compute four metrics:

| Metric | Meaning | Threshold |
|------|------|------|
| match | Fraction of grid beats that hit a real transient | >=98% |
| mean_abs_ms | Mean absolute alignment error | <10ms |
| drift | Slope of a linear regression of the residual against time (drift) | Cumulative over the whole track <5ms |
| First-beat validity | Whether grid beat 0 lands on a real musical attack | Required |

Pick the winning grid by score, and write **all candidates and the reason for the winner** into the analysis artifact for the record.
When unsure, synthesize a click track for each candidate grid, lay it back over the original track and listen, but the final decision is by the
metrics, not by ear.

The analysis artifacts are kept with the project (the audit chain of every cut point):

```text
analysis/
  beat_data.json    # bpm, t0, T, beats[], hits[{t,s,k}], rms[], sections[]
  grid_drift.json   # match / error / drift of each candidate grid and the reason for the winner
  click_*.wav       # candidate click tracks (optional, for listening review)
```

The moments in `beat_data.json` are always floating-point seconds and never pre-rounded; downstream depends only on
the field names `bpm / beats / hits / rms / sections`.

## 4. Write the timeline in beat numbers, not frame numbers

In the Remotion project, make the grid constants and express every shot boundary / motion keyframe with `beatF()`:

```ts
export const FPS = 30;
export const SOURCE_BEAT0 = 0.2244;  // t0 of the source music analysis, seconds, same as beat_data.json
export const BEAT_INT = 0.45465;     // T, seconds
export const OUTPUT_AUDIO_OFFSET_SEC = 0; // fill with the measured value when the post-render backtest confirms an output track offset (section 5b)
export const beatT = (n: number) =>
  SOURCE_BEAT0 + OUTPUT_AUDIO_OFFSET_SEC + n * BEAT_INT;           // beat to seconds
export const beatF = (n: number) => Math.round(beatT(n) * FPS);    // beat to frames

export const SHOTS = {
  s0_open:  { from: 0,        to: beatF(8) },
  s1_slam:  { from: beatF(8), to: beatF(16) },
  // ... every shot boundary is beatF(whole beat); motion inside a shot uses local beats:
};
export const localBeat = (shot: {from: number}, n: number) => beatF(n) - shot.from;
```

Benefit: when you change tracks / sections, change two constants and the whole film re-lays out; the SFX pin table is also written as `beatF(n)`,
sharing the same source of truth as the picture, so they never misalign. The source analysis values and the render offset are accounted for separately:
`SOURCE_BEAT0` is the audited ground truth and never changes, and the output offset goes only into `OUTPUT_AUDIO_OFFSET_SEC`.

**Anchor binding rules** (which use the grid and which use real transients):

- Dense regular cut points (a cut every beat / every two beats): use the winning grid's `beatF(n)`
- Sparse accents and isolated freezes: **pin to the real transient**, not to a grid interpolation point (a small grid drift in sparse
  areas gets magnified by a single accent into a perceptible deviation)
- Ending freeze: the last real transient + an RMS silence confirmation (to avoid pinning on the tail of the reverb)
- Video material / SFX are aligned by **internal peak**, not by file head:
  `material start = target beat time - (peak time - trim offset)`; locate the peak with the audio energy
  envelope or FFmpeg frame difference

Design rules:
- Shot durations are in beats (4/8 beats per shot), and acceleration sections may use half-beat / quarter-beat steps
  (such as the converging approach of CUT_BEATS = [48, 49.5, 50.5, 51, 51.25])
- Stepping-type shots with one action per beat (checklist item by item, mosaic cell by cell) map directly to beat numbers
- When the BGM drums are already dense, keep SFX restrained: pin only to actions unique to the picture, give big slams to only 2-3 spots,
  and leave the rest to the BGM's drums
- **Whole-frame impacts have a hard cap** (a whole-frame scale pump / screen shake / flash frame / negative frame and any other
  instant impact that acts on the whole picture or the camera layer): at most 3 in the whole film, one-to-one with the section 2b strongest-hit
  list, with at least 16 beats between neighbors; a beat-pump pattern in a run is at most 4 beats at a time
  and at most 1 in the whole film, followed by a full hold (the values noted on each card are the floor).
  The counting unit is **one use of a technique** (one application of a card = one slot), and cards containing
  several internal flash frames (burst flashes / multi-cut strings) are not counted frame by frame again; their internal
  structure is governed by each card's own parameter table and count cap
- **Beat-synced motion defaults to the protagonist element layer** (cards / titles / numbers), and the whole picture and camera layer
  by default take no part in per-beat motion; "one action per beat" means content stepping (checklist item by item / mosaic
  cell by cell), not picture amplitude pulses
- Structural motion (morphing / camera moves / pose) uses continuous frame functions; impact events (appear / replace /
  flash / sudden shrink) switch on and off at the chosen frame. Several layers of motion hitting on the same frame form an accent; to stagger
  them, stagger by only 1-2 frames and it must be design intent, never an accidental misalignment from rounding

## 5. Post-render backtest (closed loop, required)

### 5a. Report the two kinds of error separately, not mixed together

- **Audio ground-truth error**: the distance between the designed cut point seconds and the real transient seconds, which verifies
  the analysis pipeline; thresholds: mean <5ms, all within +-33ms, 90% within +-15ms
- **Visual quantization error**: the rounding error introduced converting seconds to the nearest renderable frame, which verifies
  whether the frame rate is sufficient; the error at the `beatF()` rounding step is exactly this, recorded per anchor

The upper bound of nearest-frame rounding error is set by FPS: 30fps is +-16.7ms, 60fps is
+-8.3ms, and 120fps is +-4.2ms. **Do not claim <5ms visual precision for a 30fps delivery**;
when the quantization error report exceeds tolerance, raise the frame rate and do not change the audio analysis.

### 5b. Extract the audio track from the rendered film and backtest

```bash
ffmpeg -i out/promo.mp4 -vn -acodec pcm_s16le /tmp/render-audio.wav
```

Rerun the step 1 grid fit on the rendered track (measure the BGM from the video, not from the source file,
so that audio encoding / alignment offsets are verified together), then compare one by one:
**designed cut-point frame number vs the frame number of the nearest measured beat**, and output an error table.

| Verdict | Error |
|------|------|
| Pass | <=3f (perception threshold) |
| Ideal | <=1.5f |
| Must fix | Any cut point >3f |

Pins that exceed the error go back to step 4 to change beat numbers or frame offsets, then rerender and retest until the whole table passes.

**For a systematic same-direction offset, check the output track offset first and do not hand-fix point by point.** If the error table shows a same-direction
uniform offset (every cut point off by the same +N frames), the root cause is almost always the track offset in the render output chain
(AAC encoder priming and other encoding / muxing steps, typically about 1.28f at 48kHz;
mechanism and measurement method in sound-design section 4.6), not an error in the beat analysis. Diagnosis: run a normalized cross-correlation between the
original BGM file and the rendered track to measure the offset. Fix: **keep the output offset as a separate constant and do not write it back into the source analysis values**:
the t0 in `beat_data.json` is the analysis ground truth and audit baseline of the source music, and mixing the render offset into it causes double
compensation when you change codecs or reanalyze. Keep separate accounts in code:

```ts
export const SOURCE_BEAT0 = 0.2244;        // t0 of the source music analysis, same as beat_data.json, never mixed with the render offset
export const OUTPUT_AUDIO_OFFSET_SEC = 0.0427; // output track offset, measured per render pipeline (sound-design section 4.6)
export const beatT = (n: number) => SOURCE_BEAT0 + OUTPUT_AUDIO_OFFSET_SEC + n * BEAT_INT;
```

All cut points of the film move into place at once through `beatT`, so **do not hand-edit beat numbers anchor by anchor**; the SFX-side compensation
uses the same constant per sound-design section 4.6. The harm of this kind of misalignment goes beyond "inaccurate": an
impact picture 2-3 frames off cannot be heard as following the drums, and reasonable beat-synced motion gets read as groundless shake.

## 6. Tool notes

- librosa is not in the system python: `uv run --with librosa --with scipy --python 3.11 script.py`
- For tracks with only vocals / complex arrangement beat_track drifts: first separate the percussive
  component with `librosa.effects.hpss` and then measure; if still not clean, bring in Demucs to separate the drum track:
  `uvx --from demucs demucs --two-stems=drums -n htdemucs bgm.mp3 -o analysis/`,
  after which everything in sections 1/2 runs on `drums.wav`
- When BPM cannot be pinned down (cross-validate across methods): madmom's RNN+DBN and Essentia's
  RhythmExtractor2013 can serve as a second and third vote beyond librosa; when the three do not agree
  go back to section 3 and vote by transient coverage, without guessing
- Tempo-changing tracks (DJ transitions, accelerando): first confirm the tempo-change points with librosa's local tempogram
  (about a 5s window), then fit piecewise by energy section, each with its own t0/T
