import confetti from 'canvas-confetti';

export function fireCelebrationConfetti() {
  if (typeof window === 'undefined') return;
  const prefersReduced = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReduced) return;

  const colors = ['#F59E0B', '#38BDF8', '#A78BFA', '#34D399', '#FB923C'];

  confetti({
    particleCount: 70,
    spread: 75,
    origin: { y: 0.65 },
    colors,
  });

  setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.65 },
      colors,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.65 },
      colors,
    });
  }, 240);
}
