---
name: autolayout-gap-dial
summary: A gap dial drives the layout. A row of linked blocks sits inside a selection outline with gap measurement callouts, the badge number ticks up step by step, the blocks are pushed apart in real time and then spring back into place. A visualization of "parameter-driven layout".
use_when: Selling-point shots for design-tool or low-code products where "change one number and the UI follows"; category language for "packaged in design-tool semantics"
duration: ~5s (150f: selection outline entrance + 10f anticipation pull-in + 34f loosen + 20f breath-hold + spring-back + settle hold)
energy: Medium (tool-rational type; the payoff is the locked sync between the number and the displacement)
---

## Intent
"Change a parameter and the UI changes" is the core promise of a design tool, but it is usually shot as a before/after
comparison ("click the panel -> cut to the result"), which cuts the causality out. This card shoots the causality as one continuous
shot: the gap badge number ticks up one step at a time, the linked blocks are pushed apart on the **same frame**, and the
measurement lines stretch in real time. The number is the reins, the layout is the horse. The selection outline, 8 handles and
gap callouts are all native design-tool vocabulary, so viewers recognize at a glance that "this is someone tuning a parameter in a tool".
The return trip deliberately uses an underdamped spring overshoot (tighter than the start before settling), turning "snap back into place" into an elastic ending.
Division of labor with type-and-filter: that card is the retrieval causality of "type content -> list narrows", this card is the parameter causality of "dial a value -> geometry reflows".

## Motion core
- **One gap parameter drives everything**: block positions are recomputed from gap (the row stays centered), measurement
  line width = gap, the badge is pinned to the gap center, the large readout at the top and the dial ruler all derive from the same value. Locked
  sync is the entire persuasive power of this card
- Parameter curve: first an anticipation pull-in 12->6 (10f swift, "pull back, then launch"); outbound 6->104 over 34f swift
  (asymmetric in-out: slightly fast start, very soft landing); breath-hold 20f; return trip spring(damping 9, stiffness 80,
  mass 1.1) deliberately overshoots below the start value and then settles (overshoot segment compressed x0.45: 104->about 7 then back to 12, so gap is never negative)
- The readout is the star: a 196px thin-weight tabular number at the top + px unit + a 760px dial ruler (ticks scroll horizontally through the center
  gold needle as gap changes). While dialing, the readout turns from white to measurement gold (with ~6f afterglow) and fades back to white once it settles after release; the value displays in steps of 2,
  and each jump gets a scale pulse of 1+0.06*|sin| x a velocity gate
- Nav blocks get horizontal motion blur from their own velocity (block velocity = (i-2)*dgap/dt, outer blocks get the longest trails), and zero when still
- The selection outline springs in from 26px outside, the 8 handles pop out staggered at 1.2f, and the layer name shows the live size of the whole row beside it;
  gap callout = 2 dashed extension lines + a measurement line with end caps + a following badge, rising in staggered
- Demo art: graphite dark field, two semantic colors, selection white + measurement gold (the only colored number on screen is the one being dialed);
  the camera pushes in very slowly by 2.5% over the whole shot

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| gap amplitude | 12->104px (source clip 20->24, demo enlarged by ruling) | The source clip's amplitude is almost imperceptible to the eye. Perceptibility precedent: if you cannot see it, enlarge it into an extreme version; in production use at least 4-5x the travel |
| Anticipation | 12->6, 10f swift | Pull back first, then release, to load up the main action; a pull-in >30% reads as value jitter |
| Outbound duration | 34f swift | Faster reads as a twitch; slower than 60f loosens the bond between the number ticking and the displacement |
| Breath-hold | 20f | Lets the viewer read the "loosest" frame clearly; <12f and the peak is not read |
| Return spring | damping 9 -> overshoots below the start then settles (overshoot segment x0.45, tightest about 7px) | The overshoot is the source of the "release and rebound" feel; damping >=13 drops straight in, which is a waste |
| Number stepping | step 2 + jump scale pulse 0.06 x velocity gate | Stepping by 1 is too fine and reads as a stopwatch; the step size is the "dial click" granularity |
| Motion blur | horizontal stdDeviation = min(9, abs(block velocity) x 0.5) | Only appears during the dialing segment; if always on, the block text becomes unreadable |
| Callout geometry | extension lines 58px, measurement line pinned to block bottom +74px, badge pinned to gap center | Callouts must be recomputed live with gap. Any lag in one of them gives the game away |
| Block width | unequal (252/206/278/268/220, height 120) | Equal widths read as a schematic; unequal widths feel like a real nav |

## Known pitfalls
- The demo was tuned on grayscale/placeholder assets. The parameters are a tuning starting point, not a production final,
  and must be re-verified on real assets the first time in production
- The number and the displacement must share one source and one frame: the badge value and the block coordinates both derive from the same gap. If they are animated separately, even a 1f offset shatters the trust in "parameter-driven"
- The demo's large top readout + dial ruler share source and frame with the layout. If the production frame already has a real tool panel (an inspector value field), delete the large readout; do not report the number twice
- Family extension: gap is only one dimension. radius/padding/rotation use the same grammar and can swap in as the parameter. But dial one parameter per shot; two or more reads as random fiddling
- The selection outline + handles borrow "design-tool semantics" (native to figma/framer). Use with caution in pieces for non-design-tool audiences; if the viewer cannot read the selection box, all that is left is blocks moving around
- Sound: each badge step gets one very light tick (dial click), the spring-back settle gets one pop; tick density follows the stepping

## Reference implementation
demos/interaction/autolayout-gap-dial/
(AutolayoutGapDial.tsx)
Source clip: framer-ai 4.5-5.5s
