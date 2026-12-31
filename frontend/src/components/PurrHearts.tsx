import type { CSSProperties } from "react";
import styles from "./PurrHearts.module.css";

const OUTLINE = "M49 91C35 80 7 61 6 36C5 17 17 6 31 7C40 8 46 13 50 20C56 11 64 6 74 8C88 11 96 23 94 39C91 61 66 79 49 91Z";
const FILL = "M49 80C38 71 15 56 14 36C13 23 21 14 31 15C40 16 46 23 50 33C55 22 63 14 73 16C83 18 88 27 86 39C83 56 62 70 49 80Z";
const SHADE = "M86 39C83 56 62 70 49 80C44 76 38 71 32 66C56 66 74 50 78 18C85 22 88 29 86 39Z";
const SHINE = "M22 37C21 28 25 22 32 22C35 23 34 27 31 28C28 29 27 33 27 37C26 41 22 41 22 37Z";

/** Where each one starts, as a share of the cat's width, then its size, drift, tilt and wait. */
const hearts = [
  { left: 80, size: 38, drift: -26, tilt: -14, wait: 300, soft: false },
  { left: 90, size: 27, drift: 14, tilt: 12, wait: 1300, soft: true },
  { left: 74, size: 31, drift: -36, tilt: 9, wait: 2200, soft: true },
  { left: 86, size: 40, drift: 10, tilt: -8, wait: 3000, soft: false },
  { left: 79, size: 28, drift: -18, tilt: 15, wait: 3800, soft: false },
];

/** Small die-cut hearts that float up from a purring cat, once each. */
export function PurrHearts() {
  return hearts.map((heart, i) => (
    <svg
      key={i}
      className={styles.heart}
      viewBox="0 0 100 100"
      style={
        {
          left: `${heart.left}%`,
          width: heart.size,
          animationDelay: `${heart.wait}ms`,
          "--drift": `${heart.drift}px`,
          "--tilt": `${heart.tilt}deg`,
          "--ink": heart.soft ? "#ffc6e1" : "var(--pink)",
        } as CSSProperties
      }
    >
      <pattern id={`heart-${i}`} width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
        <circle cx="5.5" cy="5.5" r="3" />
      </pattern>
      <path className={styles.cut} d={OUTLINE} />
      <path d={OUTLINE} />
      <path className={styles.fill} d={FILL} />
      <path d={SHADE} fill={`url(#heart-${i})`} />
      <path d={SHINE} fill="#fff" />
    </svg>
  ));
}
