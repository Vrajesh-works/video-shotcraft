---
name: outro-group-photo-launch
summary: Elements from the whole piece fly in from all sides and surround the wordmark for a group photo, with a crane drop to final position + stage light + gold dust turning it into a launch-event close.
use_when: outro/brand finishing; a "family portrait" final shot for a multi-feature product
duration: about 4.8s (145f)
energy: Peak (the highest point of the whole piece)
---

## Intent
Pull back one representative element from each feature seen so far for a group photo, with the wordmark as the finale: the last thing viewers remember before leaving is "these things belong to the same product". The spec must be launch-event grade: energy pushed to the highest point of the whole piece.

## Motion core
- 9 page elements (nav / cards / content strips / search box / stats bar / document header) fly in from all four sides with rotation, directional motion blur by speed during flight, and are pressed down on landing (contact shadow tightens + 1.5% light press, no per-element glow, Q4)
- The wordmark (demo: the vmotion mark + wordmark, with the eyebrow being the brand short phrase) enters letterpress letter by letter, everyone "steps back to the back row" to make way for the lead; a rule grows out and extension lines shoot out
- Crane camera move: the group-photo layer as a whole drops with rotateX 4 deg->0 + scale, then pushes in slowly
- Launch-event atmosphere triple: an opening light band sweeps through, stage light behind the wordmark, gold dust drifting up
- The background page is blurred into depth of field

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Element fly-in | 9 element cues starting from 4, one every 3f, each flies 12f; start offset +-360-500px; render order = cue order, later arrivals stack on top | Every feature already shown needs a representative element (a Q8 self-check item); whoever is missing, viewers will notice |
| Fly-in easing | bezier(0.34,1.4,0.44,1) | A lesson named in a code comment: the old bezier(0.25,0.9,0.3,1) "never crossed 1" and has no real overshoot; for a landing bounce y1 must be >1 |
| Flight pose | during flight rot x2 -> settled rot (within +-5 deg), scale x1.12->1; directional motion blur by screen speed (0.3 x px/frame, capped at 22); on landing cue+9->16f the contact shadow tightens + 1.5% light press | Settle angles are held within +-5 deg: the group photo should be neat but not stiff |
| Back row | when the wordmark enters, at 42-50f everyone opacity -12%, saturate -8% | The supporting cast must yield when the lead enters; without yielding the wordmark cannot hold down 9 elements |
| Crane camera move | `perspective(1400px) rotateX(4deg->0) scale(1.06->1)` dropping over the first 40f, then a slow push +0.035 (in-out from 36f starting at zero speed, joining the crane with no sudden change) | The crane amplitude is just this small (4 deg) and already enough for the "drop to position" read; larger would be dizzying (conjecture) |
| Atmosphere triple | light band 2-14f (600px wide overlay peak opacity 0.12); stage light 42->50->58f 0->0.5->0.25; gold dust 20 specks 2.4-4.2px with warm halos, opacity 0.35-0.7 slight flicker + 6 foreground defocused bokeh spots, all parameters derived deterministically from index | Particle/light parameters must be derived deterministically (hard rule: renders must be reproducible); gold dust beyond 30 specks starts to look like snow (conjecture) |
| Wordmark | the demo is the vmotion mark + all-lowercase wordmark (brand font 118px): the mark presses first at 38f, letters delay=42+i·1.8, 8f, with the same letterpress; the rule grows over 58->70f, extension lines of 190px at both ends shoot out over 8f and fade over 6f; letterspacing breathes at 62-66f; the background page blurs 0->14 within 24f; sign-off hold of 30f after settling | The wordmark hold is a full 1 second after settling (R1 settled); the outro carries no narration caption to keep it clean (an exception to C1) |

## Sound
A fixed three-beat sentence: riser-cine laid into the assembly (pinned at f945 in the template piece) -> impact-deep-whoosh pinned to the wordmark stamp (f980, vol 0.55 the peak of the whole piece) -> sparkle on the rule (f1005). This is the only segment sentence pattern that has never been changed since the template piece was finalized (S2; see sound-design 4.3 for details).

## Known pitfalls
- The first draft of an ending is almost always too conservative (Q8: three levels of escalation: quiet signature -> group photo -> launch event); start drafting at the spec of "like a product launch" and give crane/stage light/particles their full due
- Structure before effects: first build the "fly in from all sides for a group photo" structure and then add atmosphere; piling on effects directly has no skeleton
- Dedupe the outro tagline against the copy under the wordmark (P4 dedupe precedent); the same sentence appears only once in the whole piece

## Reference implementation
demos/outro/outro-group-photo-launch/OutroGroupPhotoLaunch.tsx (originally template/src/aifl/live/SceneOutroLive.tsx; for the 30f sign-off hold duration see the timeline in template/src/aifl/Main.tsx)
