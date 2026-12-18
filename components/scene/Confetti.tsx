"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type Burst = { id: number; pos: [number, number, number] };

const COLORS = ["#ff4b3e", "#ffc93c", "#2f6bff", "#8fcf4f", "#ff9ebb", "#b9a6ff"];
const COUNT = 28;

export default function Confetti({ burst }: { burst: Burst }) {
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const parts = useRef(
    Array.from({ length: COUNT }, () => ({
      v: new THREE.Vector3(),
      life: 0,
      spin: 0,
    }))
  );

  // tiap ada ledakan baru, lempar semua keping dari titik ledakan
  useEffect(() => {
    if (burst.id === 0) return;
    parts.current.forEach((p, i) => {
      const m = meshes.current[i];
      if (!m) return;
      m.position.set(burst.pos[0], burst.pos[1], burst.pos[2]);
      const a = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 2.5;
      p.v.set(Math.cos(a) * speed, 2 + Math.random() * 2.5, Math.sin(a) * speed * 0.5);
      p.life = 1;
      p.spin = (Math.random() - 0.5) * 12;
      m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    });
  }, [burst]);

  useFrame((_, dt) => {
    parts.current.forEach((p, i) => {
      const m = meshes.current[i];
      if (!m) return;
      if (p.life <= 0) {
        m.visible = false;
        return;
      }
      m.visible = true;
      p.life -= dt * 0.7;
      p.v.y -= 6 * dt; // gravitasi
      m.position.addScaledVector(p.v, dt);
      m.rotation.z += p.spin * dt;
      m.scale.setScalar(Math.max(p.life, 0));
    });
  });

  return (
    <>
      {Array.from({ length: COUNT }, (_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshes.current[i] = el;
          }}
          visible={false}
        >
          <boxGeometry args={[0.16, 0.1, 0.02]} />
          <meshBasicMaterial color={COLORS[i % COLORS.length]} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}