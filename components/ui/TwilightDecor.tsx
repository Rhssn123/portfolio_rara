// Zona remang: sinar cahaya yang meredup, plankton bercahaya, dan ikan berenang.
// Posisi dibuat deterministik (bukan Math.random) agar server & klien sama.
const h = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
};
const PLANKTON = Array.from({ length: 26 }, (_, i) => ({
  l: Math.round(h(i + 1) * 100),
  t: Math.round(h(i + 40) * 100),
  s: 2 + Math.round(h(i + 80) * 4),
  d: Math.round(h(i + 120) * 90) / 10,
  du: 9 + Math.round(h(i + 160) * 80) / 10,
}));
const FISH = [
  { t: "18%", s: 44, du: 46, d: "-8s", o: 0.22 },
  { t: "52%", s: 30, du: 58, d: "-30s", o: 0.16 },
  { t: "78%", s: 56, du: 70, d: "-18s", o: 0.2 },
];

export default function TwilightDecor() {
  return (
    <>
      {[8, 30, 58, 80].map((l, i) => (
        <span
          key={i}
          className="light-ray absolute -top-10 h-[60%] w-24 bg-gradient-to-b from-white/25 via-white/5 to-transparent blur-2xl"
          style={{ left: `${l}%`, transform: `rotate(${14 + i * 2}deg)`, animationDelay: `${-i * 3}s` }}
        />
      ))}
      {PLANKTON.map((p, i) => (
        <span
          key={i}
          className="plankton absolute rounded-full bg-cyan-200"
          style={{ left: `${p.l}%`, top: `${p.t}%`, width: p.s, height: p.s, animationDelay: `${-p.d}s`, animationDuration: `${p.du}s` }}
        />
      ))}
      {FISH.map((f, i) => (
        <svg
          key={i}
          aria-hidden
          viewBox="0 0 60 28"
          className="fish absolute left-0"
          style={{ top: f.t, width: f.s, opacity: f.o, animationDuration: `${f.du}s`, animationDelay: f.d }}
        >
          <path d="M2 14c9-12 26-12 36 0-10 12-27 12-36 0z" fill="#d9f6ff" />
          <path d="M36 14l20-11v22z" fill="#d9f6ff" />
          <circle cx="12" cy="12" r="1.6" fill="#3d7db1" />
        </svg>
      ))}
    </>
  );
}
