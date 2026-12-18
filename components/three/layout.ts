import type * as THREE from "three";

export const COLORS = { mint: "#6ef2c5", amber: "#ffb547", violet: "#b6a9ff", blue: "#4fb8ff" };

/** The module lies in the x–z plane; y is up. Sizes are roughly centimetres. */
export const BOARD = { width: 12, depth: 8, thickness: 0.14 };
export const DIE = { width: 2.5, depth: 2.7 };

/** Memory stacks: three on each side of the die. */
export const HBM_POSITIONS: [number, number][] = [-1.02, 0, 1.02].flatMap((z) => [
  [-2.05, z],
  [2.05, z],
]) as [number, number][];
export const HBM_LAYERS = 8;

/**
 * How far each part lifts when the module is taken apart (multiplied by the
 * explode amount, 0 to 1).
 */
export const LIFT = { package: 0.5, die: 0.95, layer: 0.16, base: 2.6, fins: 3.9, cover: 5.6 };

export type Vec3 = THREE.Vector3Tuple;
