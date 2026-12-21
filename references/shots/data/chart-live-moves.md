---
name: chart-live-moves
summary: three live-chart forms: oscilloscope-stream (the curve is written in real time at the right end, with a sudden spike), unit-dot-swarm-regroup (a dot swarm migrates in three acts and gathers into a number), axis-rescale-shock (a new value bursts out of the frame and forces the y axis to rescale)
Use for: data-narrative sections; they speak respectively of "real time", "every number is a person", and "the growth does not fit"
duration: 165-192f each (5.5-6.4s)
energy: medium-high (the data is the plot)
---

## Intent
A chart is not an illustration but a plot. The shared precondition of the three forms (a measured precedent): **it must be in a real chart context**: real axis labels / real data / real copy; a grayscale placeholder bar cannot test the expressive power of a data narrative. A oscilloscope-stream: the point where the curve is written is pinned at the right end and bobs up and down, old data flows out of the frame to the left, and midway there is one sudden spike (amplitude 2.2x, the readout jumps large and turns accent color): "real time" is never spoken, and there is also an event; B dot regroup: 320 dots (each dot about 40 renders) scatter -> gather into three clusters (with floating real labels Promo/Launch film/Explainer) -> line up into columns (real axis labels) -> gather into the dot-matrix big number "12,847": the same batch of dots, and the viewer can follow one particular dot to see it fall into line; C axis-rescale-shock: the line climbs normally, a new value breaks through the chart's ceiling guide line and bursts out 226px (a thick accent-color line cuts into the title area and crashes into the top right KPI number), pauses half a beat, and the y axis rescales with a "whoosh" (old ticks fly out / new ticks slide in / grid densifies / the old line flattens into a horizon line), the new value drops back and a true-value label pops: growth acted out as "the axis cannot contain it".

## Choosing among the three forms
| Form | Core action | Use for |
|----|----------|------|
| A oscilloscope-stream | sampling window shifts 8px/f + Gaussian pulse spike (with precursor / aftershock) + brake to truly still + slow push toward the spike after braking | Monitoring / real-time products: a "living" system |
| B unit-dot-swarm-regroup | three-act spring staggered migration (stiffness 150, damping 13, stagger 8f), clusters packed tightly in a sunflower spiral, the final act forms the number from a dot matrix | User count / composition narrative: "every dot is a person" |
| C axis-rescale-shock | bursts 226px past the ceiling (guide line cracks + debris) + a three-way linked rescale (ticks change / grid densifies / old line flattens) + a 10px shake | Growth-curve highlight: "off the charts" made literal |

## Parameter table
| Parameter | Typical value | Tuning feel |
|------|--------|----------|
| Real context | real title / real axis labels / real units / real readouts | **A precondition for entering the library**: all three of the grayscale versions were cut, and all passed after switching to a real context |
| Hero color | accent color marks the event / hero (demo: A coral red spike, B cobalt blue Launch film cluster, C terracotta burst segment) | All gray cannot show "where the point is" |
| A flow speed | 8px/f | 5.5 is already perceptible, 8 is clearer; the waveform is a pure function, no randomness |
| B dot count / size | 320 / diameter 20px (stretched into a capsule by speed during migration, capped at +20px) | Too few dots cannot form the number, too small and individuals are invisible; too much stretch blurs into one mass |
| C burst amplitude | 226px beyond the ceiling guide line | The 80px version is not "explosive" enough; only really cutting into the title area gives the sense of an accident |
| Ending | all three forms need >=36f of truly still | A data chart that drifts at the end reads as not yet finished playing |

## Known pitfalls
- The demo was tuned with illustrative render data for vmotion (A deep blue oscilloscope screen, render-farm fps; B porcelain white infographic, render counts by film type; C sand-colored Swiss poster, monthly render counts); the values are illustrative: the parameters are a tuning starting point, not final from real use, and must be re-verified with real material the first time
- The readouts / ticks / labels of all three forms are sized for the finished video (>=32px, main readouts 120-176px); the chart fills the frame instead of shrinking inside a card
- The three forms are three independent techniques, not a package: when using more than one in the same video, each at most once and in different sections
- A's spike event and C's rescale can happen only once; repeating them is cheap
- B's final-act number glyphs must be hand-computed in advance (the dot count = the sample points, fully used, to look tidy; the reference implementation samples a single-line skeleton at equal arc length with two rows along the normal, exactly 320 dots with no overlap)
- Division of labor with dataviz-landscape-open (abstract data landscape opening): that one is opening atmosphere, while these three are concrete data arguments inside a section
- Sound: A one warning tick on the spike; B one whoosh per migration act; C one riser as it bursts out of the frame, and one "splash" on the rescale

## Reference implementation
demos/data/chart-live-moves/
(AxisRescaleShockV2.tsx / OscilloscopeStreamV2.tsx / UnitDotSwarmRegroupV2.tsx)
