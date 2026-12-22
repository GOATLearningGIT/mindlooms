"use client";

import { useEffect, useLayoutEffect, useMemo } from "react";
import { useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { FLAT_CUT_HEIGHT, TOWER_MODEL, TOWER_SCALE } from "../config/models";

const withMeshopt = (loader: GLTFLoader) => {
  loader.setMeshoptDecoder(MeshoptDecoder);
};

function useGlb(url: string) {
  return useLoader(GLTFLoader, url, withMeshopt);
}

/** Exterior tower + lobby + surroundings. Suspends while loading; calls onLoaded once it is in the scene. */
export function TowerModel({ onLoaded }: { onLoaded: () => void }) {
  const gltf = useGlb(TOWER_MODEL);
  const invalidate = useThree((s) => s.invalidate);

  useLayoutEffect(() => {
    gltf.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const name = o.name.toLowerCase();
      // Interiors are only glimpsed through glass: skip shadow work for them.
      const interior = name.startsWith("interior");
      o.castShadow = !interior && !name.startsWith("surroundings");
      o.receiveShadow = !interior;
    });
  }, [gltf]);

  useEffect(() => {
    onLoaded();
    invalidate();
  }, [gltf, onLoaded, invalidate]);

  return <primitive object={gltf.scene} scale={TOWER_SCALE} />;
}

/** One furnished flat, shown as a dollhouse: ceiling and upper walls are clipped away (needs gl.localClippingEnabled). */
export function FlatModel({ url, onLoaded }: { url: string; onLoaded: () => void }) {
  const gltf = useGlb(url);
  const invalidate = useThree((s) => s.invalidate);
  const clip = useMemo(() => [new THREE.Plane(new THREE.Vector3(0, -1, 0), FLAT_CUT_HEIGHT)], []);

  useLayoutEffect(() => {
    gltf.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.castShadow = true;
      o.receiveShadow = true;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        m.clippingPlanes = clip;
        m.side = THREE.DoubleSide; // cut walls would otherwise show see-through backfaces
      }
    });
  }, [gltf, clip]);

  useEffect(() => {
    onLoaded();
    invalidate();
  }, [gltf, onLoaded, invalidate]);

  return <primitive object={gltf.scene} />;
}
