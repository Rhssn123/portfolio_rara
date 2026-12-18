// "use client";

// import { Float, Outlines } from "@react-three/drei";

// const bubbles: { p: [number, number, number]; r: number }[] = [
//   { p: [-1.6, 1.3, -0.6], r: 0.42 },
//   { p: [1.6, 1.5, -0.8], r: 0.28 },
//   { p: [1.7, -0.6, 0.3], r: 0.2 },
//   { p: [-1.7, -0.8, 0.2], r: 0.26 },
//   { p: [0.3, 1.8, -1], r: 0.18 },
// ];

// export default function Bubbles() {
//   return (
//     <>
//       {bubbles.map((b, i) => (
//         <Float key={i} speed={1.2 + i * 0.2} floatIntensity={1.4} rotationIntensity={0}>
//           <mesh position={b.p}>
//             <sphereGeometry args={[b.r, 32, 32]} />
//             <meshBasicMaterial color="#ffffff" transparent opacity={0.28} />
//             <Outlines thickness={0.015} color="#ffffff" transparent opacity={0.8} />
//           </mesh>
//         </Float>
//       ))}
//     </>
//   );
// }

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Outlines } from "@react-three/drei";
import * as THREE from "three";

type Vec3 = [number, number, number];
type BubbleData = { p: Vec3; r: number; color: string; speed: number };

const BUBBLES: BubbleData[] = [
  { p: [-1.7, 1.2, -0.4], r: 0.45, color: "#9fd4ff", speed: 1.1 },
  { p: [1.7, 1.4, -0.6], r: 0.3, color: "#ffc2d6", speed: 1.4 },
  { p: [1.8, -0.7, 0.3], r: 0.24, color: "#c4eb9a", speed: 1.7 },
  { p: [-1.8, -0.8, 0.2], r: 0.3, color: "#cdbcff", speed: 1.3 },
  { p: [0.4, 1.9, -0.8], r: 0.2, color: "#ffe39a", speed: 1.9 },
];

function Bubble({ data, onPop }: { data: BubbleData; onPop: (pos: Vec3) => void }) {
  const ref = useRef<THREE.Mesh>(null);
  const push = useRef(new THREE.Vector2());
  const cooldown = useRef(0); // > 0 = sedang pecah, menunggu muncul lagi

  useFrame((state, dt) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime;

    // posisi kursor di dunia 3D (bidang z = 0)
    const px = (state.pointer.x * state.viewport.width) / 2;
    const py = (state.pointer.y * state.viewport.height) / 2;

    const bx = data.p[0] + push.current.x;
    const by = data.p[1] + push.current.y + Math.sin(t * data.speed) * 0.15;
    const dx = bx - px;
    const dy = by - py;
    const dist = Math.hypot(dx, dy) || 0.001;
    const reach = 1.2;

    // menghindar dari kursor
    if (dist < reach) {
      const f = (reach - dist) / reach;
      push.current.x += (dx / dist) * f * dt * 5;
      push.current.y += (dy / dist) * f * dt * 5;
    }
    push.current.clampLength(0, 1.2);
    push.current.multiplyScalar(Math.max(0, 1 - dt * 1.2)); // pelan-pelan kembali
    m.position.set(bx, by, data.p[2]);

    // pecah lalu muncul lagi
    if (cooldown.current > 0) cooldown.current -= dt;
    const target = cooldown.current > 0 ? 0 : 1;
    m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, target, target ? 0.06 : 0.5));
  });

  return (
    <mesh
      ref={ref}
      onClick={(e) => {
        e.stopPropagation();
        const m = ref.current;
        if (!m || cooldown.current > 0) return;
        cooldown.current = 2.5;
        onPop([m.position.x, m.position.y, m.position.z]);
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "auto")}
    >
      <sphereGeometry args={[data.r, 32, 32]} />
      <meshBasicMaterial color={data.color} transparent opacity={0.55} toneMapped={false} />
      <Outlines thickness={0.02} color="#ffffff" transparent opacity={0.9} />
      {/* kilau kecil */}
      <mesh position={[-data.r * 0.35, data.r * 0.4, data.r * 0.85]}>
        <sphereGeometry args={[data.r * 0.16, 16, 16]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
    </mesh>
  );
}

export default function Bubbles({ onPop }: { onPop: (pos: Vec3) => void }) {
  return (
    <>
      {BUBBLES.map((b, i) => (
        <Bubble key={i} data={b} onPop={onPop} />
      ))}
    </>
  );
}