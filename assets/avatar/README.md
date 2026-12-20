# Avatar

Upload your presenter as **`assets/avatar/avatar.glb`**. Until it exists,
episodes render with a geometric stand-in, lip-synced from the same data.

## Requirements

- **Format**: glTF binary (`.glb`), under about 25 MB so it can be uploaded from
  the GitHub web or mobile app. Textures embedded.
- **Orientation and scale**: facing +Z, Y up, metres (a person is about 1.7 m
  tall). Half-body or head-and-shoulders models are fine.
- **Morph targets (blend shapes)** on the head mesh (and teeth/tongue meshes if
  separate), using either naming:
  - **Oculus visemes**: `viseme_sil`, `viseme_PP`, `viseme_FF`, `viseme_TH`,
    `viseme_DD`, `viseme_kk`, `viseme_CH`, `viseme_SS`, `viseme_nn`,
    `viseme_RR`, `viseme_aa`, `viseme_E`, `viseme_I`, `viseme_O`, `viseme_U`
  - **ARKit**: `jawOpen`, `mouthClose`, `mouthFunnel`, `mouthPucker`,
    `mouthSmileLeft/Right`, `mouthStretchLeft/Right`, `mouthPressLeft/Right`,
    `mouthLowerDownLeft/Right`, `mouthUpperUpLeft/Right`, `mouthRollLower`,
    `tongueOut`
  - Blinks: `eyeBlinkLeft` + `eyeBlinkRight` (or `eyesClosed`).
  The rig is detected automatically (`viseme_aa` present means Oculus). Force
  one with `"avatarRig": "oculus"` or `"arkit"` in `storyboard.json`.
- **Bones (optional)**: a bone named `Head` (and `Neck`) gets a gentle idle sway
  and loudness-driven nods, and is used to frame the shot. Without bones the
  camera frames the top of the bounding box.
- **Compression**: meshopt is supported. **Do not use Draco** compression.

## Where to get one (no AI video involved)

Any tool that exports a GLB with the blend shapes above works, for example
Avaturn, VRoid Studio (via a VRM to GLB conversion that keeps ARKit shapes),
Character Creator, Blender with a shape-key rig, or a Ready Player Me export
you already have (those were exported with
`morphTargets=ARKit,Oculus Visemes`). Make sure the licence of the avatar allows use in monetized
videos.

## How it is used

`scripts/build_timeline.py` copies the file into `studio/public/avatar/` for
each render, and `studio/src/avatar/GlbAvatar.tsx` sets the morph target
weights for every frame from Rhubarb's `mouth-cues.json`
(`studio/src/lib/visemes.ts`). Everything is a function of the frame number,
so renders are repeatable.
