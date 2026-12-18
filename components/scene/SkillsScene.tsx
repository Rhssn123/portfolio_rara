"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Outlines } from "@react-three/drei";
import * as THREE from "three";
import { hardSkills } from "@/lib/data";

type Kind = "ico" | "sphere" | "cylinder" | "torus" | "cone" | "box";

const LOOKS: { kind: Kind; color: string }[] = [
  { kind: "ico", color: "#ff4b3e" },
  { kind: "sphere", color: "#8f7bff" },
  { kind: "cylinder", color: "#2f6bff" },
  { kind: "box", color: "#ffc93c" },
  { kind: "torus", color: "#ff7fa8" },
  { kind: "cone", color: "#8fcf4f" },
];

function Geo({ kind }: { kind: Kind }) {
  switch (kind) {
    case "ico":
      return <icosahedronGeometry args={[0.62, 0]} />;
    case "sphere":
      return <sphereGeometry args={[0.6, 32, 32]} />;
    case "cylinder":
      return <cylinderGeometry args={[0.5, 0.5, 0.9, 32]} />;
    case "torus":
      return <torusGeometry args={[0.45, 0.2, 20, 40]} />;
    case "cone":
      return <coneGeometry args={[0.55, 1, 32]} />;
    default:
      return <boxGeometry args={[0.9, 0.9, 0.9]} />;
  }
}

function SkillBlob({
  name,
  level,
  kind,
  color,
  position,
}: {
  name: string;
  level: number;
  kind: Kind;
  color: string;
  position: [number, number, number];
}) {
  const body = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const [hover, setHover] = useState(false);

  useFrame((state, dt) => {
    const g = body.current;
    if (!g) return;
    spin.current = Math.max(0, spin.current - dt * 1.1);
    g.rotation.y += dt * 0.5 + spin.current * dt * 16; // berputar, ngebut saat diklik
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.5, 0.06);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, hover ? 1.22 : 1, 0.12));
  });

  return (
    <Float speed={2} floatIntensity={0.7} rotationIntensity={0}>
      <group position={position}>
        <group
          ref={body}
          onClick={() => (spin.current = 1)}
          onPointerOver={() => {
            setHover(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHover(false);
            document.body.style.cursor = "auto";
          }}
        >
          <mesh>
            <Geo kind={kind} />
            <meshToonMaterial color={color} />
            <Outlines thickness={0.04} color="#1b1b1f" />
          </mesh>
        </group>

        <Html center position={[0, -0.95, 0]} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_0_#2b2350]">
            {hover ? `${level}%` : name}
          </div>
        </Html>
      </group>
    </Float>
  );
}

export default function SkillsScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7.5], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      {hardSkills.map((s, i) => {
        const look = LOOKS[i % LOOKS.length];
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <SkillBlob
            key={s.name}
            name={s.name}
            level={s.level}
            kind={look.kind}
            color={look.color}
            position={[(col - 1) * 1.7, row === 0 ? 1 : -1.1, 0]}
          />
        );
      })}
    </Canvas>
  );
}