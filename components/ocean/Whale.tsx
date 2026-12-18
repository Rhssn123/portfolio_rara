"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Outlines } from "@react-three/drei";
import * as THREE from "three";

export type Vec3 = [number, number, number];

const OUTLINE = "#3a6db3";
const BODY = "#7fb4ff";
const BELLY = "#f2f8ff";
const FIN = "#63a0f5";
const CHEEK = "#ffb6c8";
const DARK = "#1d3557";

// elips yang "dipanggang" ke geometrinya supaya garis tepi tetap rata
function ell(rx: number, ry: number, rz: number, seg = 48) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.66));
  g.scale(rx, ry, rz);
  return g;
}

function Piece({
  geo,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  outline = 0.028,
}: {
  geo: THREE.BufferGeometry;
  color: string;
  position?: Vec3;
  rotation?: Vec3;
  outline?: number;
}) {
  return (
    <mesh geometry={geo} position={position} rotation={rotation}>
      <meshToonMaterial color={color} />
      {outline > 0 && <Outlines thickness={outline} color={OUTLINE} />}
    </mesh>
  );
}

const lerp = THREE.MathUtils.lerp;

export default function Whale({ onSpout }: { onSpout: (pos: Vec3) => void }) {
  const root = useRef<THREE.Group>(null);
  const tail = useRef<THREE.Group>(null);
  const fin = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const roll = useRef(0); // 1 -> 0 selama guling
  const hovered = useRef(false);

  const geo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const L = 1.05;
    for (let i = 0; i <= 14; i++) {
      const s = i / 14;
      pts.push(new THREE.Vector2(0.46 * (1 - 0.5 * s), s * L));
    }
    pts.push(new THREE.Vector2(0.17, L + 0.04));
    pts.push(new THREE.Vector2(0.0, L + 0.06));

    return {
      body: ell(1.55, 0.95, 0.95),
      belly: ell(1.3, 0.5, 0.9),
      tail: new THREE.LatheGeometry(pts, 28),
      lobe: ell(0.36, 0.07, 0.56, 32),
      fin: ell(0.5, 0.09, 0.2, 32),
      cheek: ell(0.13, 0.08, 0.04, 20),
      eye: ell(0.1, 0.1, 0.1, 20),
      glint: ell(0.03, 0.03, 0.03, 12),
      hole: ell(0.1, 0.03, 0.07, 16),
    };
  }, []);

  const smile = useMemo(
    () => new THREE.TorusGeometry(0.16, 0.02, 8, 24, Math.PI * 0.8),
    []
  );

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    // melayang pelan
    g.position.y = Math.sin(t * 1.1) * 0.12;

    // badan menoleh dan mendongak mengikuti kursor
    g.rotation.y = lerp(g.rotation.y, -0.35 + state.pointer.x * 0.4, 0.06);
    g.rotation.z = lerp(g.rotation.z, state.pointer.y * 0.12 + Math.sin(t * 1.1 + 1) * 0.03, 0.06);

    // guling satu putaran penuh saat diklik
    if (roll.current > 0) {
      roll.current = Math.max(0, roll.current - dt / 1.3);
      const p = 1 - roll.current;
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      g.rotation.x = roll.current === 0 ? 0 : e * Math.PI * 2;
    }

    // sedikit membesar saat disentuh kursor
    g.scale.setScalar(lerp(g.scale.x, hovered.current ? 1.04 : 1, 0.1));

    // ekor dan sirip bergoyang, lebih semangat saat di-hover
    const speed = hovered.current ? 4 : 2;
    if (tail.current) tail.current.rotation.z = -0.4 + Math.sin(t * speed) * 0.22;
    if (fin.current) fin.current.rotation.z = -0.6 + Math.sin(t * speed * 1.2) * 0.16;

    // mata ikut melirik kursor
    if (eyes.current) {
      eyes.current.position.x = lerp(eyes.current.position.x, state.pointer.x * 0.04, 0.1);
      eyes.current.position.y = lerp(eyes.current.position.y, state.pointer.y * 0.03, 0.1);
    }
  });

  const v = useMemo(() => new THREE.Vector3(), []);

  return (
    <>
      <group
        ref={root}
        position={[0.5, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          const g = root.current;
          if (!g || roll.current > 0) return;
          roll.current = 1;
          // semburan air keluar dari lubang napas
          g.updateMatrixWorld();
          v.set(0.35, 0.98, 0);
          g.localToWorld(v);
          onSpout([v.x, v.y, v.z]);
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
        <Piece geo={geo.body} color={BODY} outline={0.03} />
        <Piece geo={geo.belly} color={BELLY} position={[-0.05, -0.45, 0.04]} outline={0} />
        <Piece geo={geo.hole} color={DARK} position={[0.35, 0.93, 0]} outline={0} />

        {/* ekor */}
        <group ref={tail} position={[-1.35, 0, 0]}>
          <Piece geo={geo.tail} color={BODY} rotation={[0, 0, Math.PI / 2]} outline={0.026} />
          <group position={[-1.08, 0, 0]}>
            <Piece geo={geo.lobe} color={FIN} position={[0, 0, 0.36]} rotation={[0, 0.5, 0]} outline={0.024} />
            <Piece geo={geo.lobe} color={FIN} position={[0, 0, -0.36]} rotation={[0, -0.5, 0]} outline={0.024} />
          </group>
        </group>

        {/* sirip samping */}
        <group ref={fin} position={[0.4, -0.5, 0.78]} rotation={[0, 0, -0.6]}>
          <Piece geo={geo.fin} color={FIN} position={[-0.32, 0, 0]} outline={0.022} />
        </group>

        {/* wajah */}
        <group ref={eyes}>
          <Piece geo={geo.eye} color={DARK} position={[0.92, 0.22, 0.7]} outline={0} />
          <Piece geo={geo.glint} color="#ffffff" position={[0.95, 0.26, 0.77]} outline={0} />
        </group>
        <Piece geo={geo.cheek} color={CHEEK} position={[0.72, -0.12, 0.8]} rotation={[0, 0.55, 0]} outline={0} />
        <mesh geometry={smile} position={[1.02, -0.06, 0.73]} rotation={[0, 0.5, Math.PI * 1.1]}>
          <meshBasicMaterial color={DARK} />
        </mesh>
      </group>

    </>
  );
}
