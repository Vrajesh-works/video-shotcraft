// One-frame WebGL check run in CI before the long renders. If headless Chrome
// cannot create a GL context, this fails in seconds instead of an hour in.
import {AbsoluteFill} from 'remotion';
import {AvatarScene} from '../avatar/AvatarScene';
import {resolveStyle} from '../style/tokens';
import type {EpisodeProps} from '../types';

export const WebGLSmoke: React.FC<EpisodeProps> = (props) => {
  const style = resolveStyle(props.style);
  const scene = props.scenes.find((s) => s.type === 'avatar') ?? {
    id: 'smoke',
    type: 'avatar' as const,
    from: 0,
    durationInFrames: 30,
    caption: 'WebGL smoke test',
    props: {},
  };
  return (
    <AbsoluteFill>
      <AvatarScene
        scene={{...scene, from: 0}}
        style={style}
        layout="landscape"
        avatarSrc={props.avatar.src}
        rig={props.avatar.rig}
        cues={props.mouthCues}
        energy={props.energy}
        energyHz={props.energyHz}
        series={props.series}
      />
    </AbsoluteFill>
  );
};
