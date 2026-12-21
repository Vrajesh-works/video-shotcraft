---
name: terminal-3d
summary: three terminal windows are scattered through 3D space, and the camera flies between windows with a sine pull-back mid-flight; at each window a typewriter types the command and the results slide out line by line: a spatial narrative flow of command execution
Use for: CLI/workflow demos of developer products: shoot "three commands" as a three-stop spatial journey
duration: about 8.2s (246f@30fps; three stops each holding about 2-3s + two 30f flights)
energy: medium (the flight gives motion, the typing gives rhythm, and the whole is a steady technical narrative; it closes on one bright spot, ● READY)
---

## Intent
Terminal output is naturally the anti-cinematic language of "flat scrolling". This card spatializes it: each command occupies a physical window in space, and the camera visits the windows one by one as if walking through a server room. The pull-back mid-flight lets the viewer glimpse "there are more windows", the feel of the whole workflow.

## Motion core
- Each of the three windows holds a pose (x/y/z/ry, world coordinates in px), and the camera runs the **inverse transform**: `translateZ(-pull) rotateX(tilt) rotateY(view−ry) translate3d(-x,-y,-z)`: writing the window pose table gives the camera path; each stop keeps an 8-10 degree side view angle (VIEW table), so when settled the window is not exactly head-on, which reads clearly and has volume
- Windows are laid out at real screen size (1180×620, command 52px / output 38px monospaced) and rasterized 1:1 when the camera settles, with no outer magnification, so text stays sharp (Q2)
- Two flights of 30f each (swift asymmetric in-out), with a `sin(π·u^0.85)×1250px` pull-back bump mid-flight: at the peak the picture shrinks to about 0.6, the three windows share the frame, and the viewer "glimpses the whole"; horizontal directional blur is added by camera screen speed (active only in the flight segments)
- Depth of field: each window's focus is computed from its distance to the current stop -> `blur 0-3px + brightness 0.62-1 + opacity 0.72-1`; during the pull-back the depth of field deepens overall (the defocus amount narrows with pull), so in the wide shot all three windows are recognizable as terminals
- Spatial anchors: the ground is an SVG perspective grid drawn line by line with a projection formula exactly isomorphic to the world (constant line width, no flicker); behind the focus window there is a backlight glow and under its feet a pool of accent-color reflection (both projected to the screen from the window center); behind each window stands a 560px outlined step number, which produces parallax against the window during flight
- Three typewriter elements: the command goes character by character (each character 0.75-1.65f with deterministic jitter, spaces pause an extra 0.6f), the block cursor sits right at the end of the text (steady on while typing / blinking on an 8f half cycle once done), and after typing it pauses 2f before Enter; output is terminal-style fast printing (each line 6f snappy fade-in + a 10px leftward settle, line spacing 4f), with the status slot first spinning a braille spinner for about 6f and then landing as a check mark
- The typing start points TYPE_AT `[8, 94, 184]` are all after arrival: no typing during flight, so attention does not split; the only bloom in the whole video goes to the third window's ● READY finished-piece name (Q4)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Pull-back bump | sin(π·u^0.85)×1250px | Cut it and the flight is a "pan" with no "takeoff and landing"; under 800 only two windows are visible mid-flight and the feel of the whole is lost |
| Flight / hold | flight 30f, in-station ~60-90f | The hold must fit typing ~20f + output ~20f + reading time >=14f |
| Side view angle | 8-10 degrees (VIEW table) | 0 degrees degenerates into a flat screenshot; over 18 degrees the monospaced text is squashed by perspective and unreadable (Q6) |
| Depth of field | blur <=3px, x(1−0.45) when pulled back | Too much defocus makes the whole flight a blur and the spatial relationship cannot be read |
| Typing rhythm | 0.75-1.65f per character + 0.6f per space | Constant-speed character by character reads as a machine replay; over 2.5f per character the viewer gets impatient |
| Output printing | 6f snappy, line spacing 4f | A terminal "spits" the output out; a slow slide-in (>12f) reads as a PPT |
| Window pose | x spacing ~1500px, z -220 to +260, ry ±14-28 degrees | The angle differences and front-back stagger are the source of the "spatial scatter" feel; all facing straight ahead degenerates into a flat carousel |

## Known pitfalls
- The camera is implemented as an inverse transform, so **the window transform, the world transform and the ground/backlight project() must be isomorphic in all three places**: to change poses, only edit the POSES / VIEW data; to change the camera chain, change all three places together, otherwise the ground grid and windows will "slide"
- The command/output copy is an illustrative vmotion production flow (vmotion init / render / export: build the storyboard -> render -> mix and export); when substituting a project's real commands, keep the information structure of "short commands, 3-5 lines of output"
- Cursor blinking is taken modulo the frame (8f half cycle) and is unaffected by changing the duration; keep the contrast of "steady on while typing, slow blink while idle"
- The third window's READY line pops up at ~220f, followed by at least ~24f of hold, otherwise the tail frame does not settle
- The cursor must sit right against the characters already typed: do not use opacity 0 as a placeholder for characters not yet typed (it would push the cursor out to hang in the empty space at the end of the line)
- The whole SpeedBlur stack is a full-screen SVG filter, enabled only when speed > 0 in the flight segments; the still segments have zero overhead, so do not turn it into an always-on filter

## Reference implementation
demos/camera/terminal-3d/
(Terminal3D.tsx)
