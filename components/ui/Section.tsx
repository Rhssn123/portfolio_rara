import type { ReactNode } from "react";
import Wave from "./Wave";
import SectionBubbles, { type Tint } from "./SectionBubbles";
import Stars from "./Stars";
import Parallax from "@/components/motion/Parallax";
import SectionMotion from "@/components/motion/SectionMotion";

// Kelas ditulis lengkap supaya terbaca oleh Tailwind.
const TONES = {
  sky: { bg: "bg-sea-sky", wave: "text-sea-sky", glow: "bg-sky-200/60", glowL: "bg-white/50" },
  foam: { bg: "bg-sea-foam", wave: "text-sea-foam", glow: "bg-emerald-200/50", glowL: "bg-white/50" },
  beach: { bg: "beach-bg", wave: "text-[color:var(--beach-top)]", glow: "bg-amber-100/60", glowL: "bg-white/60" },
  twilight: { bg: "twilight-bg", wave: "text-[color:var(--twilight-top)]", glow: "bg-cyan-300/15", glowL: "bg-sky-200/15" },
  sand: { bg: "bg-sea-sand", wave: "text-sea-sand", glow: "bg-orange-200/50", glowL: "bg-white/50" },
  lagoon: { bg: "bg-sea-lagoon", wave: "text-sea-lagoon", glow: "bg-indigo-200/60", glowL: "bg-white/50" },
  coral: { bg: "bg-sea-coral", wave: "text-sea-coral", glow: "bg-rose-200/60", glowL: "bg-white/50" },
  deep: { bg: "bg-sea-deep", wave: "text-sea-deep", glow: "", glowL: "" },
} as const;

export type Tone = keyof typeof TONES;

export default function Section({
  id,
  tone,
  wave = true,
  bubbles = 8,
  seed = 1,
  tint = "white",
  stars = false,
  decor,
  className = "",
  children,
}: {
  id?: string;
  tone: Tone;
  wave?: boolean;
  bubbles?: number;
  seed?: number;
  tint?: Tint;
  stars?: boolean;
  decor?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const t = TONES[tone];

  return (
    <section id={id} className={`relative ${t.bg} ${className}`}>
      {wave && <Wave className={t.wave} />}

      {/* dekorasi latar */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${tone === "beach" ? "overflow-x-clip" : "overflow-hidden"}`}>
        <Parallax speed={-0.1} className="absolute -left-24 top-32">
          <div className={`h-72 w-72 rounded-full ${t.glowL} blur-3xl`} />
        </Parallax>
        <Parallax speed={0.1} className="absolute -right-16 bottom-0">
          <div className={`h-80 w-80 rounded-full ${t.glow} blur-3xl`} />
        </Parallax>
        {decor}
      </div>
      {stars && <Stars />}
      {bubbles > 0 && <SectionBubbles count={bubbles} seed={seed} tint={tint} />}

      <SectionMotion enabled={wave} className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        {children}
      </SectionMotion>
    </section>
  );
}
