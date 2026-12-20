// Fallback presenter used until assets/avatar/avatar.glb is uploaded.
// A geometric bust in the house style, lip-synced from the same Rhubarb cues
// as the real avatar, so every episode renders end to end from day one and the
// WebGL path is always exercised.
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {MouthCue} from '../types';
import {blinkAt, energyAt, paramsAt} from '../lib/visemes';
import {CameraRig} from './CameraRig';

interface Props {
  cues: MouthCue[];
  ink: string;
  signal: string;
  paper: string;
  grey: string;
  framing?: 'close' | 'bust' | 'wide';
  energy?: number[];
  energyHz?: number;
  timeOffset: number;
}

const DIST = {close: 4.2, bust: 5.6, wide: 8.5} as const;
// Neutral light mannequin tone; deliberately not a skin colour.
const skin = '#D8D4CC';

export const ProceduralAvatar: React.FC<Props> = ({cues, ink, signal, grey, framing = 'bust', energy, energyHz = 10, timeOffset}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = timeOffset + frame / fps;
  const m = paramsAt(cues, t);
  const blink = blinkAt(t);
  const loud = energyAt(energy, energyHz, t);

  const headRotX = 0.04 * Math.sin(t * 0.9) + 0.08 * loud - 0.04;
  const headRotY = 0.09 * Math.sin(t * 0.43 + 1.3);
  const headRotZ = 0.03 * Math.sin(t * 0.61 + 0.4);

  const mouthW = 0.13 * (0.55 + m.wide * 0.6 - m.round * 0.45);
  const mouthH = 0.015 + m.open * 0.11 + m.round * 0.035;
  const eyeY = Math.max(0.08, 1 - blink);

  return (
    <>
      <CameraRig position={[0, 0.1, DIST[framing]]} target={[0, -0.25, 0]} fov={26} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[2, 3, 4]} intensity={2.2} />
      <directionalLight position={[-3, 1, -2]} intensity={0.7} />

      {/* torso and neck: a neutral mannequin, not a character */}
      <mesh position={[0, -1.55, -0.05]}>
        <cylinderGeometry args={[0.55, 1.0, 1.4, 48]} />
        <meshToonMaterial color={grey} />
      </mesh>
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 0.4, 32]} />
        <meshLambertMaterial color={skin} />
      </mesh>
      {/* collar: the one signal-coloured element */}
      <mesh position={[0, -0.88, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.05, 12, 48]} />
        <meshToonMaterial color={signal} />
      </mesh>

      {/* head */}
      <group position={[0, 0.05, 0]} rotation={[headRotX, headRotY, headRotZ]}>
        <mesh scale={[0.92, 1.08, 0.95]}>
          <sphereGeometry args={[0.6, 64, 48]} />
          <meshLambertMaterial color={skin} />
        </mesh>
        {[-0.2, 0.2].map((x) => (
          <mesh key={x} position={[x, 0.1, 0.545]} scale={[0.055, 0.075 * eyeY, 1]}>
            <circleGeometry args={[1, 32]} />
            <meshBasicMaterial color={ink} />
          </mesh>
        ))}
        {[-0.2, 0.2].map((x) => (
          <mesh key={`b${x}`} position={[x, 0.27 + 0.02 * loud, 0.52]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.16, 0.025, 0.02]} />
            <meshBasicMaterial color={ink} />
          </mesh>
        ))}
        <mesh position={[0, -0.24, 0.535]} scale={[mouthW, mouthH, 1]}>
          <circleGeometry args={[1, 40]} />
          <meshBasicMaterial color={ink} />
        </mesh>
      </group>
    </>
  );
};
