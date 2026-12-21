---
name: light-play-moves
summary: two light-effect forms: spotlight-sweep (a spotlight sweeping across text) and sheen (a single-point sheen sweep)
Use for: treating light as another kind of brushstroke (sweep / wipe): a dark-field title reveal (A), crowning a hero card (B)
duration: A 170f ~5.7s / B 150f ~5s
energy: A medium / B low
tags: typography
---

## Intent
"Light" in the library has only ever had one point-shot technique, spotlight-hero-card; these two forms make light a system, two brushstrokes with two jobs: A is a **sweep**: a title that is almost invisible in the dark field is swept bright by a swinging conical light, lighting up wherever the light goes; the difference from spotlight-hero-card is that one hits a card and this one sweeps text; B is a **wipe**: a 45 degree highlight band sweeps once, slowly, across a deep-ink hero card, clipped by the rounded corners, a silent coronation.
All on dark bases or dark heroes: **brightening is invisible on a white base** (precedent) is the foundation of this whole card.

## Choosing between the two forms
| Form | Method | Use for |
|----|------|------|
| A spotlight-sweep | Two layers of the same text: the dark version stays on at 0.07, the bright version's radial mask follows the light spot, a pendulum-style follow spot swings two and a half passes and damps to a stop at the center, the iris opens to full brightness and freezes (demo title "Craft the shot.", closing on the vmotion wordmark) | Opening with a dark-field big-title reveal |
| B sheen-sweep | A deep-ink card (demo: a titanium black metal card with the vmotion single-color mark and wordmark etched in) turns toward the light source while a 115 degree highlight band sweeps once, clipped by overflow hidden rounded corners | One coronation during the still stretch of a hero card |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A contrast | dark version 0.07 vs full bright 1.0; the demo is warm white #f8efe2 serif text against a burgundy-black velvet curtain (#1a0a0d -> #070203), with the curtain itself lit only inside the light spot | The contrast is the whole of this form; with the dark version above 0.15 there is no "lighting up" |
| A light spot | ellipse 360px (hard core + long soft edge), pendulum: x = 960+600·sin θ·env, θ starting from −π/2 (far left), period 50f, running 2.25 periods to f121; y follows a concave arc (lowest at the center, 44px); env smooth-decays to 0 after the first back-and-forth, and x and velocity both reach zero at f121 (a pure sin would brake hard at the center where it is fastest); at turn-on a tungsten filament warm-up flickers twice over 4-10f | f121-141 the iris opens 360 -> 1080px to full brightness (out-cubic), and the light cone linearly settles into a soft top light (precedent: decouple diffusion / dissipation) |
| B highlight band | width 2x the card width, 115 degree gradient: wide soft light 0.14 + narrow bright core 0.5 (warm white, screen), swept once with swift over 58-90f; during the same segment the card rotateY 21 degrees -> 14 degrees (turning toward the light source = the physical motivation for the sheen); the brushed texture under the band and the bright duplicate of the etched text are revealed by the same mask | A 0.5 core is loud enough on titanium black without smearing; two-way clamp + conditional mounting guarantee a single sweep |
| Removing the cover | the sheen (B) is mounted conditionally and unmounted once it has swept; A's light cone settles into a permanent soft top light | A layer left at opacity 0 is still composited every frame: unmount unused light-effect layers outright |
| Ending | A ~30f / B ~55f hold; the hold keeps only very slow motion (A dust and top-light breathing, B the card rotateY turning another 1.5 degrees) | No handheld shake (Q3) |

## Known pitfalls
- The demo was tuned on grayscale / placeholder material: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- **At most 2 light effects in total per video**: light loses its value fastest, and flashing on every card is a cheap template
- Form B passed on a high-standard retry: the old rejection (2026-07-13 precedent) was because the implementation at the time looked bad, not because the path was infeasible; the four constraints = a single point + the hero + rounded-corner clipping + sweeping only once, and violating any one of them returns it to the rejected zone
- A dark base is the foundation: both forms depend entirely on a dark base / dark hero, and for light effects on a white base skip this card
- A and spotlight-hero-card are either-or within one video, both being a "spotlight" vocabulary

## Reference implementation
demos/effects/light-play-moves/
(SheenSweepRetry.tsx / SpotlightSweepReveal.tsx)
