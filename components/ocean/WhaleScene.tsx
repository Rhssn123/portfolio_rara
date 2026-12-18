"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import Whale, { type Vec3 } from "./Whale";
import Bubbles3D from "./Bubbles3D";
import Spray, { type Burst } from "./Spray";

export default function WhaleScene() {
  const [burst, setBurst] = useState<Burst>({ id: 0, pos: [0, 0, 0] });
  const fire = (pos: Vec3) => setBurst((b) => ({ id: b.id + 1, pos }));

  return (
    <Canvas
      flat
      camera={{ position: [0, 0, 8.2], fov: 38 }}
      dpr={[1, 1.75]}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={2.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.0} />
      <Bubbles3D onPop={fire} />
      <Whale onSpout={fire} />
      <Spray burst={burst} />
    </Canvas>
  );
}
