// Air dangkal: berkas cahaya yang menembus permukaan + gradasi makin dalam.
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
      {RAYS.map((r, i) => (
        <span
          key={i}
          className="light-ray absolute -top-16 h-[75%] bg-gradient-to-b from-white/70 via-white/20 to-transparent blur-2xl"
          style={{ left: r.left, width: r.w, transform: `rotate(${r.rot}deg)`, animationDelay: r.d }}
        />
      ))}
    </>
  );
}
