// Satu pendengar scroll untuk semua efek gerak (hemat performa).
type Fn = () => void;
const subs = new Set<Fn>();
let ticking = false;
let bound = false;

function tick() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    subs.forEach((f) => f());
  });
}

export function subscribe(fn: Fn) {
  if (!bound) {
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    bound = true;
  }
  subs.add(fn);
  fn();
  return () => {
    subs.delete(fn);
  };
}

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
