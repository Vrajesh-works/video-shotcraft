#!/usr/bin/env python3
"""Cut the vertical (9:16) episode into Shorts, each under a length limit.

Cuts land on chapter boundaries from out/timeline.json when possible, then on
scene boundaries, and only as a last resort mid-scene. Parts are balanced:
with N parts needed, each cut aims for (remaining length / parts left) and
picks the nearest boundary that keeps the part under the limit.

Each part is re-encoded so it starts and ends on the exact frame, with a short
audio fade at both ends so cuts never click. A shorts.md next to the parts
lists their times, chapters and suggested titles.

Usage:
  python scripts/split_shorts.py --video deliver/final-9x16.mp4 \
      --timeline episodes/<slug>/out/timeline.json --out-dir deliver/shorts [--max 175]
"""
from __future__ import annotations

import argparse
import math
from pathlib import Path

from vmcommon import die, log, need, probe_seconds, read_json, run

FADE = 0.12  # seconds of audio fade at each cut


def boundaries(timeline: dict) -> tuple[list[float], list[float]]:
    scenes = timeline.get("scenes", [])
    chapter_cuts, scene_cuts = [], []
    for prev, sc in zip(scenes, scenes[1:]):
        t = float(sc["start"])
        scene_cuts.append(t)
        if sc.get("chapter") != prev.get("chapter"):
            chapter_cuts.append(t)
    return chapter_cuts, scene_cuts


def plan(total: float, limit: float, chapter_cuts: list[float], scene_cuts: list[float]) -> list[tuple[float, float]]:
    parts: list[tuple[float, float]] = []
    cur = 0.0
    while total - cur > limit:
        left = math.ceil((total - cur) / limit)
        target = cur + (total - cur) / left
        cut = None
        for pool in (chapter_cuts, scene_cuts):
            ok = [t for t in pool if cur + 1.0 < t <= cur + limit]
            if ok:
                cut = min(ok, key=lambda t: abs(t - target))
                break
        if cut is None:
            cut = cur + limit  # one scene longer than the limit: hard cut
            log(f"WARNING: no scene boundary within {limit:.0f}s after {cur:.1f}s; cutting mid-scene")
        parts.append((cur, cut))
        cur = cut
    parts.append((cur, total))
    return parts


def chapters_in(timeline: dict, a: float, b: float) -> list[str]:
    names: list[str] = []
    for sc in timeline.get("scenes", []):
        if a - 0.01 <= float(sc["start"]) < b - 0.01 and sc.get("chapter") and sc["chapter"] not in names:
            names.append(sc["chapter"])
    return names


def ts(sec: float) -> str:
    m, s = divmod(int(round(sec)), 60)
    return f"{m}:{s:02d}"


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--video", type=Path, required=True)
    ap.add_argument("--timeline", type=Path, required=True)
    ap.add_argument("--out-dir", type=Path, required=True)
    ap.add_argument("--max", type=float, default=175.0, help="longest part in seconds (YouTube Shorts allow 180)")
    ap.add_argument("--title", default="", help="base title for shorts.md (default: timeline title)")
    args = ap.parse_args()

    ffmpeg = need("ffmpeg")
    tl = read_json(args.timeline)
    if not tl:
        die(f"timeline not found: {args.timeline}")
    total = probe_seconds(args.video)
    if total <= 0:
        die(f"{args.video} has no duration")

    parts = plan(total, args.max, *boundaries(tl))
    args.out_dir.mkdir(parents=True, exist_ok=True)
    title = args.title or tl.get("title", "Episode")
    n = len(parts)
    lines = [f"# Shorts for {title}", "", f"{n} part(s), each under {args.max:.0f} s, cut at chapter boundaries.", "",
             "| Part | File | From | To | Length | Chapters | Suggested title |", "|---|---|---|---|---|---|---|"]
    for i, (a, b) in enumerate(parts, 1):
        name = f"short-{i:02d}.mp4"
        dur = b - a
        af = f"afade=t=in:d={FADE},afade=t=out:st={max(0.0, dur - FADE):.3f}:d={FADE}"
        run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{a:.3f}", "-i", args.video,
             "-t", f"{dur:.3f}", "-af", af, "-c:v", "libx264", "-preset", "medium", "-crf", "18",
             "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
             args.out_dir / name])
        chaps = ", ".join(chapters_in(tl, a, b))
        part_title = f"{title} (Part {i}/{n})" if n > 1 else title
        lines.append(f"| {i} | {name} | {ts(a)} | {ts(b)} | {ts(dur)} | {chaps} | {part_title} |")
        log(f"short {i}/{n}: {ts(a)} to {ts(b)} ({dur:.1f}s) {chaps}")
    (args.out_dir / "shorts.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
