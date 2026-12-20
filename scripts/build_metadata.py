#!/usr/bin/env python3
"""Write episodes/<slug>/out/metadata.md: title variants, description,
timestamped chapters, tags, Shorts copy, thumbnail brief and credits.

Chapters come from the resolved timeline (out/timeline.json), so they match
the rendered video. YouTube rules are enforced: first chapter at 0:00, at
least three chapters, each at least 10 seconds (short ones merge backwards).

Packaging copy (titles, description, tags, pinned comment) is written into
storyboard.json by Claude with the claude-youtube skill; this script only
lays it out and adds the timing.

Usage: python scripts/build_metadata.py episodes/<slug>
"""
from __future__ import annotations

import argparse

from vmcommon import BGM_DIR, die, episode_dir, log, out_dir, read_json

MIN_CHAPTER = 10.0


def ts(sec: float) -> str:
    sec = int(round(sec))
    h, rem = divmod(sec, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


def chapters(timeline: dict) -> list[tuple[float, str]]:
    marks: list[tuple[float, str]] = []
    for sc in timeline.get("scenes", []):
        name = sc.get("chapter")
        if name and (not marks or marks[-1][1] != name):
            marks.append((sc["start"], name))
    if not marks:
        return []
    marks[0] = (0.0, marks[0][1])
    end = float(timeline.get("seconds", 0))
    merged: list[tuple[float, str]] = []
    for i, (t, name) in enumerate(marks):
        nxt = marks[i + 1][0] if i + 1 < len(marks) else end
        if merged and nxt - t < MIN_CHAPTER:
            continue  # too short: fold into the previous chapter
        merged.append((t, name))
    # A short opening chapter absorbs the next one (the first must stay at 0:00).
    while len(merged) > 1 and merged[1][0] < MIN_CHAPTER:
        merged.pop(1)
    return merged


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episode")
    args = ap.parse_args()

    ep = episode_dir(args.episode)
    out = out_dir(ep)
    sb = read_json(ep / "storyboard.json")
    if not sb:
        die("storyboard.json missing")
    tl = read_json(out / "timeline.json")
    if not tl:
        die("out/timeline.json missing; run build_timeline.py first")

    title = sb.get("title", ep.name)
    titles = sb.get("titles") or [title]
    chaps = chapters(tl)
    yt = sb.get("youtube", {}) or {}
    tags = yt.get("tags") or sb.get("tags") or []
    hashtags = yt.get("hashtags") or []
    description = yt.get("description") or sb.get("description") or ""
    thumb = sb.get("thumbnail") or {}

    lines = [f"# {title}", "", f"Runtime: {ts(tl['seconds'])}  |  avatar share: {tl.get('avatarShare', 0):.0%}", ""]
    lines += ["## Title variants", ""] + [f"{i + 1}. {t} ({len(t)} chars)" for i, t in enumerate(titles)] + [""]

    lines += ["## Description (paste into YouTube)", "", "```"]
    lines += [description.strip(), ""] if description else []
    if len(chaps) >= 3:
        lines += [f"{ts(t)} {name}" for t, name in chaps]
    else:
        lines += ["(fewer than 3 chapters of 10 s or more: YouTube will not show chapters)"]
    if hashtags:
        lines += ["", " ".join(h if h.startswith("#") else f"#{h}" for h in hashtags[:3])]
    lines += ["```", ""]

    if tags:
        lines += ["## Tags", "", ", ".join(tags), f"({len(', '.join(tags))} / 500 chars)", ""]

    shorts = yt.get("shorts") or {}
    lines += ["## Shorts (9:16 cut)", "",
              f"Title: {shorts.get('title') or titles[0][:90]} #Shorts",
              "", shorts.get("description", "Full episode on the channel."), ""]

    if yt.get("pinnedComment"):
        lines += ["## Pinned comment", "", yt["pinnedComment"], ""]

    lines += ["## Thumbnail brief", "",
              f"- Headline: {thumb.get('headline', title)}",
              f"- Accent word: {thumb.get('accentWord', '(none)')}",
              f"- Kicker: {thumb.get('kicker', '(none)')}",
              "- Rendered: thumb-16x9.png (1280x720)", ""]

    bgm = tl.get("bgm")
    lines += ["## Credits", ""]
    if bgm and bgm != "none" and (BGM_DIR / bgm).is_file():
        lines.append(f"- Music: {bgm} (Mixkit Stock Music Free License, see assets/audio/ATTRIBUTION.md)")
    lines += ["- Lip sync: Rhubarb Lip Sync (MIT)", "- Fonts: Inter, IBM Plex Mono (SIL OFL)", ""]

    lines += ["## Scene timeline", "", "| # | start | end | type | chapter | id |", "|---|---|---|---|---|---|"]
    for i, sc in enumerate(tl["scenes"]):
        lines.append(f"| {i + 1} | {ts(sc['start'])} | {ts(sc['end'])} | {sc['type']} | {sc.get('chapter') or ''} | {sc['id']} |")

    (out / "metadata.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    log(f"metadata: {len(titles)} titles, {len(chaps)} chapters -> {out / 'metadata.md'}")


if __name__ == "__main__":
    main()
