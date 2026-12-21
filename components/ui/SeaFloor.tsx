import type { CSSProperties } from "react";

// Dasar laut dangkal (±10 m): pasir, rumput laut, karang, kipas laut, dan anemon.
// Semuanya bergoyang pelan. Akar tanamannya tertutup bukit pasir di depan.

const sway = (d: number, du = 5): CSSProperties => ({ animationDelay: `${-d}s`, animationDuration: `${du}s` });

function Kelp({ left, h, color, d }: { left: string; h: number; color: string; d: number }) {
  return (
    <svg className="plant kelp absolute" viewBox="0 0 60 200" style={{ left, bottom: 34, height: h, ...sway(d, 5 + (d % 3)) }} aria-hidden>
      <g stroke={color} strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M24 200C8 160 38 130 22 90 10 60 32 30 24 2" />
        <path d="M38 200C50 165 28 140 42 104 52 78 36 56 44 30" strokeWidth="6" opacity=".8" />
      </g>
    </svg>
  );
}

function Coral({ left, h, color, tip, d }: { left: string; h: number; color: string; tip: string; d: number }) {
  return (
    <svg className="plant coral absolute" viewBox="0 0 90 100" style={{ left, bottom: 30, height: h, ...sway(d, 7) }} aria-hidden>
      <g stroke={color} strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M45 100V52M45 78 20 46M45 68 72 36M20 46 14 22M20 46 30 24M72 36 66 14M72 36 82 20" />
      </g>
      <g fill={tip}>
        <circle cx="14" cy="20" r="5" /><circle cx="30" cy="22" r="5" /><circle cx="66" cy="12" r="5" /><circle cx="82" cy="18" r="5" /><circle cx="45" cy="50" r="5" />
      </g>
    </svg>
  );
}

function SeaFan({ left, h, d }: { left: string; h: number; d: number }) {
  return (
    <svg className="plant coral absolute" viewBox="0 0 80 100" style={{ left, bottom: 30, height: h, ...sway(d, 8) }} aria-hidden>
      <path d="M40 98 6 34A42 42 0 0 1 74 34Z" fill="#c8b8ff" fillOpacity=".8" />
      <g stroke="#fff" strokeOpacity=".6" strokeWidth="1.6" fill="none">
        <path d="M40 98 14 30M40 98 28 12M40 98 40 8M40 98 52 12M40 98 66 30" />
      </g>
      <path d="M40 100v-10" stroke="#9f8fe0" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function Anemone({ left, d }: { left: string; d: number }) {
  return (
    <svg className="absolute" viewBox="0 0 70 60" style={{ left, bottom: 30, height: 70 }} aria-hidden>
      <g stroke="#ff9db8" strokeWidth="4" strokeLinecap="round" fill="none">
        {[10, 20, 30, 40, 50, 60].map((x, i) => (
          <path key={x} className="plant tent-sea" style={sway(d + i * 0.4, 3)} d={`M${x} 54C${x - 6} 38 ${x + 6} 28 ${x + (i % 2 ? 4 : -4)} 12`} />
        ))}
      </g>
      <g fill="#ffd0de">
        {[10, 20, 30, 40, 50, 60].map((x, i) => (
          <circle key={x} cx={x + (i % 2 ? 4 : -4)} cy="11" r="3.4" />
        ))}
      </g>
      <ellipse cx="35" cy="56" rx="28" ry="6" fill="#ff7fa3" />
    </svg>
  );
}

function Grass({ left, h = 60, d }: { left: string; h?: number; d: number }) {
  return (
    <svg className="plant kelp absolute" viewBox="0 0 50 70" style={{ left, bottom: 32, height: h, ...sway(d, 4) }} aria-hidden>
      <g stroke="#7fd8b0" strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M10 70C8 50 14 34 8 14M20 70C20 46 26 30 24 8M30 70C34 50 28 34 36 16M40 70C42 54 38 40 44 26" />
      </g>
    </svg>
  );
}

export default function SeaFloor() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72">
      <Kelp left="2%" h={210} color="#58c79a" d={0} />
      <Kelp left="7%" h={150} color="#79d8ae" d={2} />
      <Coral left="13%" h={96} color="#ff9db8" tip="#ffd0de" d={1} />
      <Grass left="21%" d={3} />
      <Anemone left="26%" d={1} />
      <SeaFan left="33%" h={110} d={2} />
      <Grass left="41%" h={50} d={5} />
      <Coral left="48%" h={84} color="#ffb67a" tip="#ffe0c4" d={4} />
      <Kelp left="56%" h={130} color="#62cfa2" d={6} />
      <Anemone left="63%" d={5} />
      <SeaFan left="71%" h={90} d={0} />
      <Coral left="79%" h={104} color="#c4a8ff" tip="#e4d8ff" d={3} />
      <Grass left="86%" h={64} d={7} />
      <Kelp left="91%" h={190} color="#58c79a" d={4} />
      <Kelp left="96%" h={140} color="#79d8ae" d={1} />

      {/* bukit pasir di depan akar tanaman */}
      <svg className="absolute inset-x-0 bottom-0 h-24 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden>
        <path d="M0 52C150 22 300 22 470 46s330 40 520 12 300-30 450-6V100H0Z" fill="#f1dfbd" fillOpacity=".92" />
        <path d="M0 74C200 54 420 56 660 70s480 22 780-10V100H0Z" fill="#e8d1a6" fillOpacity=".9" />
      </svg>
    </div>
  );
}
