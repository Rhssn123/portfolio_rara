import type { CSSProperties } from "react";

const CLOUDS = [
  { top: "8%", w: 230, dur: 110, delay: -30 },
  { top: "30%", w: 160, dur: 140, delay: -90 },
  { top: "64%", w: 260, dur: 125, delay: -10 },
];

// Awan yang pelan-pelan lewat di hero.
export default function Clouds() {
  return (
    <>
      {CLOUDS.map((c, i) => (
        <span
          key={i}
          className="cloud"
          style={
            {
              top: c.top,
              "--w": `${c.w}px`,
              "--dur": `${c.dur}s`,
              "--delay": `${c.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </>
  );
}
