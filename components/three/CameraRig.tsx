"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** One entry per stop: the assembled module, memory, the die, and the token stream. */
const positions: THREE.Vector3Tuple[] = [
  [10, 8.5, 12.5],
  [7.6, 6.2, 6.8],
  [2.6, 6.4, 4.4],
  [-6.5, 7.5, 13],
];
const targets: THREE.Vector3Tuple[] = [
  [0.4, 1, 0],
  [1.6, 1.7, 0.2],
  [0, 1.2, 0],
  [3.5, 3.6, -0.5],
];

const curve = (list: THREE.Vector3Tuple[]) =>
  new THREE.CatmullRomCurve3(list.map((p) => new THREE.Vector3(...p)), false, "centripetal");

export function CameraRig({ stop }: { stop: RefObject<number> }) {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const { width, height } = useThree((state) => state.size);
  const path = useMemo(() => ({ position: curve(positions), target: curve(targets) }), []);
  const state = useRef({ stop: stop.current, x: 0, y: 0, pointerX: 0, pointerY: 0, target: new THREE.Vector3() });

  // Keep the module clear of the text: to its right on wide screens, above it on narrow ones.
  useEffect(() => {
    const wide = width >= 1024;
    camera.fov = wide ? 34 : 52;
    camera.setViewOffset(width, height, wide ? -width * 0.22 : 0, wide ? 0 : height * 0.14, width, height);
    camera.updateProjectionMatrix();
  }, [camera, width, height]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (event: PointerEvent) => {
      state.current.pointerX = event.clientX / window.innerWidth - 0.5;
      state.current.pointerY = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, rawDelta) => {
    const s = state.current;
    const delta = Math.min(rawDelta, 0.1);
    const { damp, smoothstep } = THREE.MathUtils;
    s.stop = damp(s.stop, stop.current, 4.5, delta);
    s.x = damp(s.x, s.pointerX, 3, delta);
    s.y = damp(s.y, s.pointerY, 3, delta);

    // Ease into each stop, so the view holds still while its caption is read.
    const index = Math.min(Math.floor(s.stop), positions.length - 2);
    const eased = (index + smoothstep(s.stop - index, 0.05, 0.95)) / (positions.length - 1);
    path.position.getPoint(eased, camera.position);
    path.target.getPoint(eased, s.target);

    // Orbiting a little around the target with the pointer gives real parallax.
    const reach = camera.position.distanceTo(s.target) * 0.1;
    camera.lookAt(s.target);
    camera.translateX(s.x * reach);
    camera.translateY(-s.y * reach * 0.6);
    camera.lookAt(s.target);
  });

  return null;
}
