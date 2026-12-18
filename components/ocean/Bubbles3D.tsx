"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Vec3 } from "./Whale";

type B = { x: number; z: number; r: number; speed: number; phase: number; color: string };

const RANGE = 5.6; // tinggi lintasan gelembung

const BUBBLES: B[] = [
  { x: -2.3, z: -0.8, r: 0.3, speed: 0.32, phase: 0.0, color: "#bfe0ff" },
  { x: -1.9, z: 0.8, r: 0.18, speed: 0.45, phase: 2.1, color: "#ffd3e0" },
  { x: -2.5, z: 0.2, r: 0.22, speed: 0.38, phase: 3.7, color: "#c9f0dd" },
  { x: 2.3, z: -0.6, r: 0.34, speed: 0.28, phase: 1.3, color: "#d6ccff" },
  { x: 2.5, z: 0.6, r: 0.2, speed: 0.42, phase: 4.4, color: "#bfe0ff" },
  { x: 1.3, z: -1.2, r: 0.16, speed: 0.5, phase: 5.2, color: "#ffe9b8" },
  { x: -0.7, z: -1.4, r: 0.26, speed: 0.3, phase: 2.9, color: "#bfe0ff" },
  { x: 0.3, z: 1.3, r: 0.12, speed: 0.55, phase: 0.6, color: "#ffd3e0" },
];

function Bubble({ b, onPop }: { b: B; onPop: (p: Vec3) => void }) {
  const ref = useRef<THREE.Mesh>(null);
  const push = useRef(new THREE.Vector2());
  const popUntil = useRef(0);

  useFrame((state, dt) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime;

    // naik terus, lalu mulai lagi dari bawah
    const y = ((t * b.speed + b.phase) % RANGE) - RANGE / 2;
    const sway = Math.sin(t * 0.8 + b.phase) * 0.15;

    // menjauh dari kursor
    const px = (state.pointer.x * state.viewport.width) / 2;
    const py = (state.pointer.y * state.viewport.height) / 2;
    const bx = b.x + sway + push.current.x;
    const by = y + push.current.y;
    const dx = bx - px;
    const dy = by - py;
    const dist = Math.hypot(dx, dy) || 0.001;
    const reach = 1.1;
    if (dist < reach) {
      const f = (reach - dist) / reach;
      push.current.x += (dx / dist) * f * dt * 4;
      push.current.y += (dy / dist) * f * dt * 4;
    }
    push.current.clampLength(0, 1);
    push.current.multiplyScalar(Math.max(0, 1 - dt * 1.4));
    m.position.set(bx, by, b.z);

    // mengecil di ujung lintasan dan saat pecah
    const edge = Math.min(1, (y + RANGE / 2) / 0.6, (RANGE / 2 - y) / 0.6);
    const alive = performance.now() > popUntil.current ? 1 : 0;
    // memudar dekat tepi kanvas supaya tidak terpotong
    const side = Math.min(1, Math.max(0, (state.viewport.width / 2 - Math.abs(bx) - b.r) / 0.5));
    m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, Math.max(edge, 0) * alive * side, alive ? 0.1 : 0.5));
  });

  return (
    <mesh
      ref={ref}
      onClick={(e) => {
        e.stopPropagation();
        const m = ref.current;
        if (!m || m.scale.x < 0.5) return;
        popUntil.current = performance.now() + 2500; // muncul lagi setelah 2,5 detik
        onPop([m.position.x, m.position.y, m.position.z]);
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "auto")}
    >
      <sphereGeometry args={[b.r, 24, 24]} />
      <meshBasicMaterial color={b.color} transparent opacity={0.55} toneMapped={false} />
    </mesh>
  );
}

export default function Bubbles3D({ onPop }: { onPop: (p: Vec3) => void }) {
  return (
    <>
      {BUBBLES.map((b, i) => (
        <Bubble key={i} b={b} onPop={onPop} />
      ))}
    </>
  );
}
