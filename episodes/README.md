# Episodes

One folder per video. Copy `example-template/` to start a new one.

```
episodes/<slug>/
  script.md         annotated script (cue tags), written by Claude
  script.txt        exactly what you read aloud
  storyboard.json   scenes + packaging, written by Claude
  manim/*.py        optional Manim scenes
  media/            optional images / clips you provide
  voice.mp3         you upload this (or voice.m4a or voice.wav); it starts the render
  out/              generated, never committed
```

## Recording and uploading

1. Read `script.txt` aloud in one take on your phone. Pauses and retakes are
   fine: long silences are shortened automatically and background noise is
   removed.
2. In the GitHub app or website open `episodes/<slug>/`, choose
   "Add file", "Upload files", and upload the recording named `voice.mp3`
   (or `voice.m4a` or `voice.wav`). Commit.
3. Open the Actions tab, "Render video". When it finishes, download the
   `vmotion-<slug>` artifact: `final-16x9.mp4`, `final-9x16.mp4`,
   `shorts/` (the 9:16 cut split into parts under 3 minutes),
   `thumb-16x9.png`, `metadata.md`.

The GitHub web upload limit is 25 MB per file. A 10 minute MP3 at 128 kbps is
about 10 MB; a 10 minute WAV is about 55 MB at 48 kHz mono and will not fit,
so prefer MP3 for long takes.
