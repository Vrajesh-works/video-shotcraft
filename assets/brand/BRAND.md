# Vmotion brand

## Name

**Vmotion**, written `vmotion` (all lowercase) in the wordmark and `Vmotion` in sentences.
Repository: `vmotion-studio`.

## Mark

A "V" built from two bars, with a signal-red triangle in its counter.
Files: `logo-mark.svg` (light backgrounds), `logo-mark-reverse.svg` (dark
backgrounds), `logo-lockup.svg` and `logo-lockup-reverse.svg` (mark plus wordmark).
In code use `VmotionMark` and `VmotionWordmark` from `demos/_fixtures/Brand.tsx`.

Rules:
- Never rotate, skew, glow, stroke, add a shadow or fill with a gradient.
- Signal red is the only accent. The V is ink or paper, nothing else.
- Keep clear space of at least a quarter of the mark's height on every side.

## Colors

| Token | Hex | Use |
|---|---|---|
| Page | `#EAE9E5` | backgrounds, the V on dark |
| Paper | `#FFFFFF` | cards and panels |
| Ink | `#111111` | the V on light, all text |
| Grey | `#8A8984` | secondary text |
| Signal | `#E30613` | the triangle, the one red thing per frame |

The logo keeps its own red triangle. The episode look (`/STYLE.md`, `studio/src/style/tokens.ts`, `assets/manim/vmotion_style.py`) uses the dark keynote palette with a lime accent, so use the logo on its own end card or channel art, not inside episode frames.

## Type

Inter (400, 500, 700, 800) for everything, IBM Plex Mono for labels and notes.
Both are SIL OFL.

## Voice

Plain, direct and specific. Short sentences. Say what the thing does.

Tagline: **Draw the idea. Cut to the point.**
