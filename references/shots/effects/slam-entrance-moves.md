---
name: slam-entrance-moves
summary: three high-energy slam-in forms: kanada-perspective-snap (Kanada perspective hard stop), score-slam (scoreboard slam), impact-burst-kit (landing-point impact kit that ripples to neighboring cards)
Use for: a heavy-punch entrance for hero cards / KPI cards; impact-feedback handles the feedback after landing, while this card handles an entrance that is itself the impact
energy: high
duration: single-form action segment 6-22f + impact aftershock ~16f + hold >=45f (demo: A 120f / B 135f / C 140f)
tags: ui-entrance
---

## Intent
The ceiling on the force of the library's entrance vocabulary has always been deck-deal-flyin's "dealing cards": fast but not heavy. This card fills in the "slam" tier, in three flavors: A is a sense of direction: the card whips in against the lens with fisheye-grade exaggerated perspective and "pops" flat, the dashing style of the anime Kanada school; B is a sense of weight: a KPI card slams down from 2.6 times its size in front of the lens, with the ring + dust + screen shake trio detonating on the same frame, the weight of a sports scoreboard popup; C is a sense of transmission: on top of B's trio, when the shock wave front sweeps the neighboring cards on the left and right it visibly pushes them away and they bounce back, "this blow shook the neighbors": one thing that explains the magnitude of the force. Choose by narrative need: use A to tell the viewer "it's coming", B for "it's heavy", C for "it shook the whole room".

## Choosing among the three forms
| Form | Method | Use for |
|----|------|------|
| A kanada-perspective-snap | perspective 260 -> 1800px + rotate3d 62 degrees -> 0 + scale 1.8 -> 1 whipping in over 18f (the pose settles later than the displacement), the last 5f overshoot +6 degrees and spring flat + speed lines, the long slanted shadow straightening | A single card's dashing debut; a tone leaning anime/light |
| B score-slam | The card slams down from scale 2.6/rotate 5 degrees in front of the lens over six frames with ease-in(quad); on the landing frame a shock ring + debris sparks + screen shake + white flash on the same frame, and the score digits land a second time 3/6f later | Heavy-hitting KPI/score numbers debuting |
| C impact-burst-kit | The hero card slams from in front of the lens into an empty slot on the page + B's trio + the shock wave front computed precisely by radius-distance to sweep the neighbor cards' frames, the neighbors pushed out 34px + rotate ±3.5 degrees and bouncing back with damping | "The whole room shaking" when there are already neighbors on the page |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A whip-in | 18f: translateX −1350 -> 0 on EASE.snappy (hard stop), with perspective / twist / scale on a late-settling curve bezier(.62,0,.3,1) over 16f: the card rushes into place "twisting" and only flattens in the last few frames; horizontal SpeedBlur by x speed (0.2x speed, <=26px) + 7 speed lines behind it | Faster than 12f and the fisheye distortion cannot be seen, slower than 24f and it loses force; if the pose and displacement settle on the same curve at the same time, it is already flat a few frames before arriving, and only the first frame keeps the fisheye feel |
| A settling | rotateY overshoots to +6 degrees over 15-20f, from 20f a spring(damping 16) returns to 0 + 8px screen shake for 2f + 48 speed lines retreating outward over 9f + the slanted long shadow straightening; the text in the card settles 3f later (the film title's −10 degree skew straightening) | The "pop" is in the overshoot bounce, not at the end of the displacement; speed lines over 10f read as a special-effect sticker |
| B slam | 0-9f hanging in front of the lens (2.75 -> 2.6, 10px blur, semi-transparent so the background is visible) -> 9-15f ease-in(quad) slamming to 0.965 -> spring(damping 14) back to 1 | An ease-out landing is "putting down", and only ease-in is "slamming" |
| B trio | shock ring diameter 120 -> 1500px over 16f (white core 9 -> 1.5px + gold soft glow) + 14 polygonal glass / gold-foil fragments flying 280-580px (+16 sparks) + 18px screen shake with exponential decay over 5f (biased vertical) + a 2f white flash | The original proposal (720px / 10px dust / 8px shake) was imperceptible at every level, and real renders are already x1.5-2; solid black thick rings / black square dust read as "stickers" |
| B decoupling lifeline | the ring/dust "spread" uses out-cubic and "dissipation" uses linear frame time | If both use out-cubic, the front part runs too fast and it fades out just after spreading |
| C ripple frame | the front is solved backwards from the neighbor card center distance (ring radius 100 -> 1100 over 16f, a 514px distance ≈ 3f after the landing point); envelope cos(t/2)·e^(−t/8), hard-clamped to 0 at 40f; horizontal motion trail by speed at the instant of the push | If the neighbors and the hero card move on the same frame it reads as the whole page shaking, and being 3f late is "rippled" |
| C hover charge | 0-16f the hero card hangs above the empty slot: lifted 20px, scale 1.55 -> 1.6 (smooth), the contact shadow in the slot solidifying with height, then 16-22f ease-in(cubic) slamming into the slot | A dead stop in the hover reads as "stuck"; a charge amplitude above 30px becomes a different action |
| Depth of field | when B/C are close to the lens (large scale), blur by height (B <=10px, C <=7px), sharp on landing | A sharp element near the lens fails to read as "slamming from in front of the lens" |
| Ending | truly still for >=45f after all aftershocks return to zero | Give a heavy punch twice the usual hold (the same as the beat-cut A precedent) |

## Known pitfalls
- The demo was tuned with vmotion promotional content (A launch film premiere card / B the "Vmotion vs Keyframes" final-scene scoreboard / C the film specs page Launch film card): the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- On a light field (C) the shock ring needs a white pressure disc underneath and the ring itself in a saturated accent color; on a dark field (A/B) use a white core + a colored glow; a white ring on a light base / a black ring on a dark base is almost invisible
- All three forms carry screen shake, and within the shake family (impact-feedback) a single shot can have only one shake source; among the three forms themselves, only one can be chosen in a shot
- Strongly sound-dependent: A's "pop" and B/C's sonic booms must be pinned to the same frame (sound-design section 4.5); the silent versions of B/C's trio read as "the card twitching"
- In C the neighbor cards must first be on stage and stable for >=15f before being rippled: if a neighbor is still entering when it is pushed away, the causal chain cannot be read
- At most 2 slam-ins per video; with three or more, every one being loud equals none being loud (P4)

## Reference implementation
demos/effects/slam-entrance-moves/
(ImpactBurstKit.tsx / KanadaPerspectiveSnap.tsx / ScoreSlam.tsx)
