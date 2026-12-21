"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { subscribe, prefersReduced, clamp } from "./scrollBus";

// Menggeser isinya mengikuti scroll, relatif terhadap section induknya.
// speed > 0: terasa dekat (bergerak lebih cepat dari halaman).
// speed < 0: terasa jauh (bergerak lebih lambat).
export default function Parallax({
  speed = 0.1,
  className = "",
  style,
  children,
}: {
  speed?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section || prefersReduced()) return;
    return subscribe(() => {
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -300 || r.top > vh + 300) return;
      const d = clamp(r.top + r.height / 2 - vh / 2, -vh * 1.2, vh * 1.2);
      el.style.translate = `0 ${Math.round(d * speed * 10) / 10}px`;
    });
  }, [speed]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
