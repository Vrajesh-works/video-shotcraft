#!/usr/bin/env python3
"""Measure the cleaned voiceover (and the BGM bed) with librosa.

Writes episodes/<slug>/out/audio-map.json:
  duration          seconds
  speech            [[start, end], ...] voiced spans
  pauses            [{start, end, dur}, ...] gaps >= --min-pause (cut points)
  onsets            stressed-syllable times (good for punch-ins)
  energy, energyHz  0..1 loudness envelope (drives avatar nods)
  voiceTempo        speech rhythm estimate in BPM
  bgm               {file, bpm, t0, period, beats[]} from a least-squares grid fit
                    (method from references/music-beat-sync.md)

Usage: python scripts/analyze_audio.py episodes/<slug> [--bgm assets/audio/bgm/x.mp3]
"""
from __future__ import annotations

import argparse
from pathlib import Path

import librosa
import numpy as np

from vmcommon import BGM_DIR, die, episode_dir, log, out_dir, read_json, write_json

SR = 22050
HOP = 512
ENERGY_HZ = 10


def analyze_voice(path: Path, top_db: float, min_pause: float) -> dict:
    y, sr = librosa.load(path, sr=SR, mono=True)
    duration = len(y) / sr

    if top_db <= 0:
        # Adaptive: put the speech/silence line a third of the way from the
        # noise floor to the speech level, expressed as dB below the peak.
        db = librosa.amplitude_to_db(librosa.feature.rms(y=y, frame_length=2048, hop_length=HOP)[0], ref=np.max)
        floor, speech = np.percentile(db, 10), np.percentile(db, 90)
        top_db = float(np.clip(-(floor + (speech - floor) / 3), 15.0, 60.0))
    spans = librosa.effects.split(y, top_db=top_db, frame_length=2048, hop_length=HOP)
    speech = [[round(s / sr, 3), round(e / sr, 3)] for s, e in spans]
    pauses = []
    prev_end = 0.0
    for s, e in speech:
        if s - prev_end >= min_pause:
            pauses.append({"start": round(prev_end, 3), "end": round(s, 3), "dur": round(s - prev_end, 3)})
        prev_end = e
    if duration - prev_end >= min_pause:
        pauses.append({"start": round(prev_end, 3), "end": round(duration, 3), "dur": round(duration - prev_end, 3)})

    rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=HOP)[0]
    ref = float(np.percentile(rms, 95)) or 1.0
    env = np.clip(rms / ref, 0, 1)
    t_frames = librosa.frames_to_time(np.arange(len(env)), sr=sr, hop_length=HOP)
    t_grid = np.arange(0, duration, 1 / ENERGY_HZ)
    energy = np.interp(t_grid, t_frames, env)

    onset_env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=HOP)
    onsets = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, hop_length=HOP, units="time", backtrack=True)
    tempo, _ = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr, hop_length=HOP)

    return {
        "duration": round(duration, 3),
        "speech": speech,
        "pauses": pauses,
        "onsets": [round(float(t), 3) for t in onsets],
        "energy": [round(float(v), 3) for v in energy],
        "energyHz": ENERGY_HZ,
        "voiceTempo": round(float(np.atleast_1d(tempo)[0]), 1),
    }


def analyze_bgm(path: Path, until: float) -> dict:
    y, sr = librosa.load(path, sr=SR, mono=True)
    _, beats = librosa.beat.beat_track(y=y, sr=sr, tightness=400, units="time")
    if len(beats) < 4:
        return {"file": path.name, "bpm": None, "beats": []}
    i = np.arange(len(beats))
    A = np.vstack([i, np.ones_like(i)]).T
    (period, t0), *_ = np.linalg.lstsq(A, beats, rcond=None)
    # The bed loops in mix_audio.py; the grid is only exact for the first pass,
    # which covers most episodes. Beyond the track length it is a guide.
    grid = [round(float(t), 3) for t in np.arange(t0, until, period)]
    resid = float(np.abs(beats - (t0 + i * period)).max())
    return {
        "file": path.name,
        "bpm": round(60.0 / float(period), 2),
        "t0": round(float(t0), 4),
        "period": round(float(period), 5),
        "residualMs": round(resid * 1000, 1),
        "beats": grid,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episode")
    ap.add_argument("--voice", type=Path, help="default: out/voice.clean.wav")
    ap.add_argument("--bgm", type=Path, help="default: storyboard bgm.track")
    ap.add_argument("--top-db", type=float, default=0.0, help="silence = this many dB below peak; 0 = adaptive")
    ap.add_argument("--min-pause", type=float, default=0.25)
    args = ap.parse_args()

    ep = episode_dir(args.episode)
    out = out_dir(ep)
    voice = args.voice or out / "voice.clean.wav"
    if not voice.is_file():
        die(f"{voice} not found; run polish_voice.py first")

    data = analyze_voice(voice, args.top_db, args.min_pause)

    bgm = args.bgm
    if bgm is None:
        sb = read_json(ep / "storyboard.json", {}) or {}
        track = (sb.get("bgm") or {}).get("track") if isinstance(sb.get("bgm"), dict) else None
        if track and track != "none":
            bgm = BGM_DIR / track
    if bgm and bgm.is_file():
        data["bgm"] = analyze_bgm(bgm, data["duration"])

    write_json(out / "audio-map.json", data, indent=None)
    log(
        f"audio-map: {data['duration']}s, {len(data['pauses'])} pauses, {len(data['onsets'])} onsets"
        + (f", bgm {data['bgm']['bpm']} BPM" if "bgm" in data else "")
    )


if __name__ == "__main__":
    main()
