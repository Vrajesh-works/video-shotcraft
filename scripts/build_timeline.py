#!/usr/bin/env python3
"""Resolve storyboard.json into frame-exact props for Remotion and stage files.

Timing rules (no speech recognition needed):
  * a scene with "start" (seconds) is pinned there;
  * a scene with "seconds" gets exactly that length;
  * every other scene shares the remaining time in proportion to the words in
    its "say" text (or an explicit "weight");
  * each cut is then snapped to the nearest real pause in audio-map.json
    (within --snap seconds), so cuts land between sentences, not mid-word.

Also: copies the cleaned voice, Manim clips, media, SFX and (when present)
assets/avatar/avatar.glb into studio/public/, and writes
  studio/public/episode/props.json   (passed to remotion with --props)
  episodes/<slug>/out/props.json     (same file, kept with the episode)
  episodes/<slug>/out/timeline.json  (human readable, used by build_metadata.py)

Usage: python scripts/build_timeline.py episodes/<slug> [--no-stage]
"""
from __future__ import annotations

import argparse
import re
import shutil
from pathlib import Path

from vmcommon import AVATAR, BGM_DIR, SFX_DIR, STUDIO, die, episode_dir, log, out_dir, read_json, write_json

SCENE_TYPES = {"avatar", "title", "bullets", "diagram", "stat", "quote", "statement", "manim", "media"}
MIN_SCENE = 1.2  # seconds
TAIL = 0.6  # seconds of hold after the last word
WORDS_PER_SECOND = 2.6  # used only when there is no voice yet (preview renders)


def words(text: str) -> int:
    return len(re.findall(r"[\w']+", text or ""))


def nearest_pause(t: float, pauses: list[dict], window: float) -> float | None:
    best, best_d = None, window
    for p in pauses:
        # cut slightly after the pause starts: the outgoing line has ended,
        # the next one has not begun
        cut = p["start"] + min(0.2, p["dur"] / 2)
        d = abs(cut - t)
        if d <= best_d:
            best, best_d = cut, d
    return best


def resolve_times(scenes: list[dict], total: float, pauses: list[dict], snap: float) -> list[tuple[float, float]]:
    n = len(scenes)
    starts: list[float | None] = [None] * n
    starts[0] = 0.0
    for i, sc in enumerate(scenes):
        if "start" in sc:
            starts[i] = float(sc["start"])

    # Fill gaps between pinned starts, distributing by weight.
    pinned = [i for i in range(n) if starts[i] is not None] + [n]
    for a, b in zip(pinned, pinned[1:]):
        seg_start = starts[a]
        seg_end = starts[b] if b < n else total
        idx = list(range(a, b))
        fixed = sum(float(scenes[i]["seconds"]) for i in idx if "seconds" in scenes[i])
        flex = [i for i in idx if "seconds" not in scenes[i]]
        weights = {i: float(scenes[i].get("weight") or max(1, words(scenes[i].get("say", "")))) for i in flex}
        flex_time = max(0.0, (seg_end - seg_start) - fixed)
        wsum = sum(weights.values()) or 1.0
        t = seg_start
        for i in idx:
            starts[i] = t
            t += float(scenes[i]["seconds"]) if "seconds" in scenes[i] else flex_time * weights[i] / wsum

    # Snap free cuts to pauses, keep order and a minimum length.
    out = [float(s) for s in starts]  # type: ignore[arg-type]
    for i in range(1, n):
        if "start" in scenes[i] or "seconds" in scenes[i - 1]:
            continue
        cut = nearest_pause(out[i], pauses, snap) if pauses else None
        if cut is not None:
            out[i] = cut
        out[i] = max(out[i], out[i - 1] + MIN_SCENE)
    ends = out[1:] + [total]
    return list(zip(out, ends))


def stage_file(src: Path, public_rel: str, stage: bool) -> str:
    if stage:
        dst = STUDIO / "public" / public_rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dst)
    return public_rel


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episode")
    ap.add_argument("--snap", type=float, default=1.2, help="max distance (s) a cut may move to reach a pause")
    ap.add_argument("--no-stage", action="store_true", help="only write out/*.json, copy nothing")
    args = ap.parse_args()

    ep = episode_dir(args.episode)
    out = out_dir(ep)
    stage = not args.no_stage
    sb = read_json(ep / "storyboard.json")
    if not sb:
        die(f"{ep / 'storyboard.json'} missing or empty")
    scenes = sb.get("scenes") or []
    if not scenes:
        die("storyboard has no scenes")
    fps = int(sb.get("fps", 30))

    for sc in scenes:
        if sc.get("type") not in SCENE_TYPES:
            die(f"scene '{sc.get('id')}' has unknown type '{sc.get('type')}' (allowed: {sorted(SCENE_TYPES)})")
        if not sc.get("id"):
            die("every scene needs an id")
    ids = [sc["id"] for sc in scenes]
    if len(set(ids)) != len(ids):
        die("scene ids must be unique")

    if stage:
        shutil.rmtree(STUDIO / "public" / "episode", ignore_errors=True)
        shutil.rmtree(STUDIO / "public" / "avatar", ignore_errors=True)

    amap = read_json(out / "audio-map.json", {}) or {}
    voice = out / "voice.clean.wav"
    if amap.get("duration"):
        total = float(amap["duration"]) + TAIL
    else:
        total = sum(float(s.get("seconds", 0)) or max(MIN_SCENE, words(s.get("say", "")) / WORDS_PER_SECOND) for s in scenes)
        log("no audio-map.json: timing from word counts (preview mode)")
    times = resolve_times(scenes, total, amap.get("pauses", []), args.snap)

    clips = read_json(out / "clips" / "manifest.json", {}) or {}
    resolved, timeline, sfx = [], [], []
    for sc, (t0, t1) in zip(scenes, times):
        f0, f1 = round(t0 * fps), round(t1 * fps)
        props = dict(sc.get("props") or {})
        if sc["type"] == "manim":
            clip = clips.get(props.get("scene", ""))
            if clip and (out / clip["src"]).is_file():
                props["src"] = stage_file(out / clip["src"], f"episode/{clip['src']}", stage)
                props["clipFrames"] = max(1, round(clip["seconds"] * fps))
            else:
                log(f"WARNING: no rendered clip for manim scene '{sc['id']}'; a placeholder will show")
                props["src"] = None
        if sc["type"] == "media":
            rel = props.get("src")
            if not rel or not (ep / rel).is_file():
                die(f"media scene '{sc['id']}' needs props.src pointing at a file in the episode folder")
            props["src"] = stage_file(ep / rel, f"episode/media/{Path(rel).name}", stage)
        for cue in sc.get("sfx", []) or []:
            src = (ep / cue["src"]) if (ep / cue["src"]).is_file() else SFX_DIR / cue["src"]
            if not src.is_file():
                die(f"sfx '{cue['src']}' not found in the episode or {SFX_DIR}")
            rel = stage_file(src, f"episode/sfx/{src.name}", stage)
            sfx.append({"src": rel, "frame": f0 + round(float(cue.get("at", 0)) * fps), "volume": cue.get("volume", 0.5)})
        resolved.append({
            "id": sc["id"], "type": sc["type"], "from": f0, "durationInFrames": max(1, f1 - f0),
            "chapter": sc.get("chapter"), "caption": sc.get("caption"), "props": props,
        })
        timeline.append({"id": sc["id"], "type": sc["type"], "chapter": sc.get("chapter"),
                         "start": round(t0, 3), "end": round(t1, 3)})

    # Optional whoosh under every colour wipe.
    wipe_sfx = sb.get("wipeSfx")
    if wipe_sfx:
        src = SFX_DIR / wipe_sfx
        if src.is_file():
            rel = stage_file(src, f"episode/sfx/{src.name}", stage)
            sfx += [{"src": rel, "frame": max(0, r["from"] - 7), "volume": 0.25} for r in resolved[1:]]

    duration_frames = resolved[-1]["from"] + resolved[-1]["durationInFrames"]
    avatar_frames = sum(r["durationInFrames"] for r in resolved if r["type"] == "avatar")
    share = avatar_frames / max(1, duration_frames)
    if avatar_frames and not 0.18 <= share <= 0.32:
        log(f"WARNING: avatar cut-ins are {share:.0%} of runtime (house rule: 20 to 30 percent)")

    cues = (read_json(out / "mouth-cues.json", {}) or {}).get("mouthCues", [])
    if not cues:
        log("no mouth-cues.json: the avatar will hold a neutral mouth")

    avatar_src = stage_file(AVATAR, "avatar/avatar.glb", stage) if AVATAR.is_file() else None
    voice_src = stage_file(voice, "episode/voice.clean.wav", stage) if voice.is_file() else None

    props = {
        "fps": fps,
        "durationInFrames": duration_frames,
        "title": sb.get("title", ep.name),
        "series": sb.get("series"),
        "style": sb.get("style") if isinstance(sb.get("style"), dict) else None,
        "audio": {"voice": voice_src, "sfx": sfx},
        "avatar": {"src": avatar_src, "rig": sb.get("avatarRig", "auto")},
        "scenes": resolved,
        "mouthCues": cues,
        "energy": amap.get("energy", []),
        "energyHz": amap.get("energyHz", 10),
        "thumbnail": sb.get("thumbnail") or {"headline": sb.get("title", ep.name)},
    }
    props = {k: v for k, v in props.items() if v is not None}
    write_json(out / "props.json", props, indent=None)
    if stage:
        write_json(STUDIO / "public" / "episode" / "props.json", props, indent=None)

    bgm = sb.get("bgm") if isinstance(sb.get("bgm"), dict) else {}
    write_json(out / "timeline.json", {
        "title": props["title"], "fps": fps, "seconds": round(duration_frames / fps, 3),
        "avatarShare": round(share, 3), "bgm": bgm.get("track", "tonight-hiphop.mp3"),
        "bgmVolume": bgm.get("volume", 0.22), "scenes": timeline,
    })
    log(f"timeline: {len(resolved)} scenes, {duration_frames / fps:.1f}s, avatar {share:.0%}, "
        f"avatar.glb {'found' if avatar_src else 'absent (procedural presenter)'}")
    if not (BGM_DIR / bgm.get("track", "tonight-hiphop.mp3")).is_file() and bgm.get("track") != "none":
        log(f"WARNING: bgm track '{bgm.get('track')}' not in {BGM_DIR}")


if __name__ == "__main__":
    main()
