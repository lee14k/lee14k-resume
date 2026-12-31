import type { CSSProperties } from "react";
import styles from "./Confetti.module.css";
import type { Bit } from "./useRestick";

/** Pops out from behind a sticker. The parent needs a position and its own stacking context. */
export function Confetti({ bits, onDone }: { bits: Bit[]; onDone: (id: number) => void }) {
  return bits.map((bit) => (
    <i
      key={bit.id}
      className={`${styles.bit} ${styles[bit.ink]} ${bit.round ? styles.round : ""}`}
      style={
        {
          "--dx": `${bit.dx}px`,
          "--dy": `${bit.dy}px`,
          "--spin": `${bit.spin}deg`,
        } as CSSProperties
      }
      onAnimationEnd={() => onDone(bit.id)}
    />
  ));
}
