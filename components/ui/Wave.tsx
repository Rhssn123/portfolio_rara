// Gelombang pembatas di tepi atas sebuah section.
// Warnanya mengikuti `text-*` (fill-current), samakan dengan warna section-nya.
export default function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      style={{ transform: "translateY(calc(-100% + 2px))" }}
      className={`pointer-events-none absolute inset-x-0 top-0 z-[1] h-8 w-full fill-current sm:h-14 ${className}`}
    >
      <path d="M0 44C180 8 340 8 520 36s360 40 540 12 260-28 380-8V80H0Z" />
    </svg>
  );
}
