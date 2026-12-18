// "use client";

// import { useRef } from "react";
// import { useFrame } from "@react-three/fiber";
// import { Outlines } from "@react-three/drei";
// import * as THREE from "three";

// const INK = "#1b1b1f";
// const RED = "#ff4b3e";
// const BLUE = "#2f6bff";
// const YELLOW = "#ffc93c";


// function Part({
//   color,
//   position,
//   scale = [1, 1, 1],
//   radius,
//   outline = 0.03,
// }: {
//   color: string;
//   position: [number, number, number];
//   scale?: [number, number, number];
//   radius: number;
//   outline?: number;
// }) {
//   return (
//     <mesh position={position} scale={scale}>
//       <sphereGeometry args={[radius, 32, 32]} />
//       <meshToonMaterial color={color} />
//       <Outlines thickness={outline} color={INK} />
//     </mesh>
//   );
// }

// function Eye({ x }: { x: number }) {
//   const pupil = useRef<THREE.Mesh>(null);

//   useFrame(({ pointer }) => {
//     const p = pupil.current;
//     if (!p) return;
//     p.position.x = THREE.MathUtils.lerp(p.position.x, pointer.x * 0.07, 0.12);
//     p.position.y = THREE.MathUtils.lerp(p.position.y, pointer.y * 0.07, 0.12);
//   });

//   return (
//     <group position={[x, 0.25, 0.8]}>
//       <mesh>
//         <sphereGeometry args={[0.23, 32, 32]} />
//         <meshToonMaterial color="#ffffff" />
//         <Outlines thickness={0.02} color={INK} />
//       </mesh>
//       <mesh ref={pupil} position={[0, 0, 0.16]}>
//         <sphereGeometry args={[0.1, 24, 24]} />
//         <meshToonMaterial color={INK} />
//       </mesh>
//     </group>
//   );
// }

// export default function Mascot() {
//   const group = useRef<THREE.Group>(null);
//   const leftArm = useRef<THREE.Group>(null);
//   const jump = useRef(0); // 1 = baru diklik, turun ke 0
//   const hovered = useRef(false);

//   useFrame((state, dt) => {
//     const g = group.current;
//     if (!g) return;
//     const t = state.clock.elapsedTime;

//     // lompat saat diklik
//     jump.current = Math.max(0, jump.current - dt * 1.6);
//     const hop = Math.sin(jump.current * Math.PI) * 0.9;

//     // naik-turun pelan + lompat
//     g.position.y = hop + Math.sin(t * 1.6) * 0.05;

//     // badan menoleh ke arah kursor
//     g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.5, 0.08);
//     g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.2, 0.08);

//     // efek "bernapas" (squash & stretch)
//     const s = Math.sin(t * 2.2) * 0.025;
//     g.scale.set(1 - s * 0.5, 1 + s, 1 - s * 0.5);

//     // tangan kiri melambai saat di-hover
//     if (leftArm.current) {
//       const target = hovered.current ? Math.sin(t * 9) * 0.5 - 0.6 : -0.1;
//       leftArm.current.rotation.z = THREE.MathUtils.lerp(
//         leftArm.current.rotation.z,
//         target,
//         0.15
//       );
//     }
//   });

//   return (
//     <>
//       <group
//         ref={group}
//         onClick={() => (jump.current = 1)}
//         onPointerOver={() => {
//           hovered.current = true;
//           document.body.style.cursor = "pointer";
//         }}
//         onPointerOut={() => {
//           hovered.current = false;
//           document.body.style.cursor = "auto";
//         }}
//       >
//         {/* badan */}
//         <Part color={RED} position={[0, 0, 0]} radius={1} outline={0.045} />

//         {/* kuncir di atas kepala */}
//         <Part color={YELLOW} position={[0, 1.05, 0]} radius={0.28} />

//         {/* mata */}
//         <Eye x={-0.38} />
//         <Eye x={0.38} />

//         {/* pipi */}
//         <Part color="#ff9aa2" position={[-0.65, -0.12, 0.72]} scale={[1, 0.6, 0.4]} radius={0.17} outline={0} />
//         <Part color="#ff9aa2" position={[0.65, -0.12, 0.72]} scale={[1, 0.6, 0.4]} radius={0.17} outline={0} />

//         {/* senyum */}
//         <mesh position={[0, -0.12, 0.97]} rotation={[0, 0, Math.PI]}>
//           <torusGeometry args={[0.17, 0.035, 16, 32, Math.PI]} />
//           <meshToonMaterial color={INK} />
//         </mesh>

//         {/* tangan */}
//         <group ref={leftArm} position={[-0.98, -0.1, 0]}>
//           <Part color={BLUE} position={[-0.12, 0, 0]} radius={0.22} />
//         </group>
//         <Part color={BLUE} position={[1.08, -0.1, 0]} radius={0.22} />

//         {/* kaki */}
//         <Part color={BLUE} position={[-0.4, -0.98, 0.15]} scale={[1.2, 0.7, 1.2]} radius={0.26} />
//         <Part color={BLUE} position={[0.4, -0.98, 0.15]} scale={[1.2, 0.7, 1.2]} radius={0.26} />
//       </group>

//       {/* bayangan di lantai */}
//       <mesh position={[0, -1.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
//         <circleGeometry args={[0.95, 48]} />
//         <meshBasicMaterial color={INK} transparent opacity={0.12} />
//       </mesh>
//     </>
//   );
// }

"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Outlines } from "@react-three/drei";
import * as THREE from "three";

const INK = "#1b1b1f";
const RED = "#ff4b3e";
const BLUE = "#2f6bff";
const YELLOW = "#ffc93c";
const PINK = "#ff9aa2";

type Vec3 = [number, number, number];

function Part({
  color,
  position,
  scale = [1, 1, 1],
  radius,
  outline = 0.03,
}: {
  color: string;
  position: Vec3;
  scale?: Vec3;
  radius: number;
  outline?: number;
}) {
  return (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshToonMaterial color={color} />
      <Outlines thickness={outline} color={INK} />
    </mesh>
  );
}

function Eye({ x }: { x: number }) {
  const root = useRef<THREE.Group>(null);
  const pupil = useRef<THREE.Mesh>(null);

  useFrame(({ pointer, clock }) => {
    const p = pupil.current;
    const r = root.current;
    if (!p || !r) return;
    p.position.x = THREE.MathUtils.lerp(p.position.x, pointer.x * 0.07, 0.12);
    p.position.y = THREE.MathUtils.lerp(p.position.y, pointer.y * 0.07, 0.12);

    // berkedip kira-kira tiap 4 detik
    const blink = clock.elapsedTime % 4 > 3.85 ? 0.1 : 1;
    r.scale.y = THREE.MathUtils.lerp(r.scale.y, blink, 0.5);
  });

  return (
    <group ref={root} position={[x, 0.25, 0.8]}>
      <mesh>
        <sphereGeometry args={[0.23, 32, 32]} />
        <meshToonMaterial color="#ffffff" />
        <Outlines thickness={0.02} color={INK} />
      </mesh>
      <mesh ref={pupil} position={[0, 0, 0.16]}>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshToonMaterial color={INK} />
      </mesh>
    </group>
  );
}

export default function Mascot({ onBurst }: { onBurst: (pos: Vec3) => void }) {
  const group = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Mesh>(null);
  const jump = useRef(0); // 1 = baru diklik, turun ke 0
  const hovered = useRef(false);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    // lompat saat diklik
    jump.current = Math.max(0, jump.current - dt * 1.6);
    const air = Math.sin(jump.current * Math.PI); // 0 -> 1 -> 0
    g.position.y = air * 0.9 + Math.sin(t * 1.6) * 0.05;

    // menoleh ke arah kursor, dan bergoyang saat di-hover
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.5, 0.08);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.2, 0.08);
    g.rotation.z = THREE.MathUtils.lerp(
      g.rotation.z,
      hovered.current ? Math.sin(t * 12) * 0.07 : 0,
      0.15
    );

    // squash & stretch: bernapas, memanjang di udara, gepeng saat mendarat
    const breathe = Math.sin(t * 2.2) * 0.025;
    const land =
      jump.current > 0 && jump.current < 0.15 ? -(0.15 - jump.current) * 1.5 : 0;
    const stretch = breathe + air * 0.18 + land;
    g.scale.set(1 - stretch * 0.5, 1 + stretch, 1 - stretch * 0.5);

    // tangan kiri melambai, mulut melebar saat di-hover
    if (leftArm.current) {
      const target = hovered.current ? Math.sin(t * 9) * 0.5 - 0.6 : -0.1;
      leftArm.current.rotation.z = THREE.MathUtils.lerp(leftArm.current.rotation.z, target, 0.15);
    }
    if (mouth.current) {
      const s = THREE.MathUtils.lerp(mouth.current.scale.x, hovered.current ? 1.6 : 1, 0.15);
      mouth.current.scale.setScalar(s);
    }
  });

  return (
    <>
      <group
        ref={group}
        onClick={(e) => {
          e.stopPropagation();
          jump.current = 1;
          onBurst([0, 0.5, 1.2]);
        }}
        onPointerOver={() => {
          hovered.current = true;
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          hovered.current = false;
          document.body.style.cursor = "auto";
        }}
      >
        <Part color={RED} position={[0, 0, 0]} radius={1} outline={0.045} />
        <Part color={YELLOW} position={[0, 1.05, 0]} radius={0.28} />

        <Eye x={-0.38} />
        <Eye x={0.38} />

        <Part color={PINK} position={[-0.65, -0.12, 0.72]} scale={[1, 0.6, 0.4]} radius={0.17} outline={0} />
        <Part color={PINK} position={[0.65, -0.12, 0.72]} scale={[1, 0.6, 0.4]} radius={0.17} outline={0} />

        <mesh ref={mouth} position={[0, -0.12, 0.97]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.17, 0.035, 16, 32, Math.PI]} />
          <meshToonMaterial color={INK} />
        </mesh>

        <group ref={leftArm} position={[-0.98, -0.1, 0]}>
          <Part color={BLUE} position={[-0.12, 0, 0]} radius={0.22} />
        </group>
        <Part color={BLUE} position={[1.08, -0.1, 0]} radius={0.22} />

        <Part color={BLUE} position={[-0.4, -0.98, 0.15]} scale={[1.2, 0.7, 1.2]} radius={0.26} />
        <Part color={BLUE} position={[0.4, -0.98, 0.15]} scale={[1.2, 0.7, 1.2]} radius={0.26} />
      </group>

      <mesh position={[0, -1.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.95, 48]} />
        <meshBasicMaterial color={INK} transparent opacity={0.12} />
      </mesh>
    </>
  );
}