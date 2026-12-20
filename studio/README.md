# studio: the Vmotion renderer

A Remotion 4 project that turns `public/episode/props.json` (written by
`scripts/build_timeline.py`) into finished frames.

| Composition | Size | What |
|---|---|---|
| `Episode-16x9` | 1920x1080 | the long-form video |
| `Episode-9x16` | 1080x1920 | the same episode stacked for Shorts |
| `Thumbnail-16x9` | 1280x720 | thumbnail from `storyboard.thumbnail` |
| `WebGLSmoke` | 1920x1080 | one-frame check that WebGL works headless |

```bash
npm ci
npm run dev                 # Remotion Studio with demo props
npm run typecheck && npm test
npm run smoke               # WebGL frame 15 -> out/smoke.png
```

Source map: `src/types.ts` (data shapes), `src/style/` (tokens, fonts),
`src/scenes/` (motion scenes on a 1920x1080 stage), `src/avatar/` (GLB and
procedural presenter, Rhubarb viseme mapping in `src/lib/visemes.ts`),
`src/episode/` (sequencing, colour wipes, 9:16 stacking, thumbnail).

Rules: every animated value is a function of `useCurrentFrame()`. No
`useFrame()`, no timers, no unseeded randomness.
