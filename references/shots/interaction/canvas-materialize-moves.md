---
name: canvas-materialize-moves
summary: Two ways content "materializes onto a canvas". Panel-to-canvas row-to-card (table rows in a panel fly out along an arc and morph across containers into canvas cards) and diagram-cascade tree generation (after the prompt is typed, nodes pop out layer by layer, and connectors grow ahead of the nodes).
use_when: Narrative passages in AI/collaboration tools where "generated results land on the canvas". Form A says "existing content took on a new form of existence", form B says "a structure grows out of one sentence"
duration: A ~5s (150f) / B ~6s (180f)
energy: Medium
tags: ui-entrance
---

## Intent
The library's generation narratives only had "text written out inside a window"
(document-typewriter-reveal, where the document writes itself) and "charts come alive" (chart-live-moves). Neither covers **content leaving its container
and materializing as a new entity on an open canvas**. This card fills that gap: the canvas is the stage, the generated objects are the actors
stepping onto it. The lifeline of form A is the cross-container shape migration: the same piece of content turns from a "row" into a "card", with position,
width/height, corner radius and content layout interpolated in sync on one spring, so viewers read "it flew over and transformed" rather than "one was deleted and one added".
The lifeline of form B is cascade timing: lines pull nodes out, layers feed layers, and the sense of structure comes from sequence rather than simultaneity.

## Choosing a form
| Form | Approach | Use for |
|----|------|------|
| A panel-to-canvas row-to-card | The cursor ticks the checkboxes one by one -> button press -> three rows first lift up, then fly out staggered along a throw arc, the row form and card form cross-fade mid-flight, and they land with a tilt and a landing squash; the panel row slots collapse into dashed blank outlines | Bulk import / one-click place on board: content migrates from list state to spatial state |
| B diagram-cascade tree generation | The prompt is typed out letter by letter (outline confirms when typing ends, and after submit the outline streams light = generating) -> a line drips from the bottom of the prompt to the root (gradient-outlined star) -> 2 children -> 4 grandchildren are pulled out layer by layer from the top port, with elbow connectors led by a comet head 10f ahead, the camera pulls back from a prompt close-up to reveal the whole tree, and once built the whole tree breathes for one beat | AI-generated structure diagrams / mind maps / ER diagrams: one sentence grows a tree |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| A checkmarks | 14/24/34f one by one (cursor hits each in a swift arc), spring(damping 11, stiffness 300) pop + check stroke drawn over 7f | The checkmarks are the "foreshadowing"; without them viewers do not know who is about to fly. Checking all on the same frame reads as already-selected static |
| A takeoff stagger | button pressed at 52f, three rows lifted at 56/62/68f (4f: scale up 2% + deeper shadow) then take off (stagger 6f) | Flying on the same frame reads as copy-paste; stagger >12f makes the last row look left behind; flying without lifting reads as deleted |
| A flight interpolation | spring(damping 17, stiffness 95, mass 0.9); position follows a quadratic Bezier with the midpoint lifted 220px; width/height converge 3f later | A straight line reads as a translation, not as "poured out"; a midpoint lift <100px loses the arc feel; size in sync with position loses the "parent first, child after" weight |
| A shape migration | row 626x104 -> card 486x300, corner radius 18->24, rowOp fades out over u 0.08->0.4, cardOp fades in over 0.5->0.8 | The two contents' cross-fade must be staggered. Both visible mid-way gives the game away |
| A landing tilt | -2.5 / 1.8 / -1.2 deg, 6f scaleY 0.97 squash-and-rebound on landing | All positive reads as grid layout; >4 deg reads as scattered glitch |
| A speed blur | SpeedBlur amount 0.32, max 14 (along the arc velocity direction) | Only during flight; returns to zero after settling |
| B typing | 0.95-1.2f per character, uneven, 1.7f pause on spaces; when typing ends the prompt bar outline turns purple to confirm, +4f press the submit key | Even typing reads as a machine; without a confirm state there is no causal hook between "done typing" and "start generating" |
| B camera | Opens at 1.3x push-in with the prompt centered; after submit, 72f smooth pull-out to 1.0 | Without the push-in the bottom half of the frame is empty for the first 2s; the pull-out must run at the same time as the cascade, so the tree grows into the space the camera "backs out" into |
| B cascade timing | root = submit +14f, layer interval 22f, same-layer siblings staggered 5f; node spring(damping 14, stiffness 190), scale origin = top edge midpoint (pulled out of the port) | Layer interval <12f reads as everything appearing at once; siblings on the same frame read as a copy; center scaling reads as a popup |
| B connector leads | SVG arc-elbow path (parent bottom port -> midline -> child top port) stroke-drawn 16f ease-out, 10f earlier than the child node; the line head carries a comet light dot | "Lines pull out nodes" is the source of causality; if the line comes after the node it becomes a touch-up |
| B closing breath | Starting +22f after the last node, scale 1->1.03->1 around the tree center (smooth, 28f), the aurora behind brightens by one step in sync | The breath is the period at the end of "tree built"; >1.06 reads as a zoom glitch |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- Division of labor with chart-live-moves: that card is the liveliness of a data chart itself (flow lines / dot matrix / axis burst),
  form B is the **birth process** of a structure diagram. A living chart is not the same as a chart being generated, so do not use form B to show an existing chart
- In form A the row slots must collapse into dashed blank outlines. If the original position stays intact after the row flies away, "migration" degrades to
  "copy" and the semantics are lost entirely
- The form A cross-fade window (rowOp gone before u~0.45, cardOp up after it) is the
  lifeline against giving the game away; the spring overshoots, so u can briefly exceed 1, and content opacity must be clamped
- The form B breathing origin must be the tree's visual center of mass (demo 960,620) rather than the frame center,
  otherwise it reads as a full-screen zoom
- The form B comet head takes its point from path arc length: use SVG arcs (A command) for the elbows rather than quadratic Beziers so the length can be computed analytically,
  and the line head does not come apart from the stroke end

## Reference implementation
demos/interaction/canvas-materialize-moves/
(DiagramCascadeBuild.tsx / PanelToCanvasMaterialize.tsx)
Source clip: miro-promo 84-92s (form A) / 104-116s (form B)
