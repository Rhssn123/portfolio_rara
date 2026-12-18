"use client";

import { useEffect, useRef, useState } from "react";

// Ombak yang datang dari garis pemisah section, menyapu pasir, lalu surut.
// Memicu event "beach-tide" yang juga didengar oleh SkillShore, sehingga
// logo ikut terseret. Tombol "Panggil ombak lagi" memicu event yang sama.
export default function BeachTide() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.dispatchEvent(new Event("beach-tide"));
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(section);
    const onTide = () => setRun((n) => n + 1);
    window.addEventListener("beach-tide", onTide);
    return () => {
      io.disconnect();
      window.removeEventListener("beach-tide", onTide);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -top-8 z-[2] overflow-hidden sm:-top-14">
      {run > 0 && (
        <div key={run} className="tide absolute inset-x-0 top-0 h-full">
          <div className="h-full w-full bg-gradient-to-b from-[#e4f3ff] via-[#e4f3ff] to-[#e9f5ff]/90" />
          {/* tepi ombak bergelombang + buih */}
          <svg className="tide-edge absolute -left-[3%] top-full h-14 w-[106%]" viewBox="0 0 400 44" preserveAspectRatio="none">
            <path d="M0 0v18c25 16 50 16 75 0s50-16 75 0 50 16 75 0 50-16 75 0 50 16 75 0 25-8 25-8V0z" fill="#eaf6ff" fillOpacity="0.9" />
            <path d="M0 18c25 16 50 16 75 0s50-16 75 0 50 16 75 0 50-16 75 0 50 16 75 0 25-8 25-8" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M0 26c25 14 50 14 75 0s50-14 75 0 50 14 75 0 50-14 75 0 50 14 75 0 25-8 25-8V44H0z" fill="#e8d5b0" fillOpacity="0.28" />
          </svg>
        </div>
      )}
    </div>
  );
}
