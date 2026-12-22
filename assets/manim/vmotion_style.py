"""House style for Manim scenes (mirrors /STYLE.md and studio/src/style/tokens.ts).

    from manim import *
    from vmotion_style import *   # palette, fonts, background

Clips render at 1920x1080 / 30 fps and are embedded full-stage by Remotion, so
use the page colour as background and keep one signal-coloured protagonist.
"""
from manim import config

PAGE = "#07090D"
PAPER = "#11151C"
INK = "#EEF2F8"
GREY = "#8A93A3"
RULE = "#1C222C"
SIGNAL = "#B7F34A"

FONT = "Inter"  # falls back to the system sans if Inter is not installed
MONO = "JetBrains Mono"

config.background_color = PAGE

__all__ = ["PAGE", "PAPER", "INK", "GREY", "RULE", "SIGNAL", "FONT", "MONO"]
