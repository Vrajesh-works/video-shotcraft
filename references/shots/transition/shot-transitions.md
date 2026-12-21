---
name: shot-transitions
summary: Three camera handoff styles: push-in white flash, whip-pan (hard-brake version), mask-wipe portal (depth version), chosen by energy drop and seam semantics
use_when: Anywhere two shots connect (a technique card; after the shots are laid out in the storyboard stage, pick one style for each seam)
duration: n/a (technique card; the frames each style takes are in the parameter table, carved from the adjacent shots' budgets)
energy: n/a (technique card, takes no energy slot)
---

## Intent
The shot cards in the library only govern their own entrances and endings, and "how
shots connect" has had no vocabulary. A bare cut at a seam leaks away in one go the
cinematic feel built up shot by shot. Release videos acknowledged as excellent (Linear
Releases/Agent, reverse-engineered from extracted frames on 2026-07-11) have not one
bare cut anywhere: a scene change relies on depth travel, on focus relay, or on a black
title card building up charge. This card collects three styles: a white flash covers the
cut, a whip-pan borrows blurred frames to change scene, and a portal click-through enters
the detail world.

## Three-style selection

| Style | Approach | Seam it suits |
|----|------|----------|
| A push-in white flash (flash-cut) | The previous shot's camera pushes in, and the cut point straddles a layer of white flash that covers the page change | Interaction punch-through, page -> page at similar energy (already in the library, folded in) |
| B whip-pan (hard-brake version) | The camera whips sideways to the next scene in one beat, the mid segment's motion blur smears to unrecognizability and the scene change borrows the blurred frames; hard brake before the landing, long tail sliding in | A run of fast-tempo feature segments (the light version for high energy -> high energy); the landing is a shot where "the content must be read" |
| C mask-wipe portal (depth version) | A real element on the page (a card) scales up into a full-screen window and the new scene grows inside the window and takes over | Semantic seam: feature overview -> that feature's detail ("click open this card and enter its world") |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A flash-cut | `assets/lib/FlashCut.tsx`, from = cut point - 5, 5f each side | See the type-and-filter card for usage; the white flash only covers a hard cut and is not used as decorative lighting (Q4) |
| B whip-pan hard-brake | Start hold >=20f -> first 70% of the travel in 30% of the time (blur segment, peak ~300px/f) -> last 30% of the travel eased out with a long tail ~48f sliding in to land; integrate the displacement from one continuous speed curve (3f ramp-up + exponential decay), and do not apply ease-out to each segment separately (the speed would jump a second time at the seams); apply directional motion blur by instantaneous speed (`SpeedBlur` in `_fixtures/Polish`, sd ~ 0.085 x speed, capped at 64px), active only in the whip segment; the reference implementation connects the same displacement curve to a mechanical roller index counter (Nº 02 -> 09) and to a ruler that travels with the corridor + a fixed playhead, and after landing the target card lifts to 1.2x readable | Suited to landings that are shots where "the content must be read": the long tail gives the viewer's eye a slope to catch up on; a long tail >60f steals the next shot's entrance, so prefer short to long; set the span for "peak speed >=300px/f", and if insufficient the blur is not thick enough and exposes the scene change; the two scenes are joined on the same horizontal line (page space at the same y); CameraMotionBlur sub-frame stacking at 8bit tints the whole clip yellow and the trails come out as frame-by-frame echoes, so do not use it for whip-pans over bright UI |
| C portal-wipe depth version | The target card first floats up as anticipation (-10px, 1.03x, neighboring cards dim) -> window enlarges over 40f with bezier(0.7,0,0.3,1), slow then fast, and the new scene inside the window grows from ~0.42 back to 1 through reverse-compensating scale (the same t as the window geometry); the card face fades out within the first ~28% of the travel (opacity 1-t*3.6; any slower and it gets stretched into a full-screen giant-type afterimage); **only 2 layers** of parallax inside the window (far panel coefficient 0.08 + near 2 cards 0.3, no blur), an 8f soft stop after the portal completes -> still >=30f to read the new scene clearly; the world inside the window is best the opened card's cover "growing up" (reference implementation: the vmotion Workspace "Premiere Forecast" project card's cobalt-blue waveform cover -> a view-count forecast world with the same waveform landscape + glass panel + 2 floating metric cards, the curve drawn with t) | Window geometry and the scene inside must be driven in sync, and out of sync reads as a glitch; layer count / spread is the crux of readability: the 3 layers + 0.85 spread + blur version was rejected and passed once converged; it must truly stop after passing through, and parallax that keeps drifting steals the next shot's reading |

## Known pitfalls
- Mark the transition style on each seam already at the storyboard table stage (write it
  into the "key motion" column); adding it only at the per-shot stage amounts to shifting
  frames across the whole line. The frames a transition takes are carved from the
  adjacent shots' budgets, the same rule as the hold budget (R3)
- Transitions do not stack: one seam uses one style; adding a flash white on top of the
  whip-pan's blur segment or midway through a portal reads as a glitch
- The B/C style parameters were tuned on placeholder assets + verified on real assets,
  not user production rulings. They are single-instance rulings, and when in conflict
  with a ruling, the ruling takes priority
- The new scene inside the C-style window should semantically be the "detail world" of
  the element that was opened (in production, connect a real detail page screenshot).
  Stuffing an unrelated scene into the window breaks the semantics and degrades into a
  flashy wipe; the enlarged element uses a high-resolution texture (Q2, close-up
  throughout)
- The C depth-version parameters are a tuning starting point from hand-built placeholder
  UI (vmotion Workspace / view-count forecast world), not verified against real
  screenshots; reference implementation demos/transition/shot-transitions/PortalWipeV2.tsx

## Reference implementation
Style A: template/src/aifl/Main.tsx flash-cut layer (component `assets/lib/FlashCut.tsx`);
Style B (whip-pan hard-brake version): demos/transition/shot-transitions/WhipBrakeReal.tsx;
Style C (mask-wipe portal depth version): demos/transition/shot-transitions/PortalWipeV2.tsx.
