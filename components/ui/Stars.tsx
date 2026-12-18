import type { CSSProperties } from "react";

function rnd(n: number, seed: number) {
  const x = Math.sin(n * 91.7 + seed * 173.3) * 24634.6345;
  return x - Math.floor(x);
}

// Bintang kecil berkelip, dipakai di section gelap (laut dalam).
export default function Stars({ count = 26, seed = 5 }: { count?: number; seed?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="star"
          style={
            {
              left: `${Math.round(rnd(i, seed) * 100)}%`,
              top: `${Math.round(rnd(i + 40, seed) * 100)}%`,
              "--dur": `${Math.round(3 + rnd(i + 80, seed) * 4)}s`,
              "--delay": `-${Math.round(rnd(i + 120, seed) * 6)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
