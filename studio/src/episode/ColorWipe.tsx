// Colour-block wipe that straddles a cut: the block covers the outgoing scene,
// the cut happens underneath, then the block uncovers the incoming scene.
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {WIPE_FRAMES, snapEase} from '../style/tokens';

export const ColorWipe: React.FC<{color: string; vertical: boolean}> = ({color, vertical}) => {
  const f = useCurrentFrame();
  const half = WIPE_FRAMES / 2;
  const lead = interpolate(f, [0, half], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: snapEase});
  const trail = interpolate(f, [half, WIPE_FRAMES], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: snapEase});
  const clip = vertical ? `inset(${trail}% 0 ${100 - lead}% 0)` : `inset(0 ${100 - lead}% 0 ${trail}%)`;
  return <AbsoluteFill style={{background: color, clipPath: clip}} />;
};
