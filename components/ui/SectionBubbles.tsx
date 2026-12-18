"use client";

import { useState, type CSSProperties } from "react";

export type Tint = "white" | "pink" | "mint" | "blue";

const TINTS: Record<Tint, string> = {
  white: "rgba(160, 200, 255, 0.3)",
  pink: "rgba(255, 170, 200, 0.36)",
  mint: "rgba(120, 220, 190, 0.36)",
  blue: "rgba(110, 170, 255, 0.42)",
};

// Angka "acak" yang selalu sama di server dan browser (hindari mismatch hydration).
function rnd(n: number, seed: number) {
  const x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export default function SectionBubbles({
  count = 9,
  seed = 1,
  tint = "white",
}: {
  count?: number;
  seed?: number;
  tint?: Tint;
}) {
  const [popped, setPopped] = useState<Record<number, boolean>>({});

  const bubbles = Array.from({ length: count }, (_, i) => {
    const leftSide = i % 2 === 0;
    return {
      leftSide,
      edge: Math.round((0.5 + rnd(i, seed) * 3.5) * 10) / 10, // jarak dari tepi layar (%)
      top: Math.round(6 + rnd(i + 50, seed) * 82),
      size: Math.round(22 + rnd(i + 100, seed) * 36),
      dur: Math.round(7 + rnd(i + 150, seed) * 6),
      delay: Math.round(rnd(i + 200, seed) * 9),
    };
  });

  function pop(i: number) {
    if (popped[i]) return;
    setPopped((p) => ({ ...p, [i]: true }));
    // muncul lagi setelah beberapa detik
    setTimeout(() => setPopped((p) => ({ ...p, [i]: false })), 3200);
  }

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {bubbles.map((b, i) => (
        <span
          key={i}
          onClick={() => pop(i)}
          className={`bubble ${i >= 6 ? "max-sm:hidden" : ""} ${popped[i] ? "is-popped" : ""}`}
          style={
            {
              [b.leftSide ? "left" : "right"]: `${b.edge}%`,
              top: `${b.top}%`,
              width: b.size,
              height: b.size,
              "--dur": `${b.dur}s`,
              "--delay": `-${b.delay}s`,
              "--tint": TINTS[tint],
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
