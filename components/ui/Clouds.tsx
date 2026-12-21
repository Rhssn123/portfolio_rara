import type { CSSProperties } from "react";
import Parallax from "@/components/motion/Parallax";
import { Bird } from "./SeaLife";

const FAR = [
  { top: "12%", w: 150, dur: 150, delay: -60 },
  { top: "46%", w: 120, dur: 170, delay: -120 },
];
const NEAR = [
  { top: "6%", w: 250, dur: 105, delay: -30 },
  { top: "34%", w: 190, dur: 125, delay: -85 },
  { top: "70%", w: 270, dur: 118, delay: -10 },
];

const Cloud = ({ c, o }: { c: (typeof FAR)[number]; o: number }) => (
  <span
    className="cloud"
    style={{ top: c.top, opacity: o, ["--w" as string]: `${c.w}px`, ["--dur" as string]: `${c.dur}s`, ["--delay" as string]: `${c.delay}s` } as CSSProperties}
  />
);

// Hero berlapis: matahari bersinar, awan jauh & dekat (parallax berbeda), burung terbang.
export default function Clouds() {
  return (
    <>
      <Parallax speed={-0.12} className="absolute inset-0">
        <div className="sun absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full" />
      </Parallax>

      <Parallax speed={-0.07} className="absolute inset-0">
        {FAR.map((c, i) => (
          <Cloud key={i} c={c} o={0.55} />
        ))}
      </Parallax>

      <Parallax speed={0.04} className="absolute inset-0">
        <Bird top="18%" size={30} dur={38} delay={4} />
        <Bird top="22%" size={22} dur={38} delay={2.6} />
        <Bird top="15%" size={18} dur={38} delay={1.4} />
        <Bird top="52%" size={26} dur={52} delay={30} reverse />
      </Parallax>

      <Parallax speed={0.14} className="absolute inset-0">
        {NEAR.map((c, i) => (
          <Cloud key={i} c={c} o={1} />
        ))}
      </Parallax>
    </>
  );
}
