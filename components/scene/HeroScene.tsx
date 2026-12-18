// "use client";

// import { Canvas } from "@react-three/fiber";
// import Mascot from "./Mascot";

// export default function HeroScene() {
//   return (
//     <Canvas camera={{ position: [0, 0.3, 5.2], fov: 40 }} dpr={[1, 2]}>
//       <ambientLight intensity={1.3} />
//       <directionalLight position={[3, 4, 5]} intensity={2.2} />
//       <Mascot />
//     </Canvas>
//   );
// }

"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import Mascot from "./Mascot";
// import Bubbles from "./Bubbles";
import Confetti, { type Burst } from "./Confetti";

export default function HeroScene() {
  const [burst, setBurst] = useState<Burst>({ id: 0, pos: [0, 0, 0] });
  const fire = (pos: [number, number, number]) =>
    setBurst((b) => ({ id: b.id + 1, pos }));

  return (
    <Canvas camera={{ position: [0, 0.3, 5.2], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      {/* <Bubbles onPop={fire} /> */}
      <Mascot onBurst={fire} />
      <Confetti burst={burst} />
    </Canvas>
  );
}