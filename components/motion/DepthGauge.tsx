"use client";

import { useEffect, useRef } from "react";
import { subscribe, clamp } from "./scrollBus";

// Kedalaman di tiap section (m): langit, pantai, air dangkal, laut remang, prestasi, dasar laut.
const ANCHORS = [0, 0, 10, 150, 1000, 4000];

// Penunjuk kedalaman di tepi kanan: 0 m di langit sampai -4.000 m di dasar laut.
export default function DepthGauge() {
  const mark = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return subscribe(() => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const p = max > 0 ? clamp(window.scrollY / max) : 0;
      let depth = p * 4000;
      // Beranda (6 section): kedalaman mengikuti section, sama dengan label di kartu project.
      const secs = Array.from(document.querySelectorAll<HTMLElement>("main section"));
      if (secs.length === ANCHORS.length) {
        const y = window.scrollY + vh * 0.5;
        const tops = secs.map((s) => s.getBoundingClientRect().top + window.scrollY);
        // Kedalaman tetap di tiap section, berubah halus di dekat batasnya.
        depth = ANCHORS[0];
        for (let k = 1; k < tops.length; k++) {
          const t = clamp((y - tops[k] + vh * 0.5) / vh);
          depth += (ANCHORS[k] - ANCHORS[k - 1]) * (t * t * (3 - 2 * t));
        }
      }
      if (mark.current) mark.current.style.top = `${p * 100}%`;
      if (label.current) {
        const step = depth < 100 ? 5 : 10;
        const d = Math.round(depth / step) * step;
        label.current.textContent = d <= 0 ? "0 m" : `−${d.toLocaleString("id-ID")} m`;
      }
    });
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed right-4 top-1/2 z-40 hidden h-[42vh] -translate-y-1/2 lg:block">
      <div className="relative h-full w-1.5 rounded-full bg-gradient-to-b from-sky-200 via-blue-400 to-indigo-900 ring-1 ring-white/60">
        <div ref={mark} className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <span className="block h-3.5 w-3.5 rounded-full border-2 border-white bg-sea-blue shadow-md" />
          <span
            ref={label}
            className="absolute right-6 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-sea-ink shadow-sm backdrop-blur"
          >
            0 m
          </span>
        </div>
      </div>
    </div>
  );
}
