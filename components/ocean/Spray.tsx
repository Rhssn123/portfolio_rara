"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type Burst = { id: number; pos: [number, number, number] };

const COUNT = 26;

// Percikan air: dilempar ke atas, jatuh, lalu mengecil dan hilang.
export default function Spray({ burst }: { burst: Burst }) {
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const parts = useRef(
    Array.from({ length: COUNT }, () => ({ v: new THREE.Vector3(), life: 0, size: 1 }))
  );

  useEffect(() => {
    if (burst.id === 0) return;
    parts.current.forEach((p, i) => {
      const m = meshes.current[i];
      if (!m) return;
      m.position.set(burst.pos[0], burst.pos[1], burst.pos[2]);
      p.v.set((Math.random() - 0.5) * 1.6, 2.2 + Math.random() * 2, (Math.random() - 0.5) * 0.8);
      p.life = 1;
      p.size = 0.5 + Math.random() * 0.9;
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
      p.life -= dt * 0.75;
      p.v.y -= 5.5 * dt; // gravitasi
      m.position.addScaledVector(p.v, dt);
      m.scale.setScalar(Math.max(p.life, 0) * p.size);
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
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#ffffff" : "#bfe0ff"} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}
