"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Theme } from "@/lib/display";
import { CameraRig } from "./CameraRig";
import { GpuModule } from "./GpuModule";
import { COLORS, LIFT } from "./layout";
import { MemoryTraffic, Tokens } from "./Tokens";

const looks = {
  dark: { sky: "#e8ecf5", ground: "#3a3328", hemi: 2.4, key: 4.6, shadow: 0.42 },
  light: { sky: "#ffffff", ground: "#e6dccb", hemi: 3, key: 4.2, shadow: 0.2 },
};

/** Key light with soft shadows. Shadows are redrawn only while parts are moving. */
function KeyLight({ intensity, explode }: { intensity: number; explode: RefObject<number> }) {
  const gl = useThree((state) => state.gl);
  const last = useRef(-1);
  useEffect(() => {
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = true;
  }, [gl]);
  useFrame(() => {
    if (Math.abs(explode.current - last.current) > 0.0005) {
      last.current = explode.current;
      gl.shadowMap.needsUpdate = true;
    }
  });
  return (
    <directionalLight position={[-7, 14, 8]} intensity={intensity} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.02}>
      <orthographicCamera attach="shadow-camera" args={[-10, 10, 10, -10, 1, 40]} />
    </directionalLight>
  );
}

/** Turns scroll position into how far the module is opened. */
function Exploder({ stop, explode }: { stop: RefObject<number>; explode: RefObject<number> }) {
  useFrame((_, delta) => {
    const target = THREE.MathUtils.smoothstep(stop.current, 0.1, 0.95);
    explode.current = THREE.MathUtils.damp(explode.current, target, 3.2, Math.min(delta, 0.1));
  });
  return null;
}

type Label = { text: string; at: (e: number) => THREE.Vector3Tuple };

const labels: Label[] = [
  { text: "Shroud", at: (e) => [-4.9, 2.7 + LIFT.cover * e, 0] },
  { text: "Fin stack", at: (e) => [-4.9, 1.8 + LIFT.fins * e, 0] },
  { text: "Copper cold plate", at: (e) => [-3.6, 0.62 + LIFT.base * e, 0] },
  { text: "HBM memory", at: (e) => [2.6, 0.6 + LIFT.package + e * 1.1, 1.6] },
  { text: "GPU die", at: (e) => [-0.4, 0.5 + (LIFT.package + LIFT.die) * e, 1.5] },
];

type LabelElements = RefObject<(HTMLSpanElement | null)[]>;

/** Names the parts while the module is open. */
function LabelTracker({ explode, stop, elements }: { explode: RefObject<number>; stop: RefObject<number>; elements: LabelElements }) {
  const point = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, size }) => {
    const e = explode.current;
    const shown = THREE.MathUtils.clamp(Math.min((e - 0.6) * 4, (2.4 - stop.current) * 2), 0, 1);
    elements.current.forEach((element, i) => {
      if (!element) return;
      point.set(...labels[i].at(e)).project(camera);
      const x = (point.x * 0.5 + 0.5) * size.width;
      const y = (0.5 - point.y * 0.5) * size.height;
      const half = element.offsetWidth / 2;
      const inside = x - half > 4 && x + half < size.width - 4 && y > 60;
      element.style.opacity = inside ? String(shown) : "0";
      element.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
  });
  return null;
}

function Warmup({ onCompiled }: { onCompiled: () => void }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    let active = true;
    const finish = () => {
      if (active) onCompiled();
    };
    gl.compileAsync(scene, camera).then(finish, finish);
    return () => {
      active = false;
    };
  }, [gl, scene, camera, onCompiled]);
  return null;
}

function Ready({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 3) onReady();
  });
  return null;
}

function ContextLoss({ onLost }: { onLost: () => void }) {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onLost);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [canvas, onLost]);
  return null;
}

type Props = {
  theme: Theme;
  /** Position on the tour: 0 is the assembled module, 1 to 3 are the caption stops. */
  stop: RefObject<number>;
  paused: RefObject<boolean>;
  visible: boolean;
  onReady: () => void;
  onLost: () => void;
};

export default function GpuScene({ theme, stop, paused, visible, onReady, onLost }: Props) {
  const [dpr, setDpr] = useState(1.25);
  const [compiled, setCompiled] = useState(false);
  const [onCompiled] = useState(() => () => setCompiled(true));
  const explode = useRef(0);
  const labelElements: LabelElements = useRef([]);
  const look = looks[theme];

  return (
    <>
      <Canvas
        shadows="percentage"
        dpr={[1, dpr]}
        frameloop={visible && compiled ? "always" : "never"}
        camera={{ fov: 34, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        aria-hidden
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} flipflops={2} onFallback={() => setDpr(1)} />
        <hemisphereLight args={[look.sky, look.ground, look.hemi]} />
        <KeyLight intensity={look.key} explode={explode} />
        <pointLight position={[7, 3, -4]} intensity={40} distance={18} color={COLORS.amber} />
        <pointLight position={[-7, 4, 5]} intensity={34} distance={18} color={COLORS.mint} />
        <pointLight position={[0, 9, -6]} intensity={30} distance={20} color={COLORS.violet} />

        <GpuModule explode={explode} />
        <MemoryTraffic explode={explode} paused={paused} />
        <Tokens explode={explode} paused={paused} />
        <mesh rotation-x={-Math.PI / 2} position-y={-0.08} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <shadowMaterial opacity={look.shadow} />
        </mesh>

        <Exploder stop={stop} explode={explode} />
        <CameraRig stop={stop} />
        <LabelTracker explode={explode} stop={stop} elements={labelElements} />
        <Warmup onCompiled={onCompiled} />
        <Ready onReady={onReady} />
        <ContextLoss onLost={onLost} />
      </Canvas>
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        {labels.map(({ text }, i) => (
          <span
            key={text}
            ref={(element) => {
              labelElements.current[i] = element;
            }}
            className="kicker absolute left-0 top-0 whitespace-nowrap rounded-md border border-line bg-surface/85 px-2 py-1 text-[10px] text-ink opacity-0 backdrop-blur sm:text-[11px]"
          >
            {text}
          </span>
        ))}
      </div>
    </>
  );
}
