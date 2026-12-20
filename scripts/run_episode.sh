#!/usr/bin/env bash
# Full Vmotion chain for one episode, in the same order as the GitHub Actions
# workflow. Useful inside a Claude Code cloud session for a quick check.
#
#   scripts/run_episode.sh episodes/<slug> [--preview]
#
# --preview renders only the 1-frame smoke test and a few stills instead of
# the full videos. Requires: ffmpeg, python deps (scripts/requirements.txt),
# deep-filter and rhubarb on PATH (or DEEP_FILTER / RHUBARB env vars), and
# `npm ci` in studio/.
set -euo pipefail

EP="${1:?usage: run_episode.sh episodes/<slug> [--preview]}"
MODE="${2:-full}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
EP="$(cd "$EP" && pwd)"
OUT="$EP/out"
RHUBARB="${RHUBARB:-rhubarb}"
mkdir -p "$OUT"

python "$ROOT/scripts/polish_voice.py" "$EP"
# Rhubarb wants plain dialog text; script.txt holds only what is spoken.
"$RHUBARB" -q -f json -d "$EP/script.txt" -o "$OUT/mouth-cues.json" "$OUT/voice.clean.wav"
python "$ROOT/scripts/analyze_audio.py" "$EP"
python "$ROOT/scripts/render_manim.py" "$EP"
python "$ROOT/scripts/build_timeline.py" "$EP"
python "$ROOT/scripts/build_metadata.py" "$EP"

cd "$ROOT/studio"
FLAGS=(--gl=swangle --chrome-mode=headless-shell --props=public/episode/props.json)
npx remotion still src/index.ts WebGLSmoke "$OUT/smoke.png" --frame=15 "${FLAGS[@]}"
npx remotion still src/index.ts Thumbnail-16x9 "$OUT/thumb-16x9.png" "${FLAGS[@]}"

if [[ "$MODE" == "--preview" ]]; then
  for f in 0.1 0.35 0.6 0.9; do
    frame=$(python -c "import json;p=json.load(open('public/episode/props.json'));print(int(p['durationInFrames']*$f))")
    npx remotion still src/index.ts Episode-16x9 "$OUT/still-16x9-$frame.png" --frame="$frame" "${FLAGS[@]}"
    npx remotion still src/index.ts Episode-9x16 "$OUT/still-9x16-$frame.png" --frame="$frame" "${FLAGS[@]}"
  done
  exit 0
fi

BGM=$(python -c "import json;t=json.load(open('$OUT/timeline.json'));print(t['bgm'])")
VOL=$(python -c "import json;t=json.load(open('$OUT/timeline.json'));print(t['bgmVolume'])")
for fmt in 16x9 9x16; do
  npx remotion render src/index.ts "Episode-$fmt" "$OUT/video-$fmt.mp4" --concurrency=1 "${FLAGS[@]}"
  python "$ROOT/scripts/mix_audio.py" --video "$OUT/video-$fmt.mp4" --out "$OUT/final-$fmt.mp4" --bgm "$BGM" --bgm-volume "$VOL"
done
echo "done: $OUT/final-16x9.mp4 $OUT/final-9x16.mp4 $OUT/thumb-16x9.png $OUT/metadata.md"
