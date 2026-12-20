import {useThree} from '@react-three/fiber';
import type {Vector3Tuple} from 'three';

// Points the R3F camera at a target. Runs in the render body (not useFrame):
// ThreeCanvas advances exactly one frame after React commits, so the camera is
// always in its final position for the frame being captured.
export const CameraRig: React.FC<{position: Vector3Tuple; target: Vector3Tuple; fov?: number}> = ({
  position,
  target,
  fov = 22,
}) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(...position);
  camera.lookAt(...target);
  if ('fov' in camera && camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  return null;
};
