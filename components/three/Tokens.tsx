"use client";

import { RoundedBoxGeometry } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { type RefObject, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Explode } from "./GpuModule";
import { COLORS, HBM_POSITIONS, LIFT } from "./layout";

const COUNT = 26;

/** Generated tokens rise from the processor and stream away towards the user, like text from an API. */
export function Tokens({ explode, paused }: { explode: Explode; paused: RefObject<boolean> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const time = useRef(0);
  const items = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        offset: i / COUNT,
        width: 0.35 + ((i * 0.618) % 1) * 0.75,
        lane: (((i * 0.754) % 1) - 0.5) * 0.9,
        color: i % 5 === 0 ? COLORS.violet : COLORS.mint,
      })),
    [],
  );
  const scratch = useMemo(() => ({ object: new THREE.Object3D(), point: new THREE.Vector3() }), []);

  useLayoutEffect(() => {
    const color = new THREE.Color();
    items.forEach((item, i) => mesh.current?.setColorAt(i, color.set(item.color)));
    if (mesh.current?.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  }, [items]);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    if (!paused.current) time.current += Math.min(delta, 0.1);
    const e = explode.current;
    // Out of the shroud when assembled; straight off the die when opened.
    const start = THREE.MathUtils.lerp(2.95, 0.07 + LIFT.package + LIFT.die + 0.6, e);
    const { object, point } = scratch;
    const at = (t: number, lane: number, out: THREE.Vector3) => {
      const rise = Math.min(t / 0.3, 1);
      const travel = Math.max((t - 0.18) / 0.82, 0);
      out.set(travel * travel * 13 + lane * 0.6, start + rise * 1.4 + travel * 1.4 + lane * 0.5 * travel, lane * 1.4 - travel * 2.5);
      return out;
    };
    items.forEach(({ offset, width, lane }, i) => {
      const t = (offset + time.current * 0.06) % 1;
      at(t, lane, point);
      // Level, like lines of text, rather than turning along the path.
      object.position.copy(point);
      object.rotation.set(0, 0.35, 0);
      const size = 0.8 * Math.min(1, t * 10, (1 - t) * 6);
      object.scale.set(width * size, size, size);
      object.updateMatrix();
      mesh.current?.setMatrixAt(i, object.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <RoundedBoxGeometry args={[1, 0.22, 0.22]} radius={0.1} />
      <meshBasicMaterial toneMapped={false} transparent opacity={0.92} />
    </instancedMesh>
  );
}

/** Light running between each memory stack and the die: weights and cache being read. */
export function MemoryTraffic({ explode, paused }: { explode: Explode; paused: RefObject<boolean> }) {
  const lines = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const group = useRef<THREE.Group>(null);
  const time = useRef(0);
  useFrame((_, delta) => {
    if (!paused.current) time.current += Math.min(delta, 0.1);
    const e = explode.current;
    if (group.current) group.current.position.y = 0.07 + LIFT.package + 0.2 + e * 0.02;
    lines.current.forEach((material, i) => {
      if (material) material.opacity = 0.25 + 0.75 * Math.max(0, Math.sin(time.current * 4 - i * 1.3)) * (0.4 + e * 0.6);
    });
  });
  return (
    <group ref={group}>
      {HBM_POSITIONS.map(([x, z], i) => (
        <mesh key={`${x},${z}`} position={[x * 0.71, 0, z]}>
          <boxGeometry args={[0.42, 0.012, 0.06]} />
          <meshBasicMaterial
            ref={(material) => {
              lines.current[i] = material;
            }}
            color={COLORS.amber}
            toneMapped={false}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}
