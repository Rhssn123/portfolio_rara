"use client";

import { useEffect, useRef, useState } from "react";
import { FaXmark } from "react-icons/fa6";

type Experience = { company: string; role: string; period: string; points: string[] };

// Posisi & ukuran gelembung saat "bebas" (tidak ada yang dipilih), desktop.
const FREE = [
  { l: "5%", t: "6%", s: 272, fd: "7s" },
  { l: "35%", t: "38%", s: 292, fd: "8.5s" },
  { l: "67%", t: "2%", s: 262, fd: "6.5s" },
  { l: "73%", t: "48%", s: 230, fd: "9s" },
];
// Warna tiap gelembung (RGB) agar tidak monoton.
const TINTS = ["120,185,255", "255,150,190", "110,215,175", "255,200,110"];
// Gelembung kecil penghias pengisi ruang kosong (desktop).
const MINI = [
  { l: "26%", t: "10%", s: 34, c: 1, d: "-1s" }, { l: "31%", t: "72%", s: 52, c: 3, d: "-3s" },
  { l: "56%", t: "8%", s: 24, c: 2, d: "-2s" }, { l: "58%", t: "58%", s: 40, c: 0, d: "-5s" },
  { l: "88%", t: "30%", s: 46, c: 1, d: "-4s" }, { l: "2%", t: "80%", s: 40, c: 2, d: "-6s" },
  { l: "50%", t: "86%", s: 22, c: 1, d: "-2.5s" }, { l: "90%", t: "84%", s: 32, c: 3, d: "-7s" },
  { l: "18%", t: "52%", s: 20, c: 0, d: "-1.5s" }, { l: "47%", t: "26%", s: 18, c: 3, d: "-8s" },
  { l: "14%", t: "92%", s: 28, c: 0, d: "-4.5s" }, { l: "64%", t: "30%", s: 30, c: 2, d: "-6.5s" },
  { l: "80%", t: "10%", s: 20, c: 3, d: "-3.5s" }, { l: "42%", t: "58%", s: 26, c: 1, d: "-9s" },
  { l: "96%", t: "56%", s: 36, c: 0, d: "-2s" }, { l: "37%", t: "92%", s: 18, c: 2, d: "-5.5s" },
  { l: "70%", t: "92%", s: 44, c: 1, d: "-7.5s" }, { l: "8%", t: "36%", s: 24, c: 3, d: "-1.2s" },
  { l: "84%", t: "70%", s: 26, c: 2, d: "-6.2s" }, { l: "22%", t: "30%", s: 16, c: 0, d: "-4.2s" },
];
const DOCK = 130; // ukuran gelembung saat berbaris di kiri
const GAP = 44;
const DROPS = Array.from({ length: 10 }, (_, k) => {
  const a = (k / 10) * Math.PI * 2;
  return [Math.round(Math.cos(a) * 120), Math.round(Math.sin(a) * 120)];
});

export default function ExperienceBubbles({ items }: { items: Experience[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [burst, setBurst] = useState<{ i: number; k: number } | null>(null);
  const pushRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const miniRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [popped, setPopped] = useState<Record<number, number>>({});

  // Letuskan gelembung; yang berdekatan ikut meletus berantai, lalu muncul lagi.
  const popOne = (k: number, delay = 0) => {
    window.setTimeout(() => {
      setPopped((p) => (p[k] !== undefined ? p : { ...p, [k]: Date.now() }));
      window.setTimeout(
        () =>
          setPopped((p) => {
            const n = { ...p };
            delete n[k];
            return n;
          }),
        3200 + (k % 5) * 350,
      );
    }, delay);
  };
  const popMini = (k: number) => {
    const el = miniRefs.current[k];
    if (el) {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      miniRefs.current.forEach((o, j) => {
        if (!o || j === k) return;
        const q = o.getBoundingClientRect();
        const d = Math.hypot(q.left + q.width / 2 - cx, q.top + q.height / 2 - cy);
        if (d < 150) popOne(j, 70 + d * 2.4);
      });
    }
    popOne(k);
  };
  const docked = open !== null;
  const stageH = Math.max(440, items.length * (DOCK + GAP));

  useEffect(() => {
    if (!docked) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [docked]);

  // Gelembung menjauh halus dari kursor (hanya mouse).
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pushRefs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = r.left + r.width / 2 - e.clientX;
      const dy = r.top + r.height / 2 - e.clientY;
      const d = Math.hypot(dx, dy) || 1;
      const f = !docked && d < 300 ? (1 - d / 300) * 36 : 0;
      el.style.setProperty("--px", `${(dx / d) * f}px`);
      el.style.setProperty("--py", `${(dy / d) * f}px`);
    });
  };
  const onLeave = () =>
    pushRefs.current.forEach((el) => {
      el?.style.setProperty("--px", "0px");
      el?.style.setProperty("--py", "0px");
    });

  const pick = (i: number) => {
    setBurst({ i, k: Date.now() });
    setOpen(open === i ? null : i);
  };

  const cur = open !== null ? items[open] : null;

  return (
    <div
      ref={stageRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mt-10 flex flex-wrap justify-center gap-5 md:block md:min-h-[var(--sh)]"
      style={{ ["--sh" as string]: `${stageH}px` }}
    >
      {MINI.map((m, k) => {
        const isPopped = popped[k] !== undefined;
        return (
          <span
            key={`${k}-${popped[k] ?? "b"}`}
            ref={(el) => {
              miniRefs.current[k] = el;
            }}
            className={`mini-appear absolute z-0 hidden transition-opacity duration-500 md:block ${docked ? "pointer-events-none opacity-0" : "opacity-100"}`}
            style={{ left: m.l, top: m.t, width: m.s, height: m.s }}
          >
            {isPopped ? (
              <>
                <span aria-hidden className="pop-ring pointer-events-none absolute inset-0 rounded-full border-2 border-white" />
                {Array.from({ length: 7 }, (_, q) => {
                  const ang = (q / 7) * Math.PI * 2;
                  const r = m.s * 0.9 + 14;
                  return (
                    <span
                      key={q}
                      aria-hidden
                      className="foam-dot pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 rounded-full border border-white bg-white/80"
                      style={{ ["--tx" as string]: `${Math.round(Math.cos(ang) * r)}px`, ["--ty" as string]: `${Math.round(Math.sin(ang) * r)}px`, ["--d" as string]: "0s" }}
                    />
                  );
                })}
              </>
            ) : (
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={() => popMini(k)}
                className="orb-mini block h-full w-full cursor-pointer transition-[scale] duration-200 hover:scale-110 active:scale-90"
                style={{ ["--c" as string]: TINTS[m.c], ["--bd" as string]: m.d, ["--fd" as string]: `${6 + (k % 4)}s` }}
              />
            )}
          </span>
        );
      })}

      {items.map((e, i) => {
        const f = FREE[i % FREE.length];
        const isSel = open === i;
        const vars = docked
          ? { l: "0px", t: `${i * (DOCK + GAP)}px`, s: `${DOCK}px` }
          : { l: f.l, t: f.t, s: `${f.s}px` };
        return (
          <div
            key={e.company + e.role}
            className={`relative transition-all duration-[900ms] ease-[cubic-bezier(.2,1.1,.3,1)] md:absolute md:left-[var(--l)] md:top-[var(--t)] md:h-[var(--s)] md:w-[var(--s)] ${
              docked ? "h-[104px] w-[104px]" : "h-[160px] w-[160px]"
            }`}
            style={{ ["--l" as string]: vars.l, ["--t" as string]: vars.t, ["--s" as string]: vars.s, ["--c" as string]: TINTS[i % TINTS.length] }}
          >
            <div
              ref={(el) => {
                pushRefs.current[i] = el;
              }}
              className="absolute inset-0 transition-transform duration-300 ease-out"
              style={{ transform: "translate(var(--px, 0px), var(--py, 0px))" }}
            >
              <div className="bubble-bob relative h-full w-full" style={{ ["--fd" as string]: f.fd, ["--bd" as string]: `${i * -1.7}s` }}>
                <span aria-hidden className="orb-aura" />
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-expanded={isSel}
                  aria-controls="exp-detail"
                  aria-label={`${e.role}, ${e.company}`}
                  key={burst?.i === i ? burst.k : "idle"}
                  className={`orb group relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4 text-center outline-none transition-[transform,box-shadow] duration-300 hover:scale-[1.07] focus-visible:ring-4 focus-visible:ring-sea-blue/60 ${
                    isSel ? "orb-selected" : ""
                  } ${burst?.i === i ? "orb-squish" : ""}`}
                >
                  <span aria-hidden className="orb-sheen" />
                  <span aria-hidden className="orb-shine" />
                  <span className={`relative font-extrabold text-sea-blue-dark ${docked ? "text-xl" : "text-sm md:text-base"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {docked ? (
                    <span className="relative mt-1 line-clamp-2 text-[11px] font-semibold leading-tight text-sea-ink/80">
                      {e.company}
                    </span>
                  ) : (
                    <>
                      <span className="relative mt-1 line-clamp-3 text-[12px] font-extrabold leading-tight text-sea-ink md:text-[15px]">
                        {e.role}
                      </span>
                      <span className="relative mt-1 line-clamp-2 text-[11px] font-medium text-sea-ink/65 md:text-xs">
                        {e.company}
                      </span>
                      <span className="relative mt-2 hidden rounded-full bg-white/70 px-2.5 py-0.5 text-[10px] font-semibold text-sea-blue-dark md:block">
                        {e.period}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* percikan saat diklik */}
            {burst?.i === i &&
              DROPS.map(([tx, ty], k) => (
                <span
                  key={`${burst.k}-${k}`}
                  aria-hidden
                  className="foam-dot pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 rounded-full border border-sky-200 bg-white/90"
                  style={{ ["--tx" as string]: `${tx}px`, ["--ty" as string]: `${ty}px`, ["--d" as string]: `${k * 0.02}s` }}
                />
              ))}
          </div>
        );
      })}

      {/* kartu detail */}
      {cur && open !== null && (
        <div
          key={open}
          id="exp-detail"
          role="region"
          aria-label={`Detail ${cur.role}`}
          className="bloom relative w-full rounded-[2rem] border border-white bg-white/85 p-6 shadow-[0_30px_60px_-30px_rgba(37,99,235,0.5)] backdrop-blur-md sm:p-8 md:absolute md:left-[170px] md:right-0 md:top-0 md:w-auto md:min-h-[380px]"
        >
          <span aria-hidden className="pointer-events-none absolute right-6 top-2 select-none text-[7rem] font-black leading-none text-sea-blue/[0.07]">
            {String(open + 1).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Tutup detail"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-sea-sky text-sea-ink/60 transition hover:rotate-90 hover:bg-sea-blue hover:text-white"
          >
            <FaXmark />
          </button>
          <span className="inline-block rounded-full bg-sea-sky px-3 py-1 text-xs font-semibold text-sea-blue-dark">{cur.period}</span>
          <h3 className="mt-3 max-w-[85%] text-2xl font-extrabold leading-tight text-sea-ink">{cur.role}</h3>
          <p className="mt-1 text-sm font-semibold text-sea-ink/60">{cur.company}</p>
          <ul className="relative mt-6 space-y-3">
            {cur.points.map((p, k) => (
              <li key={p} className="bloom-item flex gap-3 text-sm leading-relaxed text-sea-ink/75" style={{ ["--d" as string]: `${0.25 + k * 0.12}s` }}>
                <span aria-hidden className="mt-[6px] h-2.5 w-2.5 shrink-0 rounded-full border border-sky-300 bg-gradient-to-br from-white to-sky-200" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!docked && (
        <p className="w-full text-center text-xs text-sea-ink/55 md:absolute md:-top-7 md:right-0 md:w-auto md:text-right">
          klik gelembung besar untuk melihat detail.
        </p>
      )}
    </div>
  );
}
