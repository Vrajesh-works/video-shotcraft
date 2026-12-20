"""1.01^x over a year: flat for months, then it bends.

Uses Text (Pango) only, no MathTex, so it renders without a LaTeX install.
"""
from manim import Axes, Create, Dot, Scene, Text, ValueTracker, Write, always_redraw, linear, UP, RIGHT, LEFT
from vmotion_style import FONT, GREY, INK, MONO, SIGNAL


class CompoundCurve(Scene):
    def construct(self):
        axes = Axes(
            x_range=[0, 365, 50],
            y_range=[0, 40, 10],
            x_length=11,
            y_length=5.6,
            tips=False,
            axis_config={"color": INK, "stroke_width": 3, "include_numbers": False},
        ).shift(0.3 * RIGHT + 0.45 * UP)
        x_label = Text("days", font=MONO, color=GREY).scale(0.45).next_to(axes.x_axis, 0.4 * UP + RIGHT * 0.1).align_to(axes.x_axis, RIGHT)
        y_label = Text("times better", font=MONO, color=GREY).scale(0.45).next_to(axes.y_axis, UP).align_to(axes.y_axis, LEFT)
        self.play(Create(axes), Write(x_label), Write(y_label), run_time=1.2)

        day = ValueTracker(0)
        curve = always_redraw(
            lambda: axes.plot(lambda x: 1.01 ** x, x_range=[0, max(day.get_value(), 0.01)], color=INK, stroke_width=6)
        )
        dot = always_redraw(lambda: Dot(axes.c2p(day.get_value(), 1.01 ** day.get_value()), color=SIGNAL, radius=0.11))
        readout = always_redraw(
            lambda: Text(f"day {int(day.get_value()):3d}   x{1.01 ** day.get_value():5.1f}", font=MONO, color=INK)
            .scale(0.55)
            .to_corner(UP + RIGHT)
        )
        self.add(curve, dot, readout)
        self.play(day.animate.set_value(100), run_time=4, rate_func=linear)
        self.wait(0.6)
        self.play(day.animate.set_value(365), run_time=5, rate_func=linear)
        result = Text("37.8x", font=FONT, weight="BOLD", color=SIGNAL).scale(1.6).next_to(dot, LEFT, buff=0.4)
        self.play(Write(result), run_time=0.6)
        self.wait(1.5)
