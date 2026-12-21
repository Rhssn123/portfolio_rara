import type { CSSProperties } from "react";

// Makhluk laut 2D beranimasi (CSS). Semua posisi tetap/deterministik.

export function Fish({ size = 40, color = "#d9f6ff", delay = 0 }: { size?: number; color?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 60 30" width={size} aria-hidden style={{ overflow: "visible", transform: "scaleX(-1)", ["--fd" as string]: `${delay}s` } as CSSProperties}>
      <g className="fish-bob">
        <path d="M4 15C14 2 34 2 44 15 34 28 14 28 4 15Z" fill={color} />
        <g className="fish-tail">
          <path d="M42 15 58 4v22Z" fill={color} />
        </g>
        <circle cx="13" cy="12.5" r="1.8" fill="#14304f" opacity=".7" />
      </g>
    </svg>
  );
}

// Sekawanan ikan yang berenang menyeberang layar.
export function School({
  top,
  count = 5,
  size = 34,
  dur = 38,
  delay = 0,
  reverse = false,
  color,
  opacity = 0.35,
}: {
  top: string;
  count?: number;
  size?: number;
  dur?: number;
  delay?: number;
  reverse?: boolean;
  color?: string;
  opacity?: number;
}) {
  return (
    <div
      className={reverse ? "school school-rev" : "school"}
      style={{ top, opacity, animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}
    >
      <div style={reverse ? { transform: "scaleX(-1)" } : undefined} className="relative" >
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className="absolute"
            style={{ left: i * size * 0.95, top: Math.round(Math.sin(i * 2.3) * size * 0.9) }}
          >
            <Fish size={size * (0.8 + ((i * 37) % 5) * 0.08)} color={color} delay={-i * 0.17} />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Jellyfish({
  left,
  top,
  size = 70,
  color = "#ffc2dc",
  dur = 16,
  delay = 0,
  opacity = 0.7,
}: {
  left: string;
  top: string;
  size?: number;
  color?: string;
  dur?: number;
  delay?: number;
  opacity?: number;
}) {
  return (
    <div className="jelly absolute" style={{ left, top, width: size, opacity, animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}>
      <svg viewBox="0 0 60 96" width={size} aria-hidden style={{ overflow: "visible", filter: `drop-shadow(0 0 10px ${color})` }}>
        <g className="jelly-tents" stroke={color} strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path className="tent t1" d="M16 38c-5 14 3 24-2 38" />
          <path className="tent t2" d="M26 40c-4 14 4 26 0 44" />
          <path className="tent t3" d="M36 40c4 14-4 26 0 44" />
          <path className="tent t4" d="M46 38c5 14-3 24 2 38" />
        </g>
        <g className="jelly-bell">
          <path d="M5 36C5 14 17 3 30 3s25 11 25 33c0 4-6 6-10 4-4 4-10 4-15 0-5 4-11 4-15 0-4 2-10 0-10-4Z" fill={color} fillOpacity=".85" />
          <ellipse cx="22" cy="16" rx="9" ry="5" fill="#fff" fillOpacity=".5" transform="rotate(-20 22 16)" />
        </g>
      </svg>
    </div>
  );
}

// Tiang gelembung yang naik terus dari dasar.
export function BubbleStream({ left, count = 7, delay = 0 }: { left: string; count?: number; delay?: number }) {
  return (
    <div className="absolute bottom-0" style={{ left }}>
      {Array.from({ length: count }, (_, i) => {
        const s = 6 + ((i * 7) % 5) * 3;
        return (
          <span
            key={i}
            className="stream-b absolute rounded-full border border-white/70 bg-white/20"
            style={{
              width: s,
              height: s,
              left: ((i * 13) % 17) - 8,
              animationDelay: `${-(delay + i * 1.3)}s`,
              animationDuration: `${8 + (i % 3) * 1.5}s`,
              ["--sx" as string]: `${((i % 2) * 2 - 1) * (10 + i * 2)}px`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

// Siluet paus besar yang lewat jauh di latar.
export function WhalePass({ top = "30%", dur = 120, delay = 0, opacity = 0.12, width = 380 }: { top?: string; dur?: number; delay?: number; opacity?: number; width?: number }) {
  return (
    <div className="whale-pass absolute left-0" style={{ top, opacity, animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}>
      <svg viewBox="0 0 320 130" width={width} aria-hidden className="whale-bob" style={{ scale: "-1 1" }}>
        <path
          d="M8 74C30 22 150 8 232 50c18 9 30 4 52-22-2 26 2 52 14 78-22-14-40-14-56-6C170 134 40 128 8 74Z"
          fill="#fff"
        />
        <path d="M100 100c14 18 40 22 54 8-20 2-38-2-54-8Z" fill="#fff" />
      </svg>
    </div>
  );
}

export function Bird({ top, size = 34, dur = 34, delay = 0, reverse = false }: { top: string; size?: number; dur?: number; delay?: number; reverse?: boolean }) {
  return (
    <div
      className={reverse ? "bird bird-rev" : "bird"}
      style={{ top, animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}
    >
      <svg viewBox="0 0 40 16" width={size} aria-hidden style={{ overflow: "visible" }}>
        <g className="bird-wing">
          <path d="M2 12C8 2 15 2 20 10 25 2 32 2 38 12" fill="none" stroke="#2a4a78" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

export function Crab({ bottom = "12%", dur = 40, delay = 0 }: { bottom?: string; dur?: number; delay?: number }) {
  return (
    <div className="crab absolute left-0" style={{ bottom, animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}>
      <svg viewBox="0 0 60 36" width="46" aria-hidden className="crab-bob" style={{ overflow: "visible" }}>
        <g stroke="#f08f7a" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M12 24 4 30M14 28 8 35M48 24l8 6M46 28l6 7M22 30l-2 5M38 30l2 5" />
          <path d="M14 16C8 14 6 8 10 5M46 16c6-2 8-8 4-11" />
        </g>
        <ellipse cx="30" cy="22" rx="19" ry="12" fill="#ffb4a2" stroke="#f08f7a" strokeWidth="1.5" />
        <circle cx="10" cy="5" r="4" fill="#ffb4a2" stroke="#f08f7a" strokeWidth="1.5" />
        <circle cx="50" cy="5" r="4" fill="#ffb4a2" stroke="#f08f7a" strokeWidth="1.5" />
        <circle cx="24" cy="13" r="2.4" fill="#14304f" />
        <circle cx="36" cy="13" r="2.4" fill="#14304f" />
      </svg>
    </div>
  );
}
