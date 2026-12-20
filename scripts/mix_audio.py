#!/usr/bin/env python3
"""Final audio pass: loop a BGM bed under the rendered video, duck it with
sidechaincompress whenever the voice (or SFX) is present, then normalize the
mix to -14 LUFS integrated with two-pass loudnorm. Video is stream-copied.

Usage:
  python scripts/mix_audio.py --video out/video-16x9.mp4 --out out/final-16x9.mp4 \
      [--bgm assets/audio/bgm/tonight-hiphop.mp3] [--bgm-volume 0.22] [--lufs -14]
  --bgm none  skips the bed and only normalizes.
"""
from __future__ import annotations

import argparse
import json
import re
import tempfile
from pathlib import Path

from vmcommon import BGM_DIR, die, has_audio_stream, log, need, probe_seconds, run

TRUE_PEAK = -2.0  # AAC adds inter-sample peaks; leave headroom
LRA = 11


def loudnorm_measure(src: Path, lufs: float) -> dict:
    res = run([need("ffmpeg"), "-hide_banner", "-nostats", "-i", src,
               "-af", f"loudnorm=I={lufs}:TP={TRUE_PEAK}:LRA={LRA}:print_format=json", "-f", "null", "-"],
              capture=True)
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", res.stderr, re.S)
    if not m:
        die("could not parse loudnorm measurement")
    return json.loads(m.group(0))


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--video", type=Path, required=True)
    ap.add_argument("--out", type=Path, required=True)
    ap.add_argument("--bgm", default=str(BGM_DIR / "tonight-hiphop.mp3"))
    ap.add_argument("--bgm-volume", type=float, default=0.22, help="bed level before ducking (linear)")
    ap.add_argument("--duck-ratio", type=float, default=10.0)
    ap.add_argument("--duck-threshold", type=float, default=0.02)
    ap.add_argument("--lufs", type=float, default=-14.0)
    args = ap.parse_args()

    ffmpeg = need("ffmpeg")
    dur = probe_seconds(args.video)
    if dur <= 0:
        die(f"{args.video} has no duration")

    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        fg = work / "fg.wav"
        if has_audio_stream(args.video):
            run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-i", args.video,
                 "-vn", "-ac", "2", "-ar", "48000", "-c:a", "pcm_s16le", fg])
        else:
            run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi",
                 "-i", "anullsrc=r=48000:cl=stereo", "-t", f"{dur:.3f}", fg])

        mix = work / "mix.wav"
        use_bgm = args.bgm and args.bgm != "none"
        if use_bgm:
            bgm = Path(args.bgm)
            if not bgm.is_file():
                bgm = BGM_DIR / args.bgm
            if not bgm.is_file():
                die(f"BGM not found: {args.bgm}")
            fade_out = max(0.0, dur - 3.0)
            graph = (
                f"[1:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{dur:.3f},asetpts=N/SR/TB,"
                f"volume={args.bgm_volume},afade=t=in:d=1.5,afade=t=out:st={fade_out:.3f}:d=3[bed];"
                "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[fg][key];"
                f"[bed][key]sidechaincompress=threshold={args.duck_threshold}:ratio={args.duck_ratio}:"
                "attack=20:release=400:makeup=1[ducked];"
                "[fg][ducked]amix=inputs=2:duration=first:normalize=0[mix]"
            )
            run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-i", fg,
                 "-stream_loop", "-1", "-i", bgm, "-filter_complex", graph, "-map", "[mix]",
                 "-t", f"{dur:.3f}", "-c:a", "pcm_f32le", mix])
            log(f"bed: {bgm.name} at {args.bgm_volume}, ducked {args.duck_ratio}:1 under the voice")
        else:
            mix = fg

        m = loudnorm_measure(mix, args.lufs)
        norm = work / "norm.wav"
        af = (
            f"loudnorm=I={args.lufs}:TP={TRUE_PEAK}:LRA={LRA}:"
            f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
            f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,"
            "aresample=48000"
        )
        run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-i", mix, "-af", af, "-c:a", "pcm_s16le", norm])

        args.out.parent.mkdir(parents=True, exist_ok=True)
        run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-i", args.video, "-i", norm,
             "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
             "-movflags", "+faststart", "-shortest", args.out])

    final = loudnorm_measure(args.out, args.lufs)
    log(f"final: {args.out} integrated {final['input_i']} LUFS, true peak {final['input_tp']} dBTP")


if __name__ == "__main__":
    main()
