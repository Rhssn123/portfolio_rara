"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SkillIcons from "@/components/SkillIcons";

type Skill = { name: string };

// Deskripsi singkat tiap skill. Silakan edit supaya sesuai pengalamanmu.
const DESC: Record<string, { title: string; text: string }> = {
  Laravel: {
    title: "Laravel",
    text: "Framework PHP yang saya pakai untuk membangun aplikasi web fullstack: routing, autentikasi, dan pengelolaan data lewat Eloquent.",
  },
  PHP: {
    title: "PHP",
    text: "Bahasa sisi server untuk logika backend, validasi, dan pengolahan data pada sistem yang saya kerjakan.",
  },
  MySQL: {
    title: "MySQL",
    text: "Merancang tabel dan relasi, menulis query, serta menjaga data aplikasi tetap rapi dan mudah dianalisis.",
  },
  JavaScript: {
    title: "JavaScript",
    text: "Menambah interaksi di sisi klien, dari validasi form sampai tampilan yang dinamis dan responsif.",
  },
  "CSS & Bootstrap": {
    title: "CSS & Bootstrap",
    text: "Menyusun antarmuka yang bersih dan responsif di berbagai ukuran layar.",
  },
  Tableau: {
    title: "Tableau",
    text: "Mengubah data menjadi dashboard visual agar mudah dibaca dan membantu pengambilan keputusan.",
  },
};

// Posisi acak tetap (bukan Math.random) agar tidak beda antara server & klien.
const OFFSETS = [
  { y: 0, x0: -40 },
  { y: 26, x0: 30 },
  { y: -6, x0: -20 },
  { y: 20, x0: 40 },
  { y: -2, x0: -50 },
  { y: 28, x0: 20 },
];
const DOTS = [
  [-70, -60], [70, -70], [-95, 0], [95, -10], [-60, 55], [65, 60], [0, -90],
];

export default function SkillShore({ skills }: { skills: Skill[] }) {
  const [wave, setWave] = useState(0); // 0 = belum muncul
  const [open, setOpen] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onTide = () => setWave((w) => w + 1);
    window.addEventListener("beach-tide", onTide);
    return () => window.removeEventListener("beach-tide", onTide);
  }, []);

  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const info = open ? DESC[open] ?? { title: open, text: "" } : null;

  return (
    <div>
      <div className="relative">
        <div className="relative z-10 grid grid-cols-3 gap-x-3 gap-y-6 pb-10 pt-2">
          {skills.map((s, i) => {
            const o = OFFSETS[i % OFFSETS.length];
            return (
              <div key={s.name} style={{ marginTop: o.y }} className="flex justify-center">
                <div
                  key={wave}
                  className={wave ? "shore-item" : "opacity-0"}
                  style={{ ["--d" as string]: `${0.12 + i * 0.07}s` }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(s.name)}
                    aria-label={`Buka detail ${s.name}`}
                    className="shore-bob group flex flex-col items-center gap-2 rounded-3xl p-2 outline-none"
                    style={{ ["--b" as string]: `${i * -0.8}s` }}
                  >
                    <span className="rounded-3xl bg-white/80 p-2 shadow-[0_10px_22px_-10px_rgba(60,90,120,0.55)] ring-1 ring-white transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-sea-blue">
                      <SkillIcons name={s.name} />
                    </span>
                    <span className="text-[11px] font-semibold text-sea-ink/0 transition group-hover:text-sea-ink/70">
                      {s.name}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 flex items-center justify-between pb-2 text-xs text-sea-ink/60">
          <span>Klik logo untuk melihat detail</span>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("beach-tide"))}
            className="rounded-full bg-white/80 px-3 py-1 font-semibold text-sea-blue-dark transition hover:bg-white"
          >
            Panggil ombak lagi
          </button>
        </div>
      </div>

      {info && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-sea-ink/30 p-5 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={info.title}
        >
          <div
            className="skill-card-open relative w-full max-w-sm rounded-[2rem] border border-white bg-white p-7 text-center shadow-[0_30px_70px_-20px_rgba(20,48,79,0.5)]"
            onClick={(e) => e.stopPropagation()}
          >
            {DOTS.map(([tx, ty], i) => (
              <span
                key={i}
                aria-hidden
                className="foam-dot pointer-events-none absolute left-1/2 top-12 h-4 w-4 rounded-full border border-sky-200 bg-white/80"
                style={{ ["--tx" as string]: `${tx}px`, ["--ty" as string]: `${ty}px`, ["--d" as string]: `${i * 0.04}s` }}
              />
            ))}
            <div className="flex justify-center">
              <SkillIcons name={open!} size="lg" />
            </div>
            <h3 className="mt-5 text-xl font-extrabold text-sea-ink">{info.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-sea-ink/70">{info.text}</p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="mt-6 rounded-full bg-sea-blue px-5 py-2 text-sm font-semibold text-white transition hover:bg-sea-blue-dark"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
