---
name: crash-zoom-punch
summary: one fast push from the wide shot into a close-up of the target (6f), with a choice of two landings: overshoot and settle (elastic) or hard stop with screen shake (weight)
Use for: the "name it" shot in a feature section, pressing the viewer's eyes onto a target card/module in one beat; use the hard stop for emphasis
duration: about 0.5s of action plus holds before and after (action 6-11f, front hold >=30f to establish the wide shot, back hold >=45f to read the close-up)
energy: high (an instant impact, not sustained high energy)
tags: effects
---

## Intent
A slow push-in (spotlight-hero-card) says "please look"; a fast push says "look at THIS!": within one beat it slams from the wide shot to the close-up and the viewer's eyes have no choice. The landing comes in two textures: the bounce is elastic ("look at this"), the hard stop with shake is weight ("that's the one"). Pick by emphasis level.

## Motion core
- zoom ramps up in 6f with ease-in (for example 1 -> 2.6), with cx/cy converging on the target center with ease-in in sync
- Bounce version: after zoom overshoots, it settles back 3-6% over 5f (2.6 -> 2.45)
- Hard-stop version: from the landing frame the camera shakes at high frequency with exponential decay (amp 14px, tau about 1.8f, fully dry in 6f), no bounce
- Motion blur **covers only the fast push** (the hard-stop shake segment stays sharp while shaking): the demo uses a hand-written time sampling (shutter about 200 degrees, sub-frames stacked at equal weight with per-layer opacity 1/(i+1), the sub-frame count adapted to this frame's displacement, capped at 40), and sampling is set so the "echo spacing is at most one character height" (round A precedent); `<CameraMotionBlur>` also works, but its semi-transparent overlays make the base color go gray-yellow on near-static frames. The small text on the CrashZoomReal page is only about 14px, so echo spacing is pressed to at most 6px (cap 44 layers), and on high-speed frames each layer also gets at most 4px of micro-blur according to spacing, smearing the discrete echoes into a continuous trail
- 6-8f before the fast push, a wind-up pull-back of about 3-4% (back off first, then charge), and the wide-shot hold gets a very slow creep of about 2-3%
- Staging of the bounce demo (CrashZoomReal): a browser window on a warm black ember stage (tilted back 11 degrees, orange backlight + floor reflection); before the push, four orange corner marks close in from 150px outside to lock on the target card (naming it inside the wide shot first), and the push, on the same curve, straightens the tilt; the landing frame gets a warm exposure flash (exponential decay about 8f), the surroundings dim 86% and the target card gets a rim light; once the bounce settles the camera glides left 320px to make room for the card on the left, a group of large readouts (232px numerals + captions) lands in the right column, and the last frame is a complete poster
- Staging of the hard-stop demo (CrashImpactReal): a lime dark field "tactical HUD", with the real page cropped to a head-on monitor screen and a faint grid across the stage; a fluorescent viewfinder scans and jumps across the wide shot (card1 -> card5 -> card4, 8f snappy each), tightens and locks over 28f and shows a LOCK label before the fast push (0.76 -> 2.35, sub-frame spacing at most 8px, cap 36); the landing frame is the "impact frame": outside the card 1f of fluorescent -> 1f of afterglow -> near black (the only whole-frame impact in the video), and two fluorescent shockwave rings expand from the card edge; the card does not float or glow (it is slammed solid). After the shake settles a scanline sweeps the card face once, the two HUD readout columns left and right (TARGET / OWNER / STATE and a 250px monospaced "P0") land staggered, and the 126f tail holds 42f

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Push duration | 6f (4-8f) | Over 10f reads as an ordinary push-in and the impact is gone |
| Target zoom | 2.4-2.8 | The end composition is set by the target card taking 60-75% of the frame |
| Bounce amplitude | 3-6% of zoom | Too large reads as a spring toy |
| Shake envelope | 14px·e^(-t/1.8) | The amplitude must clear the threshold of the eye (perceptibility precedent); over 20px reads as a glitch |

## Known pitfalls
- The end point must be a high-resolution texture slot (card4-hires class): after the push the whole shot is a close-up of it, and a low-resolution screenshot makes the text blurry (Q2); first process the end point with Q2's high-resolution rasterization technique
- Do not mix the two versions: a shake after a bounce reads as a mistake; at most 2 fast pushes per video (in the spirit of P4 technique de-duplication)
- Parameters were tuned on placeholder material and promoted, not final from real use; re-verify after the first real use

## Reference implementation
demos/camera/crash-zoom-punch/
(CrashImpactReal.tsx / CrashZoomReal.tsx)
