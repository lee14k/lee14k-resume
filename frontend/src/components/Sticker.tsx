import type { CSSProperties } from "react";
import { Confetti } from "./Confetti";
import styles from "./Sticker.module.css";
import { useRestick } from "./useRestick";
import type { Ink } from "./useRestick";

type StickerProps = {
  src: string;
  width: number;
  height: number;
  /** Resting rotation in degrees. Each tap re-sticks it at the opposite angle. */
  tilt: number;
  /** Color of the halftone dot patch printed behind the sticker. */
  dot: Ink;
  /** Sizing from the parent section. */
  className?: string;
};

export function Sticker({ src, width, height, tilt: restingTilt, dot, className }: StickerProps) {
  const { tilt, bits, restick, removeBit } = useRestick(restingTilt);

  return (
    <span className={`${styles.sticker} ${styles[dot]} ${className ?? ""}`}>
      <img
        className={styles.img}
        src={src}
        alt=""
        aria-hidden="true"
        data-cat="sticker"
        width={width}
        height={height}
        draggable={false}
        style={{ "--tilt": `${tilt}deg` } as CSSProperties}
        onClick={(event) => restick(event.currentTarget)}
      />
      <Confetti bits={bits} onDone={removeBit} />
    </span>
  );
}
