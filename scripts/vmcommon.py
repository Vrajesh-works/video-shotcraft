"""Shared helpers for the Vmotion scripts. Standard library only."""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
STUDIO = REPO / "studio"
BGM_DIR = REPO / "assets" / "audio" / "bgm"
SFX_DIR = REPO / "template" / "public" / "audio"
AVATAR = REPO / "assets" / "avatar" / "avatar.glb"


def log(msg: str) -> None:
    print(f"[vmotion] {msg}", flush=True)


def die(msg: str, code: int = 1) -> None:
    print(f"[vmotion] ERROR: {msg}", file=sys.stderr, flush=True)
    sys.exit(code)


def run(cmd: list[str], capture: bool = False, **kw) -> subprocess.CompletedProcess:
    log("$ " + " ".join(str(c) for c in cmd))
    res = subprocess.run([str(c) for c in cmd], text=True, capture_output=capture, **kw)
    if res.returncode != 0:
        if capture:
            sys.stderr.write((res.stdout or "") + (res.stderr or ""))
        die(f"command failed ({res.returncode}): {cmd[0]}")
    return res


def need(tool: str, env: str | None = None) -> str:
    """Resolve a CLI from an env override or PATH, or exit with a clear message."""
    path = os.environ.get(env, "") if env else ""
    path = path or shutil.which(tool) or ""
    if not path:
        die(f"'{tool}' not found on PATH" + (f" (or set {env})" if env else ""))
    return path


def episode_dir(arg: str) -> Path:
    p = Path(arg)
    if not p.is_dir():
        p = REPO / "episodes" / arg
    if not p.is_dir():
        die(f"episode folder not found: {arg}")
    return p.resolve()


def out_dir(ep: Path) -> Path:
    o = ep / "out"
    o.mkdir(parents=True, exist_ok=True)
    return o


def find_voice(ep: Path) -> Path:
    for name in ("voice.wav", "voice.mp3", "voice.m4a", "voice.flac"):
        if (ep / name).is_file():
            return ep / name
    die(f"no voice.wav / voice.mp3 / voice.m4a in {ep}")
    raise SystemExit  # for type checkers


def probe_seconds(path: Path) -> float:
    res = run(
        [need("ffprobe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
        capture=True,
    )
    return float(res.stdout.strip() or 0)


def has_audio_stream(path: Path) -> bool:
    res = run(
        [need("ffprobe"), "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", path],
        capture=True,
    )
    return bool(res.stdout.strip())


def read_json(path: Path, default=None):
    if not path.is_file():
        return default
    with path.open(encoding="utf-8") as f:
        return json.load(f)


def write_json(path: Path, data, indent: int | None = 2) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as f:
        json.dump(data, f, indent=indent, ensure_ascii=False)
        f.write("\n")
