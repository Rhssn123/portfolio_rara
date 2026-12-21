"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { subscribe, prefersReduced, clamp } from "./scrollBus";

const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const REVEAL = "h2, h2 ~ p, [data-reveal], .grid > *, ol > li";

// 1) "Tarik masuk / tarik keluar": isi section membesar & naik saat muncul,
//    lalu mengecil & memudar halus saat meninggalkan layar.
// 2) Elemen di dalamnya (judul, kartu) muncul bergantian saat terlihat.
export default function SectionMotion({
  enabled = true,
  className = "",
  children,
}: {
  enabled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.parentElement;
    if (!el || !section || !enabled || prefersReduced()) return;

    let fx = false;
    const clear = () => {
      el.style.removeProperty("opacity");
      el.style.removeProperty("translate");
      el.style.removeProperty("scale");
      el.style.removeProperty("transform-origin");
      fx = false;
    };

    const unsub = subscribe(() => {
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const e = ease(clamp((vh - r.top) / (vh * 0.6)));
      const x = ease(clamp(r.bottom / (vh * 0.6)));
      if (e > 0.995 && x > 0.995) {
        if (fx) clear(); // tanpa transform saat diam, agar elemen fixed (modal) aman
        return;
      }
      fx = true;
      el.style.opacity = String((0.1 + 0.9 * e) * (0.3 + 0.7 * x));
      el.style.translate = `0 ${Math.round((1 - e) * 70 + (1 - x) * 34)}px`;
      el.style.scale = String((0.93 + 0.07 * e) * (0.96 + 0.04 * x));
      el.style.transformOrigin = e < 1 ? "50% 0%" : "50% 100%";
    });

    // muncul bergantian
    const targets = Array.from(el.querySelectorAll<HTMLElement>(REVEAL)).filter(
      (t) => !t.closest("[data-no-reveal]"),
    );
    targets.forEach((t) => t.classList.add("rv"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const t = en.target as HTMLElement;
          io.unobserve(t);
          const idx = targets.indexOf(t);
          t.classList.remove("rv");
          try {
            t.animate(
              [
                { opacity: 0, translate: "0 36px", scale: "0.96" },
                { opacity: 1, translate: "0 0", scale: "1" },
              ],
              { duration: 900, delay: (idx % 6) * 70, easing: "cubic-bezier(.2,.85,.25,1)", fill: "backwards" },
            );
          } catch {
            /* browser lama: langsung tampil */
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((t) => io.observe(t));

    return () => {
      unsub();
      io.disconnect();
      targets.forEach((t) => t.classList.remove("rv"));
      clear();
    };
  }, [enabled]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
