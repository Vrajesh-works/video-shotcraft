---
name: neon-frame-forerun
summary: A strongly perspective right-angled neon frame is drawn first from both ends starting at the left edge. The page inside the frame turns from dark to lit, while components and text inside drop from above in 3D with same-shaped soft shadows, staggered, finishing their landing in sync with the page lighting up. The background neon cluster (in the demo, a depth-echo tunnel of same-shaped frames) goes out in the final stretch to make way.
use_when: Giving a UI panel an "entrance ceremony" in a dark-field brand film (frame arrives first, content lands after); a feature area's first appearance; openings of neon / cyber toned segments
duration: Frame draw about 0.7s + lighting & landing about 2.7s + background extinguish wrap-up about 1s; whole segment 4-4.7s (demo 140f)
energy: medium-high (three layers of action stacked in, all serving the same entrance)
tags: effects
---

## Intent
Set the frame first, then fill the flesh: the neon wireframe is drawn from both ends like runway lights to mark out a position, announcing "something will appear here". While the page inside the frame turns from dark to lit, components drop from the air with shadows, and the viewer sees the interface being "placed" into the frame. The three layers of action (frame drawing / page lighting / component landing) must **mesh in sync**: landing progress advances in step with lighting progress and finishes slightly later, and the frame light finally merges into the panel glow. The background neon tube cluster goes out in the final stretch, handing the brightness to the protagonist to close the move.

## Motion core
- Neon frame: a strongly perspective right-angled frame, with two white-hot bright heads starting at the midpoint of the left edge and drawing up and down separately (20f, swift start, braking and colliding at the midpoint of the right edge with a flash). The tubes use four stroked layers plus glow (wide soft halo / medium halo / color core / white-hot core), with no blur filter, cheap and sharp. After formation the core line recedes to a hairline and the frame light merges into the panel rim glow.
- Page lighting: only after the frame closes does the page emerge from black (16-30f), then go from dark to lit (24-84f smooth), while a layer of cool purple dark cover recedes from the left edge to the right, reading as "the neon lights up the page".
- Component landing: **true 3D hovering**. The panel and components are all inside preserve-3d, components at translateZ 120-170px, with same-shaped silhouette soft shadows cast on the panel (higher means larger, blurrier, fainter, leaning lower right). Brightness uses brightness on leaf nodes, and no filter/opacity on the 3D parent (it flattens 3D). Each piece takes 24f to accelerate down plus a soft landing, with landing points over 54 to 104f staggered "sidebar top to bottom, then main area top to bottom" (dense first, sparse after), finishing about 20f after the lighting.
- Background: the same frame as 5 echo layers in depth (translateZ receding, enlarging layer by layer) forms a neon tunnel. After the frame closes the layers "ignite" from near to far (a deterministic fluorescent tube starter flicker); in the final stretch the middle goes out first and the two ends later (94-118f).
- Camera: rotateY -30 degrees to -12 degrees (0-96f EASE.out long deceleration), then a very slow 1.5 degree turn during the hold.

## Parameters
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Frame draw | 20f drawn from both ends toward each other (swift) | A single-head draw reads as a drawing app; above 30f viewers cannot wait for the content |
| Hover height | translateZ 120-170px, shadow converging with height | Precedent: too small a height + too early a start means the shadow is not perceivable (v3 round 1 rework enlarged it 1.7x and delayed it) |
| Landing window | 24f per piece; landing points 54 to 104f, finishing about 20f after the lighting | Landing before lighting is done is furniture dropping in a dark room; too late reads as two separate scenes |
| Stagger | Staggered starts, overlapping parallel falls (EASE.out distribution, dense then sparse) | Serial waiting was rejected (general precedent on drop rhythm) |
| Background extinguish | Middle goes out last-lit first, tail out, 6f flicker out per layer, 7f between layers | Without extinguishing the protagonist does not stand out; all out on the same frame reads as a power cut |
| Landing granularity | Card / row level (brand, 4 nav items, greeting, 3 number cards, 4 task rows) | The finer the granularity, the more expensive; with fewer elements each piece is larger and more readable |

## Known pitfalls
- The demo passed tuning on grayscale / placeholder material; the parameters are a starting point, not final for production, and on first real use must be re-verified with real material.
- Hovering landing is the core signature of the clickup language (a verified taste signal). This card shares the FloatWrap pattern with graze-face-tour: a shadow that cannot be perceived is the same as not doing it.
- Division of labor with brand-frame-snap: that card is a beat piece where the brand frame clicks into position; this card is an entrance ceremony of frame first + content landing, and the frame is just the prologue.
- Note on derived direction: the viewpoint rotation variant (camera arc from left to right + simultaneous landing) was once ruled "revise and look again" (requiring all components to land at the same time), and has been folded into the neon-frame-orbit-drop card.

## Reference implementation
demos/ui-entrance/neon-frame-forerun/
(NeonFrameForerun.tsx)
Original film source: clickup-30.mp4
