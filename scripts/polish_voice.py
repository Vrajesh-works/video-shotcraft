#!/usr/bin/env python3
"""Turn a raw phone/desk recording into a clean, even voiceover.

Chain (every step is deterministic and runs headless on ubuntu-latest):
  1. FFmpeg     -> 48 kHz mono 16-bit WAV (DeepFilterNet's native rate)
  2. deep-filter -> neural noise suppression (DeepFilterNet v0.5.6 binary)
  3. pedalboard -> HighpassFilter, Compressor, Limiter (after RMS levelling)
  4. FFmpeg     -> gently shorten dead air (long pauses are capped, never removed)

Usage:
  python scripts/polish_voice.py episodes/<slug>
  python scripts/polish_voice.py --input raw.m4a --output clean.wav

Writes episodes/<slug>/out/voice.clean.wav by default.
"""
from __future__ import annotations

import argparse
import os
import shutil
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf
from pedalboard import Compressor, HighpassFilter, Limiter, Pedalboard

from vmcommon import die, episode_dir, find_voice, log, need, out_dir, probe_seconds, run

TARGET_RMS_DBFS = -20.0  # level into the compressor so its threshold means the same for every take


def to_48k_mono(src: Path, dst: Path) -> None:
    run([need("ffmpeg"), "-hide_banner", "-loglevel", "error", "-y", "-i", src,
         "-vn", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", dst])


def denoise(src: Path, work: Path, atten_db: float, required: bool) -> Path:
    exe = os.environ.get("DEEP_FILTER") or shutil.which("deep-filter")
    if not exe:
        if required:
            die("deep-filter binary not found (set DEEP_FILTER or add it to PATH)")
        log("WARNING: deep-filter not found, skipping noise suppression")
        return src
    outdir = work / "df"
    outdir.mkdir(exist_ok=True)
    run([exe, "--atten-lim-db", str(atten_db), "--compensate-delay", "-o", outdir, src])
    out = outdir / src.name
    if not out.is_file():
        die(f"deep-filter produced no output in {outdir}")
    return out


def polish(src: Path, dst: Path, highpass_hz: float) -> None:
    audio, sr = sf.read(src, dtype="float32", always_2d=True)
    audio = audio.T  # pedalboard wants (channels, samples)
    rms = float(np.sqrt(np.mean(np.square(audio)) + 1e-12))
    gain = 10 ** ((TARGET_RMS_DBFS - 20 * np.log10(rms)) / 20) if rms > 1e-6 else 1.0
    audio = np.clip(audio * min(gain, 30.0), -1.0, 1.0)
    board = Pedalboard([
        HighpassFilter(cutoff_frequency_hz=highpass_hz),
        Compressor(threshold_db=-24, ratio=3.0, attack_ms=6, release_ms=140),
        Limiter(threshold_db=-1.5, release_ms=120),
    ])
    out = board(audio, sr)
    sf.write(dst, out.T, sr, subtype="FLOAT")


def auto_threshold(path: Path) -> float:
    """Silence threshold from the take itself: a third of the way from the
    noise floor (10th percentile of 50 ms RMS) up to the speech level (90th)."""
    audio, sr = sf.read(path, dtype="float32", always_2d=True)
    mono = audio.mean(axis=1)
    w = max(1, int(0.05 * sr))
    n = len(mono) // w
    if n < 10:
        return -45.0
    frames = mono[: n * w].reshape(n, w)
    db = 20 * np.log10(np.sqrt(np.mean(frames**2, axis=1)) + 1e-9)
    floor, speech = np.percentile(db, 10), np.percentile(db, 90)
    thr = float(floor + (speech - floor) / 3)
    return float(np.clip(thr, -60.0, -30.0))


def trim_dead_air(src: Path, dst: Path, max_pause: float, threshold_db: float) -> None:
    # silenceremove keeps roughly stop_duration + stop_silence of each long
    # pause, so splitting the cap in two shortens every pause longer than
    # max_pause to about max_pause and leaves shorter ones untouched.
    half = max_pause / 2
    af = (
        f"silenceremove=start_periods=1:start_threshold={threshold_db}dB:start_silence=0.25:"
        f"stop_periods=-1:stop_duration={half:.3f}:stop_threshold={threshold_db}dB:"
        f"stop_silence={half:.3f}:detection=rms,"
        "apad=pad_dur=0.6"  # breathing room at the end for the outro
    )
    run([need("ffmpeg"), "-hide_banner", "-loglevel", "error", "-y", "-i", src,
         "-af", af, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", dst])


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episode", nargs="?", help="episode folder or slug")
    ap.add_argument("--input", type=Path)
    ap.add_argument("--output", type=Path)
    ap.add_argument("--atten-lim-db", type=float, default=40.0,
                    help="max noise attenuation in dB; 100 = full, lower keeps more room tone (default 40)")
    ap.add_argument("--highpass", type=float, default=80.0)
    ap.add_argument("--max-pause", type=float, default=0.7, help="pauses longer than this are shortened to it (s)")
    ap.add_argument("--silence-db", type=float, default=None,
                    help="silence threshold in dBFS (default: measured from the take)")
    ap.add_argument("--no-trim", action="store_true")
    ap.add_argument("--require-denoise", action="store_true", help="fail if deep-filter is missing (CI)")
    args = ap.parse_args()

    if args.input:
        src, dst = args.input, args.output or args.input.with_name("voice.clean.wav")
    elif args.episode:
        ep = episode_dir(args.episode)
        src, dst = find_voice(ep), out_dir(ep) / "voice.clean.wav"
    else:
        ap.error("give an episode folder or --input")
        return

    before = probe_seconds(src)
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        stage1 = work / "voice48k.wav"
        to_48k_mono(src, stage1)
        stage2 = denoise(stage1, work, args.atten_lim_db, args.require_denoise)
        stage3 = work / "polished.wav"
        polish(stage2, stage3, args.highpass)
        if args.no_trim:
            run([need("ffmpeg"), "-hide_banner", "-loglevel", "error", "-y", "-i", stage3,
                 "-c:a", "pcm_s16le", dst])
        else:
            thr = args.silence_db if args.silence_db is not None else auto_threshold(stage3)
            log(f"dead-air threshold: {thr:.1f} dBFS")
            trim_dead_air(stage3, dst, args.max_pause, thr)

    after = probe_seconds(dst)
    log(f"voice: {before:.2f}s -> {after:.2f}s ({before - after:+.2f}s dead air removed) -> {dst}")


if __name__ == "__main__":
    main()
