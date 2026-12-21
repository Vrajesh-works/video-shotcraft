---
name: overhead-camera-moves
summary: two overhead reveal forms: tilt-reveal (pitch raises upright to reveal) and overhead-tabletop-drop (a tabletop card array slides sideways, then suddenly dives in)
Use for: openings/transitions that tell the story with "pitch angle": use A to establish a single page, use B to pick one of several pages and dive in
duration: A 120f (4s) / B 140f (4.7s)
energy: A medium / B medium-high
tags: opening, transition
---

## Intent
The library has always lacked an overhead viewpoint: crane-rise is a rise by "translation + scale" (the pitch angle does not move), and space-camera form C drone-dive is a dive-and-land in one take. These two forms let **the pitch angle itself tell the story**: A is a reveal: the whole page lies flat with rotateX, the opening shows only a glowing perspective sliver along the far top edge (like the first light on a skyline), the camera "looks up" back to level, and the content rushes into view row by row, like lifting the cover off a drawing on a table; B is a choice: three page cards lie flat as a tabletop array, the overhead camera slides sideways past them in turn (a Wes Anderson tabletop), and on reaching the target page it suddenly dives in and straightens into a full screen: "look around, and choose this one". Selection: use A for a single-page opening, use B for multi-page transitions/openings.

## Choosing between the two forms
| Form | Method | Use for |
|----|------|------|
| A tilt-reveal | The whole page lies face up, hinged on the bottom edge at rotateX 86 degrees, and straightens over 40f (overshoot -2.2 degrees, then a soft return); angle/scale/hinge position/perspective/eye height share one progress | Opening establishing shot; single subject |
| B overhead-tabletop-drop | The card array lies flat at rotateX 62 degrees, the pan segment only moves translateX sideways past them, and the drop segment runs angle/scale/displacement on three channels together to dive in and land | Picking one after surveying multiple pages; usable for both transition and opening |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A pitch angle | rotateX 86 degrees (f0-20 very slow creep to 83 degrees) -> -2.2 degrees (f60, speed reaches zero) -> 0 degrees (f70), main segment EASE.swift asymmetric in-out, overshoot settles with smooth, transformOrigin 50% 100% (bottom-edge hinge) | The first version at -55 degrees was too weak: f0 still showed half a page and had no "sliver" suspense (real render precedent); a viewpoint below the page plane shows the back (the text in the sliver is upside down, real render precedent), so the viewpoint must be above the page; using out-cubic on each segment gives a sudden speed change at the seams |
| A linkage | perspective 700 -> 1500, viewpoint y from 300px above the hinge -> frame center; scale 2.5 -> 0.84 (leaving margin when settled to see the stage), hinge y 600 -> 935; the background light pool and floating dust parallax in reverse, shifting down 150px | If perspective is not linked, the initial pitch angle cannot show "only a sliver"; without background parallax it reads as the page rotating, not the camera looking up |
| A ending | camera settles at f70; area chart line draws over 38-82, end-point light glows at 80f; very slow push-in 1 -> 1.018 over 70-120 | Overshoot amplitude <=3 degrees, larger reads as a spring rather than a camera; 69f fully still is too long (a dead frame over 1s), so the hold needs a very slow push-in |
| B pan segment | 0-50f only changes translateX +760 -> -360 (smooth), angle fixed; 50-58 stop for 8f to choose (the target sheet lifts 16px off the table, its top light turns on, the other two dim to 35%) | Moving the angle in the pan segment = the two roles blur together (precedent: pan surveys, drop declares); without the choosing beat, the dive-in reads as random |
| B drop segment | 58-86f, three channels together: rotateX 62 -> -1.6 -> 0.5 -> 0 (asymmetric curve starting at zero speed + smooth return overshoot), scale 1 -> 2.04 -> 2.0 (about 5% wind-up pullback at the start), translateX -360 -> 0 | The three channels must run together; doing them one after another reads as two actions; jumping off with out-cubic straight after the pan stops is a sudden speed change |
| B card array | cards 996×560 (exact 16:9), landing at scale 2.0 exactly fills the screen head-on; transform order translateX -> rotateX -> scale | Wrong order and the pan produces an arc trajectory |
| B floor | deep graphite tabletop + hairline grid + a top-light pool / volumetric beam per sheet + printed labels under the sheets (01 SHOTS...) | Without floor references, the sideways pan does not read as "the camera is moving"; the contrast of white sheets on a dark table is the layering |
| B ending | camera lands at f94; over 98-118 a gold shot block slides into the empty slot of the storyboard on the page (one overshoot); very slow push-in 1 -> 1.012 over 94-140 | Fully still for 47f after landing is a bit dead; give the page a small action to close |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- Under large-angle perspective the cards must be backed by backfaceVisibility hidden + translateZ(4px), otherwise some frames show the back/depth glitches
- A and crane-rise-reveal are either-or within one video: both are opening reveals, and two "reveal openings" amount to no reveal
- Locking the angle in B's pan segment is the lifeline (precedent of separating the two roles): surveying is surveying, diving in is diving in; mixing the movements leaves the viewer unsure what the camera wants to do
- Both forms are "big camera moves" and are mutually exclusive in the same section as space-camera/crane-rise: a section can have only one camera operator

## Reference implementation
demos/camera/overhead-camera-moves/
(OverheadTabletopDrop.tsx / TiltReveal.tsx)
