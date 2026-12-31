import { useRef, useState } from "react";

export type Ink = "pink" | "teal" | "orange" | "lime";
export type Bit = { id: number; dx: number; dy: number; spin: number; ink: Ink; round: boolean };

const BIT_INKS: Ink[] = ["pink", "teal", "orange", "lime"];
const BIT_COUNT = 8;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** What every sticker does when tapped: re-sticks at the opposite angle and pops confetti. */
export function useRestick(restingTilt: number) {
  const [tilt, setTilt] = useState(restingTilt);
  const [bits, setBits] = useState<Bit[]>([]);
  const nextBitId = useRef(0);

  function restick(el: Element) {
    const from = tilt;
    const to = -tilt;
    setTilt(to);
    if (prefersReducedMotion()) return;

    el.getAnimations().forEach((animation) => animation.cancel());
    el.animate(
      [
        { transform: `rotate(${from}deg) scale(1)` },
        { transform: `rotate(${from}deg) scale(0.9, 0.84)`, offset: 0.22 },
        { transform: `rotate(${to * 0.4}deg) translateY(-6%) scale(1.07)`, offset: 0.58 },
        { transform: `rotate(${to}deg) scale(1)` },
      ],
      { duration: 600, easing: "cubic-bezier(0.3, 1.2, 0.4, 1)" },
    );

    const reach = el.clientWidth * 0.55;
    const burst = Array.from({ length: BIT_COUNT }, (_, i): Bit => {
      const angle = (i / BIT_COUNT) * Math.PI * 2 + Math.random() * 0.5;
      const distance = reach * (0.85 + Math.random() * 0.45);
      return {
        id: nextBitId.current++,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        spin: Math.random() * 360 - 180,
        ink: BIT_INKS[i % BIT_INKS.length],
        round: i % 3 === 0,
      };
    });
    setBits((current) => [...current, ...burst]);
  }

  function removeBit(id: number) {
    setBits((current) => current.filter((bit) => bit.id !== id));
  }

  return { tilt, bits, restick, removeBit };
}
