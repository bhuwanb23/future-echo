export function getParticleBudget() {
  if (typeof window === "undefined") return 1200;
  const isMobile = window.innerWidth < 768 || /Mobi|Android/i.test(navigator.userAgent);
  const lowEnd = navigator.hardwareConcurrency ? navigator.hardwareConcurrency <= 4 : false;
  if (isMobile) return lowEnd ? 500 : 800;
  return lowEnd ? 1500 : 2400;
}