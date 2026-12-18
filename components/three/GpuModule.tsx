"use client";

import { RoundedBoxGeometry } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { type RefObject, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { BOARD, COLORS, DIE, HBM_LAYERS, HBM_POSITIONS, LIFT } from "./layout";
import { boardTexture, brushed, dieTexture } from "./textures";

/** Explode amount from 0 (assembled) to 1 (fully taken apart), smoothed by the scene. */
export type Explode = RefObject<number>;

const copper = { color: "#c7804f", metalness: 0.95, roughness: 0.32 };
const aluminium = { color: "#aeb4bd", metalness: 0.9, roughness: 0.36 };

function useInstances(ref: RefObject<THREE.InstancedMesh | null>, matrices: THREE.Matrix4[]) {
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [ref, matrices]);
}

/** Power stages around the package: inductors and capacitors, as on a real module. */
function Components() {
  const inductors = useRef<THREE.InstancedMesh>(null);
  const capacitors = useRef<THREE.InstancedMesh>(null);
  const [blocks, cans] = useMemo(() => {
    const blocks: THREE.Matrix4[] = [];
    const cans: THREE.Matrix4[] = [];
    for (let i = 0; i < 9; i++) {
      for (const z of [-3.15, 3.15]) blocks.push(new THREE.Matrix4().makeTranslation(-3.6 + i * 0.9, 0.24, z));
      for (const z of [-2.55, 2.55]) cans.push(new THREE.Matrix4().makeTranslation(-3.6 + i * 0.9, 0.2, z));
    }
    for (let i = 0; i < 6; i++) for (const x of [-5.2, 5.2]) blocks.push(new THREE.Matrix4().makeTranslation(x, 0.24, -2.3 + i * 0.92));
    return [blocks, cans];
  }, []);
  useInstances(inductors, blocks);
  useInstances(capacitors, cans);
  return (
    <>
      <instancedMesh ref={inductors} args={[undefined, undefined, blocks.length]} castShadow receiveShadow>
        <RoundedBoxGeometry args={[0.62, 0.34, 0.62]} radius={0.05} />
        <meshStandardMaterial color="#3a3d44" metalness={0.5} roughness={0.5} />
      </instancedMesh>
      <instancedMesh ref={capacitors} args={[undefined, undefined, cans.length]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.26, 16]} />
        <meshStandardMaterial color="#9aa0a8" metalness={0.85} roughness={0.3} />
      </instancedMesh>
    </>
  );
}

/** A stack of memory dies. Its layers fan out when the module is opened. */
function MemoryStack({ at: [x, z], explode, index }: { at: [number, number]; explode: Explode; index: number }) {
  const layers = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(() => {
    const e = explode.current;
    layers.current.forEach((layer, i) => {
      if (layer) layer.position.y = 0.03 + i * 0.032 + i * LIFT.layer * e;
    });
  });
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: HBM_LAYERS }, (_, i) => (
        <mesh
          key={i}
          ref={(mesh) => {
            layers.current[i] = mesh;
          }}
          castShadow
        >
          <boxGeometry args={[0.82, 0.03, 0.9]} />
          <meshStandardMaterial
            color={i === HBM_LAYERS - 1 ? "#1b1e24" : "#4a4f58"}
            metalness={0.6}
            roughness={0.35}
            emissive={COLORS.amber}
            emissiveIntensity={i === HBM_LAYERS - 1 ? 0 : 0.05 + ((index + i) % 3) * 0.04}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Substrate, interposer, die and memory: the part that does the work. */
function Package({ explode }: { explode: Explode }) {
  const group = useRef<THREE.Group>(null);
  const die = useRef<THREE.Group>(null);
  const glowMaterial = useRef<THREE.MeshStandardMaterial>(null);
  const [face, glow] = useMemo(() => [dieTexture(), dieTexture(true)], []);

  useFrame(({ clock }) => {
    const e = explode.current;
    if (group.current) group.current.position.y = BOARD.thickness / 2 + LIFT.package * e;
    if (die.current) die.current.position.y = 0.27 + LIFT.die * e;
    if (glowMaterial.current) glowMaterial.current.emissiveIntensity = 0.5 + e * 1.8 + Math.sin(clock.elapsedTime * 2.2) * 0.25 * e;
  });

  return (
    <group ref={group}>
      <mesh position-y={0.04} castShadow receiveShadow>
        <boxGeometry args={[6.2, 0.08, 4.6]} />
        <meshStandardMaterial color="#2c3a2e" metalness={0.3} roughness={0.55} />
      </mesh>
      <mesh position-y={0.1} receiveShadow>
        <boxGeometry args={[5.3, 0.04, 3.6]} />
        <meshStandardMaterial color="#6d737c" metalness={0.85} roughness={0.25} />
      </mesh>
      <group ref={die}>
        <mesh castShadow>
          <boxGeometry args={[DIE.width, 0.26, DIE.depth]} />
          {[0, 1, 3, 4, 5].map((side) => (
            <meshStandardMaterial key={side} attach={`material-${side}`} color="#24272d" metalness={0.8} roughness={0.3} />
          ))}
          <meshStandardMaterial
            ref={glowMaterial}
            attach="material-2"
            map={face}
            metalness={0.9}
            roughness={0.16}
            emissive="#ffffff"
            emissiveMap={glow}
          />
        </mesh>
      </group>
      <group position-y={0.12}>
        {HBM_POSITIONS.map((at, i) => (
          <MemoryStack key={at.join()} at={at} explode={explode} index={i} />
        ))}
      </group>
    </group>
  );
}

/** Copper cold plate, fin stack and shroud. Each lifts away in turn. */
function Cooler({ explode }: { explode: Explode }) {
  const base = useRef<THREE.Group>(null);
  const fins = useRef<THREE.Group>(null);
  const cover = useRef<THREE.Group>(null);
  const finMesh = useRef<THREE.InstancedMesh>(null);
  const streaks = useMemo(() => {
    const texture = brushed();
    texture.repeat.set(2, 6);
    return texture;
  }, []);
  const plates = useMemo(
    () => Array.from({ length: 44 }, (_, i) => new THREE.Matrix4().makeTranslation(-4.3 + i * 0.2, 0.85, 0)),
    [],
  );
  useInstances(finMesh, plates);

  useFrame(() => {
    const e = explode.current;
    const rest = 0.62;
    if (base.current) base.current.position.y = rest + LIFT.base * e;
    if (fins.current) fins.current.position.y = rest + 0.28 + LIFT.fins * e;
    if (cover.current) cover.current.position.y = rest + 2.05 + LIFT.cover * e;
  });

  return (
    <>
      <group ref={base}>
        <mesh castShadow receiveShadow>
          <RoundedBoxGeometry args={[6.4, 0.28, 4.8]} radius={0.06} />
          <meshStandardMaterial {...copper} />
        </mesh>
        {[-1.2, 0, 1.2].map((z) => (
          <mesh key={z} position={[0, 0.2, z]} rotation-z={Math.PI / 2} castShadow>
            <cylinderGeometry args={[0.13, 0.13, 8.8, 18]} />
            <meshStandardMaterial {...copper} />
          </mesh>
        ))}
      </group>
      <group ref={fins}>
        <instancedMesh ref={finMesh} args={[undefined, undefined, plates.length]} castShadow receiveShadow>
          <boxGeometry args={[0.035, 1.6, 6.6]} />
          <meshStandardMaterial {...aluminium} />
        </instancedMesh>
      </group>
      <group ref={cover}>
        <mesh castShadow receiveShadow>
          <RoundedBoxGeometry args={[9.4, 0.16, 7]} radius={0.07} />
          <meshStandardMaterial color="#c4c9d0" metalness={0.85} roughness={0.32} map={streaks} />
        </mesh>
        {[-3.4, 3.4].map((z) => (
          <mesh key={z} position={[0, -0.85, z]} castShadow>
            <boxGeometry args={[9.4, 1.6, 0.1]} />
            <meshStandardMaterial color="#b3b9c1" metalness={0.85} roughness={0.34} map={streaks} />
          </mesh>
        ))}
        <mesh position={[0, 0.085, 0]}>
          <boxGeometry args={[9, 0.01, 0.05]} />
          <meshBasicMaterial color={COLORS.mint} toneMapped={false} />
        </mesh>
      </group>
    </>
  );
}

/** A data-centre GPU module, modelled in code. Nothing is downloaded. */
export function GpuModule({ explode }: { explode: Explode }) {
  const pcb = useMemo(boardTexture, []);
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[BOARD.width, BOARD.thickness, BOARD.depth]} />
        {[0, 1, 3, 4, 5].map((side) => (
          <meshStandardMaterial key={side} attach={`material-${side}`} color="#0d1916" roughness={0.6} />
        ))}
        <meshStandardMaterial attach="material-2" map={pcb} roughness={0.5} metalness={0.25} />
      </mesh>
      <Components />
      <Package explode={explode} />
      <Cooler explode={explode} />
    </group>
  );
}
