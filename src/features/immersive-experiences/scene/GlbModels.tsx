"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { FLAT_CUT_HEIGHT, FLAT_FILL_LIGHTS, TOWER_MODEL, TOWER_SCALE } from "../config/models";
import { setupNightLights } from "./nightLights";

const withMeshopt = (loader: GLTFLoader) => {
  loader.setMeshoptDecoder(MeshoptDecoder);
};

function useGlb(url: string) {
  return useLoader(GLTFLoader, url, withMeshopt);
}

type Glow = MutableRefObject<number>;

/** Exterior tower + lobby + surroundings. Suspends while loading; calls onLoaded once it is in the scene. */
export function TowerModel({ onLoaded, glowRef }: { onLoaded: () => void; glowRef: Glow }) {
  const gltf = useGlb(TOWER_MODEL);
  const invalidate = useThree((s) => s.invalidate);

  const night = useMemo(() => {
    gltf.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const name = o.name.toLowerCase();
      // Interiors are only glimpsed through glass: skip shadow work for them.
      const interior = name.startsWith("interior");
      o.castShadow = !interior && !name.startsWith("surroundings");
      o.receiveShadow = !interior;
    });
    // Apartments are GPU instances (lit per instance); neighbours' "b_room" boxes are lit per ~3 m window cell.
    return setupNightLights(
      gltf.scene,
      (mesh, m) => mesh.name.toLowerCase().startsWith("interior") || m.name === "b_room",
      3 * TOWER_SCALE,
    );
  }, [gltf]);

  useFrame(() => night.update(glowRef.current));

  useEffect(() => {
    onLoaded();
    invalidate();
  }, [gltf, onLoaded, invalidate]);

  return <primitive object={gltf.scene} scale={TOWER_SCALE} />;
}

/**
 * One furnished flat. `cut` shows it as a dollhouse (ceiling and upper walls clipped away,
 * needs gl.localClippingEnabled); without it you stand inside with the ceiling in place.
 */
export function FlatModel({
  url,
  cut,
  hidden = false,
  glowRef,
  onLoaded,
}: {
  url: string;
  cut: boolean;
  hidden?: boolean;
  glowRef: Glow;
  onLoaded: () => void;
}) {
  const gltf = useGlb(url);
  const invalidate = useThree((s) => s.invalidate);
  const fills = useRef<Array<THREE.PointLight | null>>([]);

  const night = useMemo(() => {
    gltf.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.castShadow = true;
      o.receiveShadow = true;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        m.side = THREE.DoubleSide; // cut walls would otherwise show see-through backfaces
      }
    });
    return setupNightLights(gltf.scene, () => false, 1);
  }, [gltf]);

  useLayoutEffect(() => {
    const planes = cut ? [new THREE.Plane(new THREE.Vector3(0, -1, 0), FLAT_CUT_HEIGHT)] : [];
    gltf.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.clippingPlanes = planes;
    });
    invalidate();
  }, [gltf, cut, invalidate]);

  useFrame(() => {
    const g = glowRef.current;
    night.update(g);
    for (const l of fills.current) if (l) l.intensity = 1.2 + g * 5;
  });

  useEffect(() => {
    onLoaded();
    invalidate();
  }, [gltf, onLoaded, invalidate]);

  return (
    <group visible={!hidden}>
      <primitive object={gltf.scene} />
      {FLAT_FILL_LIGHTS.map((p, i) => (
        <pointLight
          key={i}
          ref={(l) => {
            fills.current[i] = l;
          }}
          position={p}
          color="#FFD7A8"
          distance={9}
          decay={1.6}
        />
      ))}
    </group>
  );
}

/** Equirectangular 360° render on the inside of a sphere around the eye; unlit, so it looks exactly as rendered. */
export function Panorama({ url, position }: { url: string; position: [number, number, number] }) {
  const loaded = useLoader(THREE.TextureLoader, url);
  const invalidate = useThree((s) => s.invalidate);
  const map = useMemo(() => {
    const t = loaded.clone(); // shares the image; the clone is ours to configure
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [loaded]);
  useEffect(() => invalidate(), [map, invalidate]);
  return (
    <mesh position={position} scale={[-1, 1, 1]}>
      <sphereGeometry args={[30, 64, 32]} />
      <meshBasicMaterial map={map} side={THREE.BackSide} fog={false} toneMapped={false} />
    </mesh>
  );
}
