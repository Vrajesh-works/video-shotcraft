# Freesound SFX sourcing

New productions and sound swaps get SFX directly from [Freesound](https://freesound.org), and no longer use a shared local sound library.
Sources specified by the user still take priority. BGM keeps its own selection flow, see [sound-design.md](sound-design.md) section 2.
This module handles sourcing, downloading and source records; pinning, mixing and output offset compensation continue to follow sound-design.

## 1. Write the picture as a sound requirement

For each cue record: the corresponding shot / action, the source or material, target duration, attack / tail, timbre and license requirement.
For example a paper card sliding in: `paper slide`, 0.2-0.8s, dry, single hit, no long tail, CC0.
Source match comes first, then compare duration, the recording description and popularity; do not search only abstract moods or a broad `click`.

- For a single click / slide, do not choose a long recording mixed with several actions, unless the needed action can be clearly trimmed out.
- Download counts and rating counts help ranking but cannot replace match quality; a 4.4 rating from many ratings is usually more informative than a 4.9 rated by
  6 people. Cite the actual data when recommending, keep missing values as unknown, and never make them up.
- The uploader's description gives clues about the source, device and processing; prefer a clear, matching actual source.
  A brand-name device does not guarantee quality, and mouth sounds or a built-in microphone do not automatically mean unusable; judge by the project's texture.
- Judge UI action foley and synthetic chimes separately, following aesthetic-rules S1/S4.

## 2. Search

The script is an independent implementation, Python 3.9+ standard library, no Freesound API key required; download / analysis need ffmpeg and ffprobe.
Run it from the skill root; quote paths that contain spaces. When installed elsewhere use the script's absolute path.

```bash
python3 assets/scripts/sfx-source.py search "paper slide" --max-duration 1 --limit 5 --output /path/to/video/audio-search.json
python3 assets/scripts/sfx-source.py search "short cinematic impact" --license by --max-duration 3 --pages 2
```

The output JSON contains ID, title, author, asset page, preview URL, description, duration, download count, rating and rating count.
Keep the search relevance order, and filter license and duration again locally. `--pages` is at most 3; narrow the keywords first,
and do not fetch more pages in place of selection. Search output is only for comparison and is not a license credential at download time.

The license defaults to `cc0`; `by` allows CC0 and CC BY. Commercial product films do not accept BY-NC, Sampling+ or unknown licenses.
When the user is willing to accept attribution, `--license by` can be used, without asking again for each sound.

## 3. Download into the current video project

Replace the IDs with the candidates returned by this search; `get` also supports known IDs and does not depend on a global cache.

```bash
python3 assets/scripts/sfx-source.py get fs:12345 fs:67890 --out-dir /path/to/video/public/audio/sfx
```

When CC BY is needed pass `--license by` on `get` as well. Before downloading it rereads each asset's detail page,
checks the actual license URL and version, and then downloads with bounded concurrency. It does not change network proxies and does not automatically switch to other sources.

Artifacts:

- `fs-<id>.mp3`: Freesound's high-quality **lossy MP3 preview**, not the uploader's original WAV.
- `audio-manifest.json`: source, author, asset page, license URL / version, preview marker, download time,
  SHA-256, modification record and the actual audio analysis.
- `FREESOUND-CREDITS.md`: a source and attribution list that can ship with the project; CC BY entries must go into the release page description
  or the film's credits, and not stay only in project files. Edits such as trimming, speed change and normalization need `changes` written in.

A repeated download checks the file hash and does not overwrite a same-named file that was modified by hand or has unknown origin. Only one `get` runs at a time per output directory.
On a partial download failure the successful items keep their manifest and the command exits non-zero; retry only the failed IDs according to the per-item results.
With no matching candidates, adjust the query; on website timeouts / rate limiting / page structure changes, stop automatic calls to that source and explain the specific problem.
You may provide the asset page for manual download and then record the source with the same fields; an HTML error page must not be passed off as audio.

When there is an explicit requirement for original sound quality or lossless processing, take the original file through the login / download flow Freesound supports from the asset page;
a preview converted to WAV must not be labeled "original lossless material". Record the real file kind, address and hash and reanalyze.

## 4. Analysis, audition and integration

`get` automatically accepts by ffprobe and ffmpeg decoding, recording the actual format / sample rate / channels, duration, sample peak,
overall RMS, the 10ms RMS energy peak and the active interval relative to the -40dB peak. These are not LUFS, true peak or an exact action start.
Recordings with several actions need the correct peak chosen, and the whole file's maximum peak must not be used directly for all cues.

Analyze a processed file separately:

```bash
python3 assets/scripts/sfx-source.py analyze /path/to/video/public/audio/sfx/fs-12345.mp3 --output /path/to/video/audio-analysis.json
```

After processing update the manifest's file name, SHA-256, `analysis` and `changes`; record the peak times of the original and the processed file
separately. Audition in a browser or lay the candidate into a clip to check the timbre, noise floor, tail and relationship with the music.
When the tools only have metadata / measurement abilities, write "not auditioned" explicitly, and do not describe download counts, waveforms or ffmpeg analysis as how it sounds.
Autonomous creation may choose on evidence and continue; when the user asks to hear candidates, give the asset page or a supported local audio preview.

Then wire the fixed files into the central SFX table, with `from` derived from `SHOTS`/`beatF`, and compensate the source peak and output offset per
sound-design section 4.6. Downloaded files must be saved with the project and not referenced only by a remote URL.
The workbench shows the project's audio; after new downloads rerun `node workbench/scripts/open.mjs <project directory>` to refresh the index.

## 5. Template and delivery

The historical files in `template/public/audio/` are kept for as-is running and verification, and are not a selection pool for new projects.
When using the template to make a new product, keep the SFX action semantics and pinning structure, choose sounds from Freesound, then remeasure and realign;
when the user explicitly asks to reproduce the original sound, keep that requirement and verify the source against the template's license records.
The complete record from before the shared SFX directory was removed can be looked up in Git history, and BGM licensing is still in `assets/audio/ATTRIBUTION.md`.

Deliver the audio files, manifest, attribution list and SFX timetable. For final review see A10 in [final-review.md](final-review.md).

The selection method references [vibe-motion/sound](https://github.com/vibe-motion/sound) (version consulted `01f81d6`);
this repository's CLI is an independent implementation and brings in neither its scripts nor any personal Clash configuration.
