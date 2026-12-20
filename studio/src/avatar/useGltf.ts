// Deterministic GLB loading for Remotion: the render waits (delayRender) until
// the file is parsed, so frame 0 never shows an empty canvas.
import {useEffect, useState} from 'react';
import {useDelayRender} from 'remotion';
import {Cache} from 'three';
import {GLTFLoader, type GLTF} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';

Cache.enabled = true;

export const useGltf = (url: string): GLTF | null => {
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [gltf, setGltf] = useState<GLTF | null>(null);
  const [handle] = useState(() => delayRender(`Loading avatar ${url}`, {timeoutInMilliseconds: 120000}));

  useEffect(() => {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    loader.load(
      url,
      (g) => {
        setGltf(g);
        continueRender(handle);
      },
      undefined,
      (err) => cancelRender(err instanceof Error ? err : new Error(String(err))),
    );
  }, [url, handle, continueRender, cancelRender]);

  return gltf;
};
