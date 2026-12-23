"use client";

import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { ArchitecturalLighting } from "../scene/ArchitecturalLighting";
import { EnvironmentSky } from "../scene/EnvironmentSky";
import { FlatModel, Panorama, TowerModel } from "../scene/GlbModels";
import { FLAT_CENTER, FLAT_VIEW, INTERIOR_STYLES, roomsFor, type InteriorStyle } from "../config/models";
import { CAM_TARGETS, CAM_WAYPOINTS, type FloorBand } from "../config/camera-presets";
import type { ArchitecturalHotspot } from "../config/hotspots.config";
import type { LightingMode } from "../config/lighting-presets";

export type Hotspot = Pick<ArchitecturalHotspot, "id" | "position">;

export type CameraFocus = {
  position: [number, number, number];
  target: [number, number, number];
} | null;

export type SceneBridge = {
  progress: MutableRefObject<number>;
  registerInvalidate: (fn: (() => void) | null) => void;
  hotspots: Hotspot[];
  hotspotEls: MutableRefObject<Array<HTMLElement | null>>;
  lightingMode: LightingMode;
  exploreMode: boolean;
  cameraFocus: CameraFocus;
  selectedFloor: FloorBand | null;
  onReady: () => void;
  onFail: () => void;
  /** When set, the tower is hidden and this furnished flat is shown as an orbitable dollhouse. */
  interiorStyle: InteriorStyle | null;
  /** Inside a flat: null = dollhouse overview, otherwise a FLAT_ROOMS id to stand in and look around. */
  interiorRoom: string | null;
  onInteriorReady: () => void;
};

function CameraRig({ bridge }: { bridge: SceneBridge }) {
  const { camera, gl, size } = useThree();
  const invalidate = useThree((s) => s.invalidate);
  const setDpr = useThree((s) => s.setDpr);
  const current = useRef(0);
  const slow = useRef({ n: 0, bad: 0, lowered: false });
  const controlsRef = useRef<OrbitControls | null>(null);

  const rig = useMemo(
    () => ({
      pos: new THREE.CatmullRomCurve3(
        CAM_WAYPOINTS.map((v) => new THREE.Vector3(...v)),
        false,
        "centripetal",
      ),
      tgt: new THREE.CatmullRomCurve3(
        CAM_TARGETS.map((v) => new THREE.Vector3(...v)),
        false,
        "centripetal",
      ),
      p: new THREE.Vector3(),
      t: new THREE.Vector3(),
      lookAtCur: new THREE.Vector3(...CAM_TARGETS[0]),
      v: new THREE.Vector3(),
    }),
    [],
  );

  // OrbitControls for interactive Explore mode (wheel zoom disabled so page scroll is never hijacked)
  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = 0.22;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.target.copy(rig.lookAtCur);
    controls.enabled = false;
    const onChange = () => invalidate();
    controls.addEventListener("change", onChange);
    controlsRef.current = controls;
    return () => {
      controls.removeEventListener("change", onChange);
      controls.dispose();
      controlsRef.current = null;
    };
  }, [camera, gl.domElement, invalidate, rig.lookAtCur]);

  const inside = bridge.interiorStyle !== null;
  const room = inside ? roomsFor(bridge.interiorStyle).find((r) => r.id === bridge.interiorRoom) ?? null : null;
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.enabled = bridge.exploreMode || inside;
    if (room) {
      // Stand in the room: orbiting a point 1 cm ahead of the eye = turning your head.
      const eye = new THREE.Vector3(...room.eye);
      const dir = new THREE.Vector3(...room.look).sub(eye).normalize();
      camera.position.copy(eye);
      controls.target.copy(eye).addScaledVector(dir, 0.01);
      controls.rotateSpeed = -0.35;
      controls.minPolarAngle = 0.5;
      controls.maxPolarAngle = Math.PI - 0.6;
    } else {
      controls.rotateSpeed = 1;
      controls.minPolarAngle = 0.22;
      controls.maxPolarAngle = Math.PI / 2 - 0.05;
      if (inside) {
        camera.position.set(...FLAT_VIEW);
        controls.target.set(...FLAT_CENTER);
      } else if (bridge.exploreMode) {
        controls.target.copy(rig.lookAtCur);
      }
    }
    controls.update();
    invalidate();
  }, [bridge.exploreMode, inside, room, camera, invalidate, rig.lookAtCur]);

  useEffect(() => {
    bridge.registerInvalidate(invalidate);
    invalidate();
    return () => bridge.registerInvalidate(null);
  }, [bridge, invalidate]);

  useEffect(() => {
    invalidate();
  }, [bridge.lightingMode, bridge.cameraFocus, bridge.selectedFloor, invalidate]);

  useFrame((state, dt) => {
    if (state.camera instanceof THREE.PerspectiveCamera) {
      const portrait = state.size.width < state.size.height;
      const targetFov = room ? (portrait ? 80 : 68) : portrait ? 52 : 36;
      const targetNear = room ? 0.05 : 0.5; // furniture is close when standing in a room
      if (state.camera.fov !== targetFov || state.camera.near !== targetNear) {
        state.camera.fov = targetFov;
        state.camera.near = targetNear;
        state.camera.updateProjectionMatrix();
      }
    }
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 4.5);

    if (inside && controlsRef.current) {
      controlsRef.current.update();
    } else if (bridge.exploreMode && controlsRef.current) {
      if (bridge.cameraFocus) {
        rig.p.set(...bridge.cameraFocus.position);
        rig.t.set(...bridge.cameraFocus.target);
        camera.position.lerp(rig.p, k);
        controlsRef.current.target.lerp(rig.t, k);
        rig.lookAtCur.copy(controlsRef.current.target);
        if (camera.position.distanceTo(rig.p) > 0.05) state.invalidate();
      }
      controlsRef.current.update();
    } else {
      const target = THREE.MathUtils.clamp((bridge.progress.current - 0.1) / 0.8, 0, 1);
      current.current += (target - current.current) * k;
      if (Math.abs(target - current.current) < 0.0003) current.current = target;
      else state.invalidate();

      if (bridge.cameraFocus) {
        rig.p.set(...bridge.cameraFocus.position);
        rig.t.set(...bridge.cameraFocus.target);
      } else {
        rig.pos.getPoint(current.current, rig.p);
        rig.tgt.getPoint(current.current, rig.t);
      }
      camera.position.lerp(rig.p, bridge.cameraFocus ? k : 1);
      rig.lookAtCur.lerp(rig.t, bridge.cameraFocus ? k : 1);
      camera.lookAt(rig.lookAtCur);
      if (bridge.cameraFocus && camera.position.distanceTo(rig.p) > 0.05) state.invalidate();
    }

    camera.updateMatrixWorld();

    // Adaptive DPR downscale if frames consistently exceed 34ms
    if (!slow.current.lowered && dt > 0.001) {
      slow.current.n++;
      if (dt > 0.034) slow.current.bad++;
      if (slow.current.n >= 40) {
        if (slow.current.bad > 24) {
          setDpr(1);
          slow.current.lowered = true;
        }
        slow.current.n = 0;
        slow.current.bad = 0;
      }
    }

    // Project 3D hotspots onto DOM overlay buttons
    const { width, height } = size;
    bridge.hotspots.forEach((h, i) => {
      const el = bridge.hotspotEls.current[i];
      if (!el) return;
      rig.v.set(...h.position).project(camera);
      const x = (rig.v.x * 0.5 + 0.5) * width;
      const y = (-rig.v.y * 0.5 + 0.5) * height;
      el.style.transform = `translate3d(calc(${x.toFixed(1)}px - 50%), calc(${y.toFixed(1)}px - 50%), 0)`;
      el.dataset.front = !inside && rig.v.z < 1 ? "1" : "0";
    });
  });

  return null;
}

function ContextWatcher({ onFail }: { onFail: () => void }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const el = gl.domElement;
    const lost = (e: Event) => {
      e.preventDefault();
      onFail();
    };
    el.addEventListener("webglcontextlost", lost);
    return () => el.removeEventListener("webglcontextlost", lost);
  }, [gl, onFail]);
  return null;
}

function ArchitecturalWorld({ bridge }: { bridge: SceneBridge }) {
  const glowRef = useRef(0.12);
  const flat = INTERIOR_STYLES.find((f) => f.id === bridge.interiorStyle);
  const pano = roomsFor(bridge.interiorStyle).find((r) => r.id === bridge.interiorRoom && r.pano);

  return (
    <>
      <EnvironmentSky mode={bridge.lightingMode} scrollProgress={bridge.progress} />
      <ArchitecturalLighting mode={bridge.lightingMode} scrollProgress={bridge.progress} glowRef={glowRef} />
      {/* Tower stays mounted (hidden) while inside a flat, so returning never re-downloads it. */}
      <group visible={!flat}>
        <Suspense fallback={null}>
          <TowerModel onLoaded={bridge.onReady} glowRef={glowRef} />
        </Suspense>
      </group>
      {pano?.pano && (
        <Suspense fallback={null}>
          <Panorama url={pano.pano.url} position={pano.eye} />
        </Suspense>
      )}
      {flat && (
        <Suspense fallback={null}>
          <FlatModel
            key={flat.id}
            url={flat.url}
            cut={bridge.interiorRoom === null}
            hidden={Boolean(pano)}
            glowRef={glowRef}
            onLoaded={bridge.onInteriorReady}
          />
        </Suspense>
      )}
      <CameraRig bridge={bridge} />
      <ContextWatcher onFail={bridge.onFail} />
    </>
  );
}

export default function ArchScene({ bridge }: { bridge: SceneBridge }) {
  return (
    <Canvas
      shadows
      frameloop="demand"
      dpr={[1, 1.35]}
      camera={{ fov: 36, near: 0.5, far: 260, position: CAM_WAYPOINTS[0] }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
      onCreated={({ gl }) => {
        gl.localClippingEnabled = true; // dollhouse cut on interior flats
      }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <ArchitecturalWorld bridge={bridge} />
    </Canvas>
  );
}
