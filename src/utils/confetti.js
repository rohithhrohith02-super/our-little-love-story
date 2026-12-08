import confetti from "canvas-confetti";

export function triggerRomanticConfetti(intensity = "medium") {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const colors = ["#f43f75", "#fda4c5", "#ffe4ee", "#ffd3c2", "#be185d"];
  const count = intensity === "grand" ? 95 : 48;

  try {
    confetti({
      particleCount: count,
      spread: intensity === "grand" ? 95 : 65,
      origin: { y: 0.62 },
      colors,
      ticks: 180,
      scalar: 1.05,
    });
  } catch {
    // Fallback silently if canvas-confetti is unavailable
  }
}
