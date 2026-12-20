#!/usr/bin/env python3
"""Render the Manim scenes an episode uses into clips Remotion can embed.

Looks at storyboard.json for scenes like
  {"type": "manim", "props": {"file": "manim/sorting.py", "scene": "BubbleSort"}}
and renders each one headless at 1920x1080, 30 fps. With --all it renders every
Scene subclass found in episodes/<slug>/manim/*.py instead.

Output: out/clips/<Scene>.mp4 and out/clips/manifest.json ({scene: {src, seconds}}).
No Manim scenes means nothing to do; the script exits 0.

The helper module assets/manim/vmotion_style.py (house palette, fonts) is put on
PYTHONPATH, so scenes can `from vmotion_style import *`.
"""
from __future__ import annotations

import argparse
import ast
import os
import shutil
from pathlib import Path

from vmcommon import REPO, die, episode_dir, log, need, out_dir, probe_seconds, read_json, run, write_json


def scene_classes(py: Path) -> list[str]:
    tree = ast.parse(py.read_text(encoding="utf-8"))
    names = []
    for node in tree.body:
        if isinstance(node, ast.ClassDef):
            bases = [getattr(b, "id", getattr(b, "attr", "")) for b in node.bases]
            if any(b.endswith("Scene") for b in bases):
                names.append(node.name)
    return names


def wanted(ep: Path, render_all: bool) -> list[tuple[Path, str]]:
    jobs: list[tuple[Path, str]] = []
    if render_all:
        for py in sorted((ep / "manim").glob("*.py")):
            jobs += [(py, name) for name in scene_classes(py)]
        return jobs
    sb = read_json(ep / "storyboard.json", {}) or {}
    for sc in sb.get("scenes", []):
        if sc.get("type") != "manim":
            continue
        props = sc.get("props", {})
        file, name = props.get("file"), props.get("scene")
        if not file or not name:
            die(f"manim scene '{sc.get('id')}' needs props.file and props.scene")
        jobs.append((ep / file, name))
    return list(dict.fromkeys(jobs))


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episode")
    ap.add_argument("--all", action="store_true", help="render every Scene in manim/*.py")
    ap.add_argument("--quality", default="h", choices=["l", "m", "h", "p", "k"])
    args = ap.parse_args()

    ep = episode_dir(args.episode)
    jobs = wanted(ep, args.all)
    if not jobs:
        log("no Manim scenes in this episode; skipping")
        return

    manim = need("manim")
    out = out_dir(ep)
    clips = out / "clips"
    clips.mkdir(exist_ok=True)
    media = out / "manim_media"
    env = dict(os.environ)
    env["PYTHONPATH"] = os.pathsep.join(filter(None, [str(REPO / "assets" / "manim"), env.get("PYTHONPATH")]))

    manifest = read_json(clips / "manifest.json", {}) or {}
    for py, name in jobs:
        if not py.is_file():
            die(f"Manim file not found: {py}")
        run([manim, "render", f"-q{args.quality}", "--fps", "30", "-r", "1920,1080",
             "--format", "mp4", "--media_dir", media, "--disable_caching", "-o", name, py, name],
            env=env, cwd=py.parent)
        found = sorted(media.rglob(f"{name}.mp4"), key=lambda p: p.stat().st_mtime)
        if not found:
            die(f"Manim finished but {name}.mp4 was not found under {media}")
        dst = clips / f"{name}.mp4"
        shutil.copyfile(found[-1], dst)
        secs = probe_seconds(dst)
        manifest[name] = {"src": f"clips/{name}.mp4", "seconds": round(secs, 3), "file": str(py.relative_to(ep))}
        log(f"manim: {name} -> {dst.name} ({secs:.2f}s)")

    write_json(clips / "manifest.json", manifest)


if __name__ == "__main__":
    main()
