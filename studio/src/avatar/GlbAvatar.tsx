// A user-supplied avatar.glb driven by Rhubarb mouth cues.
//
// Requirements for the file (see assets/avatar/README.md):
//  - glTF binary, facing +Z, metres, no Draco (meshopt is fine)
//  - morph targets named after Oculus visemes (viseme_aa ...) or ARKit
//    blend shapes (jawOpen, mouthFunnel ...). Ready Player Me, VRoid (via VRM to
//    GLB with ARKit shapes), Avaturn and Character Creator exports all work.
//
// Everything below is a pure function of the current frame. No useFrame(), no
// clocks, no mixers: Remotion can render frames in any order.
import {useMemo} from 'react';
import {staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Box3, type Bone, type Mesh, type Object3D, Vector3, type Vector3Tuple} from 'three';
import type {MouthCue} from '../types';
import {ARKIT, OCULUS, blinkAt, energyAt, weightsAt} from '../lib/visemes';
import {CameraRig} from './CameraRig';
import {useGltf} from './useGltf';

type Rig = 'oculus' | 'arkit';

const BLINK_KEYS = ['eyeBlinkLeft', 'eyeBlinkRight', 'eyesClosed', 'Blink', 'blink'];

const FRAMING = {close: 0.55, bust: 0.95, wide: 1.9} as const;

interface Props {
  src: string;
  cues: MouthCue[];
  rig?: 'auto' | Rig;
  framing?: keyof typeof FRAMING;
  energy?: number[];
  energyHz?: number;
  timeOffset: number; // seconds from episode start to this Sequence's frame 0
}

export const GlbAvatar: React.FC<Props> = ({src, cues, rig = 'auto', framing = 'bust', energy, energyHz = 10, timeOffset}) => {
  const gltf = useGltf(staticFile(src));
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const setup = useMemo(() => {
    if (!gltf) return null;
    const root = gltf.scene;
    root.updateMatrixWorld(true);
    const meshes: Mesh[] = [];
    let head: Bone | null = null;
    let neck: Bone | null = null;
    root.traverse((o: Object3D) => {
      const m = o as Mesh;
      if (m.isMesh && m.morphTargetDictionary && m.morphTargetInfluences) meshes.push(m);
      const b = o as Bone;
      if (b.isBone) {
        if (!head && /(^|[^a-z])head$/i.test(b.name)) head = b;
        if (!neck && /neck$/i.test(b.name)) neck = b;
      }
    });
    const keys = new Set(meshes.flatMap((m) => Object.keys(m.morphTargetDictionary ?? {})));
    const detected: Rig = keys.has('viseme_aa') ? 'oculus' : 'arkit';
    const useRig: Rig = rig === 'auto' ? detected : rig;
    const table = useRig === 'oculus' ? OCULUS : ARKIT;
    const managed = new Set<string>([...Object.values(table).flatMap((w) => Object.keys(w)), ...BLINK_KEYS]);

    // Framing target: the head bone if there is one, else the top of the bbox.
    const box = new Box3().setFromObject(root);
    const size = box.getSize(new Vector3());
    const target = new Vector3();
    if (head) (head as Bone).getWorldPosition(target).add(new Vector3(0, 0.06, 0));
    else target.set((box.min.x + box.max.x) / 2, box.max.y - size.y * 0.1, (box.min.z + box.max.z) / 2);
    const scale = head ? 1 : Math.max(size.y, 0.1) / 1.75;

    const h = head as Bone | null;
    const n = neck as Bone | null;
    return {
      root,
      meshes,
      table,
      managed,
      target,
      scale,
      head: h ? {bone: h, rest: h.rotation.clone()} : null,
      neck: n ? {bone: n, rest: n.rotation.clone()} : null,
      missing: keys.size === 0,
    };
  }, [gltf, rig]);

  if (!setup) return null;

  const t = timeOffset + frame / fps;
  const w = weightsAt(cues, t, setup.table);
  const blink = blinkAt(t);
  const loud = energyAt(energy, energyHz, t);

  for (const mesh of setup.meshes) {
    const dict = mesh.morphTargetDictionary!;
    const inf = mesh.morphTargetInfluences!;
    for (const key of setup.managed) {
      const i = dict[key];
      if (i === undefined) continue;
      inf[i] = BLINK_KEYS.includes(key) ? blink : (w[key] ?? 0);
    }
  }

  // Idle life: slow sway plus a small nod that follows voice loudness.
  if (setup.head) {
    const {bone, rest} = setup.head;
    bone.rotation.set(
      rest.x + 0.035 * Math.sin(t * 0.9) + 0.06 * loud,
      rest.y + 0.05 * Math.sin(t * 0.43 + 1.3),
      rest.z + 0.02 * Math.sin(t * 0.61 + 0.4),
    );
  }
  if (setup.neck) {
    const {bone, rest} = setup.neck;
    bone.rotation.set(rest.x + 0.015 * Math.sin(t * 0.5), rest.y + 0.02 * Math.sin(t * 0.31), rest.z);
  }

  const d = FRAMING[framing] * setup.scale;
  const tgt: Vector3Tuple = [setup.target.x, setup.target.y - d * 0.12, setup.target.z];
  const pos: Vector3Tuple = [setup.target.x, setup.target.y + d * 0.02, setup.target.z + d * 3.2];

  return (
    <>
      <CameraRig position={pos} target={tgt} fov={22} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[1.5, 2.5, 3]} intensity={2.2} />
      <directionalLight position={[-2, 1.5, -1.5]} intensity={1.1} />
      <primitive object={setup.root} />
    </>
  );
};
