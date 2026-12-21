import Parallax from "@/components/motion/Parallax";
import { BubbleStream, Jellyfish, School, WhalePass } from "./SeaLife";

// Zona remang: sinar yang meredup, plankton bercahaya, paus jauh di latar,
// sekawanan ikan, ubur-ubur bercahaya, dan tiang gelembung.
// Posisi dibuat deterministik (bukan Math.random) agar server & klien sama.
const h = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
};
const PLANKTON = Array.from({ length: 34 }, (_, i) => ({
  l: Math.round(h(i + 1) * 100),
  t: Math.round(h(i + 40) * 100),
  s: 2 + Math.round(h(i + 80) * 4),
  d: Math.round(h(i + 120) * 90) / 10,
  du: 9 + Math.round(h(i + 160) * 80) / 10,
}));

export default function TwilightDecor() {
  return (
    <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_110px)]">
      <Parallax speed={-0.1} className="absolute inset-0">
        {[8, 30, 58, 80].map((l, i) => (
          <span
            key={i}
            className="light-ray absolute -top-10 h-[60%] w-24 bg-gradient-to-b from-transparent via-white/15 to-transparent blur-2xl"
            style={{ left: `${l}%`, transform: `rotate(${14 + i * 2}deg)`, animationDelay: `${-i * 3}s` }}
          />
        ))}
        <WhalePass top="44%" dur={130} delay={40} opacity={0.13} width={460} />
      </Parallax>

      <Parallax speed={0.08} className="absolute inset-0">
        {PLANKTON.map((p, i) => (
          <span
            key={i}
            className="plankton absolute rounded-full bg-cyan-200"
            style={{ left: `${p.l}%`, top: `${p.t}%`, width: p.s, height: p.s, animationDelay: `${-p.d}s`, animationDuration: `${p.du}s` }}
          />
        ))}
      </Parallax>

      <Parallax speed={0.16} className="absolute inset-0">
        <Jellyfish left="90%" top="16%" size={78} color="#8be9ff" dur={18} delay={2} opacity={0.8} />
        <Jellyfish left="2%" top="46%" size={64} color="#b8b0ff" dur={23} delay={8} opacity={0.75} />
        <Jellyfish left="58%" top="74%" size={56} color="#9af5e0" dur={20} delay={13} opacity={0.7} />
      </Parallax>

      <Parallax speed={0.22} className="absolute inset-0">
        <School top="22%" count={6} size={46} dur={44} delay={6} opacity={0.5} />
        <School top="58%" count={7} size={40} dur={56} delay={30} reverse opacity={0.45} />
        <School top="84%" count={4} size={64} dur={70} delay={50} opacity={0.4} />
      </Parallax>

      <BubbleStream left="9%" delay={1} />
      <BubbleStream left="47%" delay={5} count={6} />
      <BubbleStream left="95%" delay={3} count={6} />
    </div>
  );
}
