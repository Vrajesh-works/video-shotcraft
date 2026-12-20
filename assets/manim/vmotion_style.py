"""House style for Manim scenes (mirrors /STYLE.md and studio/src/style/tokens.ts).

    from manim import *
    from vmotion_style import *   # palette, fonts, background

Clips render at 1920x1080 / 30 fps and are embedded full-stage by Remotion, so
use the page colour as background and keep one signal-coloured protagonist.
"""
from manim import config

PAGE = "#EAE9E5"
PAPER = "#FFFFFF"
INK = "#111111"
GREY = "#8A8984"
RULE = "#C9C7C1"
SIGNAL = "#E30613"

FONT = "Inter"  # falls back to the system sans if Inter is not installed
MONO = "IBM Plex Mono"

config.background_color = PAGE

__all__ = ["PAGE", "PAPER", "INK", "GREY", "RULE", "SIGNAL", "FONT", "MONO"]
