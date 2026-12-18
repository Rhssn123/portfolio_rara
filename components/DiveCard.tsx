"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import TiltCard from "@/components/ui/TiltCard";

type Props = {
  slug: string;
  title: string;
  period: string;
  summary: string;
  tags: string[];
  image: string;
  index: number;
};

// Kartu project di laut remang: gambar tersembunyi dalam gelap, dan
// kursor menjadi senter penyelam yang menyorot isinya.
export default function DiveCard({ slug, title, period, summary, tags, image, index }: Props) {
  const box = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.classList.add("is-lit");
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const leave = () => {
    const el = box.current;
    if (!el) return;
    el.classList.remove("is-lit");
    el.style.removeProperty("--mx");
    el.style.removeProperty("--my");
  };

  return (
    <div className="dive-float h-full" style={{ ["--bd" as string]: `${index * -2.3}s`, ["--fd" as string]: `${7 + (index % 3)}s` }}>
      <TiltCard className="h-full" max={6}>
        <Link
          href={`/projects/${slug}`}
          className="dive-card group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-cyan-200/25 bg-[#1b4a92]/55 backdrop-blur-md"
        >
          <div className="flex items-center justify-between px-5 pt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/80">
            <span>Penyelaman {String(index + 1).padStart(2, "0")}</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 motion-safe:animate-pulse" />
              −{150 + index * 90} m
            </span>
          </div>

          <div
            ref={box}
            onPointerMove={move}
            onPointerLeave={leave}
            className="dive-img relative mx-4 mt-3 aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-sky-700 to-indigo-700"
          >
            <Image
              src={image}
              alt={title}
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <span aria-hidden className="dive-dark absolute inset-0" />
            <span aria-hidden className="dive-glow absolute inset-0" />
          </div>

          <div className="flex flex-1 flex-col p-5">
            <p className="text-xs font-medium text-cyan-200/70">{period}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200/80">{summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span key={t} className="rounded-full border border-cyan-200/25 bg-white/5 px-3 py-1 text-xs font-medium text-cyan-100">
                  {t}
                </span>
              ))}
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-cyan-200 transition-transform duration-300 group-hover:translate-x-1">
              Selami detail →
            </span>
          </div>
        </Link>
      </TiltCard>
    </div>
  );
}
