---
name: speed-ramp-freeze
summary: A rhythm technique of non-linear frame-number remapping: freeze-and-annotate (flow -> freeze circle-and-mark -> unfreeze).
use_when: Within a card flow / long lateral pan, "stopping to let people see" one key point; teaching explanation, review contexts
duration: freeze-and-annotate whole piece 158f (~5.3s, freeze segment 67f >=45f)
energy: Medium-high (the speed contrast itself is the energy beat)
---

## Intent
A constant-speed flow reads as a PPT (R2), and a fast flow throughout leaves viewers unable to catch the key point (R3). Freeze-and-annotate
simply stops within a single motion: a marker circles the key point and then it moves on. The technical root is a frame-number remap (slope = rate),
and the semantics are "stop the class and mark the key point".

## Motion core
- The source animation is constant speed, and the output frame is non-linearly remapped to the source frame (slope = rate): flow segment slope 1 (26px/source frame) ->
  freeze segment slope 0 -> unfreeze segment smootherstep; **blur is linked to the rate**: directional
  blur given by the actual speed after the remap (Polish SpeedBlur, no filter attached for |v|<8px/f), and the freeze segment is rendered bare; CameraMotionBlur multi-sampling
  tints the page texture, so this card does not use it
- The freeze segment slope =0 (an instant switch with no ease-in, since the freeze must be crisp); the freeze frame gives the signal of "pause pressed":
  a shutter white flash for 3f, viewfinder frame corners popping in across the whole frame, the timecode going from LIVE running to PAUSED and stopping;
  an accent-color marker superellipse circling the target in one stroke with a 10f outline (stroke-dashoffset, 1.08 turns, the stroke end not closed) +
  an arrow shaft 6f + an arrowhead 3f making the point, with feTurbulence (scale~6) giving hand-drawn jitter, followed by one line of 68px bold annotation +
  a hand-drawn underline + signature; the unfreeze segment smootherstep (ease-in start) takes 22f to move through one card,
  the average slope >1 compensating for the duration, the ink fades out over 8f, but a comment pin is left on the target card's corner and leaves with the card
- The target card is aligned at screen center and "picked up" (raised + enlarged 3-5% + deeper shadow), while the other cards dim / desaturate;
  at a card width of 600px the 2x card texture is downsampled, so whichever you pick is sharp (the object being stared at / circled must be sharp and centered)

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Freeze duration | >=45f | Shorter and the gaze does not hold (R3: slow rather than fast) |
| Unfreeze compensation | smootherstep 22f to move through one card (average slope >1) | An unfreeze that is too slow drags the whole piece; without compensation the time eaten by the freeze reads as dead air |
| Circling stroke | 10f to finish drawing + jitter scale 6 | Too slow looks like a loading animation; without jitter it looks like a mechanical annotation |
| Pause signal | shutter white flash 3f + viewfinder corners + timecode PAUSED | Without a signal viewers cannot tell a "freeze" from a "stutter" |

## Known pitfalls
- SFX are pinned to **output frames**, not source frames (the on-screen action happens on the output timeline);
  foley slot: the freeze gets a marker scratching sound (S4), which was not provided when this card was promoted and should be added in production
- At most 2 freeze-and-annotate per 30s piece (restraint principle)
- The parameters were promoted after tuning on placeholder assets and are not a production final, so re-verify after the first production use

## Reference implementation
demos/rhythm/speed-ramp-freeze/
(FreezeAnnotateReal.tsx)
