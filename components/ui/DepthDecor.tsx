import Parallax from "@/components/motion/Parallax";
import SeaFloor from "./SeaFloor";
import { BubbleStream, Jellyfish, School } from "./SeaLife";

// Air dangkal: berkas cahaya, ubur-ubur pastel, ikan kecil, dan tiang gelembung.
// Dibungkus mask supaya tepi atas section tetap polos (menyatu dengan gelombang).
const RAYS = [
  { left: "6%", w: 90, rot: 16, d: "0s" },
  { left: "26%", w: 60, rot: 20, d: "-3s" },
  { left: "52%", w: 110, rot: 14, d: "-6s" },
  { left: "76%", w: 70, rot: 19, d: "-9s" },
];

export default function DepthDecor() {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#c9e9ee]/70" />
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_110px)]">
        <Parallax speed={-0.08} className="absolute inset-0">
          {RAYS.map((r, i) => (
            <span
              key={i}
              className="light-ray absolute -top-16 h-[75%] bg-gradient-to-b from-transparent via-white/40 to-transparent blur-2xl"
              style={{ left: r.left, width: r.w, transform: `rotate(${r.rot}deg)`, animationDelay: r.d }}
            />
          ))}
        </Parallax>
        <Parallax speed={0.1} className="absolute inset-0">
          <Jellyfish left="86%" top="22%" size={64} color="#ffc4de" dur={17} delay={3} opacity={0.75} />
          <Jellyfish left="3%" top="58%" size={52} color="#c9c4ff" dur={21} delay={9} opacity={0.7} />
          <Jellyfish left="46%" top="82%" size={44} color="#bff0e0" dur={19} delay={5} opacity={0.65} />
        </Parallax>
        <Parallax speed={0.18} className="absolute inset-0">
          <School top="30%" count={4} size={46} dur={46} delay={5} color="#ffc98a" opacity={0.85} />
          <School top="68%" count={5} size={40} dur={58} delay={25} reverse color="#8fcbff" opacity={0.8} />
        </Parallax>
        <BubbleStream left="12%" delay={0} />
        <BubbleStream left="63%" delay={4} count={6} />
        <BubbleStream left="93%" delay={2} count={5} />
      </div>
      <SeaFloor />
    </>
  );
}
