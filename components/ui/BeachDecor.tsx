import BeachTide from "./BeachTide";
import Parallax from "@/components/motion/Parallax";
import { Crab } from "./SeaLife";

// Dekorasi pasir: butiran halus + bintang laut & kerang kecil.
export default function BeachDecor() {
  return (
    <>
      <div className="sand-grain absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,transparent,black_90px)]" />
      <BeachTide />
      <Parallax speed={0.14} className="absolute inset-0"><svg className="absolute bottom-10 left-[4%] hidden w-14 rotate-[-18deg] opacity-80 sm:block" viewBox="0 0 48 48" aria-hidden>
        <path d="M24 3l5.5 14.5L45 18l-12 9.5 4.2 15L24 34l-13.2 8.5 4.2-15L3 18l15.500-.5z" fill="#ffc2b0" stroke="#f08f7a" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="24" cy="23" r="1.6" fill="#fff" opacity=".8" /><circle cx="24" cy="14" r="1.2" fill="#fff" opacity=".7" /><circle cx="15" cy="21" r="1.2" fill="#fff" opacity=".7" /><circle cx="33" cy="21" r="1.2" fill="#fff" opacity=".7" />
      </svg></Parallax>
      <Parallax speed={-0.06} className="absolute inset-0"><svg className="absolute right-[6%] top-24 hidden w-12 rotate-12 opacity-80 sm:block" viewBox="0 0 48 44" aria-hidden>
        <path d="M24 4C11 4 4 16 5 30c1 8 9 12 19 12s18-4 19-12C44 16 37 4 24 4z" fill="#fffaf2" stroke="#ecd3b4" strokeWidth="1.5" />
        <path d="M24 6v35M15 9l4 32M33 9l-4 32M9 16l8 25M39 16l-8 25" stroke="#f0c9a6" strokeWidth="1.2" fill="none" />
      </svg></Parallax>
      <Crab bottom="6%" dur={46} delay={14} />
    </>
  );
}
