# Legacy project compatibility layer

This directory freezes the 66 demos retired from the shot library in 2026-10, plus the shared pieces they use. The source revision is recorded in `manifest.json`.
It exists only so the workbench can resolve old `demo:<Stem>` cardIds. It is not added to the asset library, the gallery or the Studio standalone composition list,
and it never migrates, replaces or rewrites the shots, timing, speed ramps or properties of old projects.

`manifest.json` stores the names and default frame counts from the old registry (including demos that never exported a duration).
`workbench/scripts/gen-index.mjs` generates a hidden compatibility index; old cards only enter the `CARDS` lookup table,
and never enter `CARD_LIST`, which the asset library and standalone composition registry use.

Old screenshots are served from this directory's `_textures/` through `workbench/public/legacy-textures`,
kept apart from the new `textures/live/` and from footage the user links, so new screenshots cannot change the layout of old shots.
In the source files, those `staticFile` paths were changed from `textures/live/` to `legacy-textures/`,
and the JPG backdrop of `StreamResponse` is now loaded from the same namespace (the image content is unchanged).
Do not delete the implementations here to tidy the shot library, or old localStorage saves, imported JSON and CLI exports will drop frames again.
