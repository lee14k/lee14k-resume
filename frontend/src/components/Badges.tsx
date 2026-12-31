import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { profile } from "../content/profile";
import type { BadgeArt } from "../content/profile";
import styles from "./Badges.module.css";

/** Pie-cut eyes and a grin, like the other stickers. (x, y) is the point between the eyes. */
function Face({ x, y, wink = false }: { x: number; y: number; wink?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="-9" cy="0" rx="4.5" ry="7" fill="#111" stroke="none" />
      <path d="M-9 0l7-5v6z" fill="#fff" stroke="none" />
      {wink ? (
        <path d="M4 1q6-6 12 0" fill="none" />
      ) : (
        <>
          <ellipse cx="9" cy="0" rx="4.5" ry="7" fill="#111" stroke="none" />
          <path d="M9 0l7-5v6z" fill="#fff" stroke="none" />
        </>
      )}
      <path d="M-9 11q9 11 18 0z" fill="#fff" />
    </g>
  );
}

/** `cut` is the outline that gets the white die-cut border. */
const art: Record<BadgeArt, { cut: string; body: ReactNode }> = {
  box: {
    cut: "M22 46L34 26H86L98 46V100H22Z",
    body: (
      <>
        <path d="M22 46L34 26H86L98 46Z" fill="#ffb27a" />
        <path d="M22 46H98V100H22Z" fill="#ff7a1a" />
        <path d="M51 46L54 26H66L69 46V58H51Z" fill="#fff" />
        <Face x={60} y={72} />
      </>
    ),
  },
  cap: {
    cut: "M60 24L108 44L88 53V84Q60 100 32 84V53L12 44ZM94 50h10v36h-10z",
    body: (
      <>
        <path d="M32 50V84Q60 100 88 84V50Z" fill="#2ec4b6" />
        <Face x={60} y={71} wink />
        <path d="M60 24L108 44L60 64L12 44Z" fill="#17877d" />
        <path d="M60 44L99 51V74" fill="none" />
        <path d="M94 74H104L106 88H92Z" fill="#ff7a1a" />
      </>
    ),
  },
  flask: {
    cut: "M46 18H74V44L100 92Q102 102 92 102H28Q18 102 20 92L46 44Z",
    body: (
      <>
        <path d="M49 22V46L23 92Q20 102 30 102H90Q100 102 97 92L71 46V22Z" fill="#fff" />
        <path d="M39 64Q50 57 60 64T81 64L97 92Q100 102 90 102H30Q20 102 23 92Z" fill="#c8f07a" />
        <path d="M44 18H76V26H44Z" fill="#fff" />
        <circle cx="60" cy="50" r="3.5" fill="#c8f07a" />
        <circle cx="66" cy="38" r="2.5" fill="#c8f07a" />
        <Face x={60} y={79} />
      </>
    ),
  },
  fly: {
    cut: "M60 26C74 26 82 36 80 46C98 38 112 50 106 64C100 76 88 76 78 72C78 92 70 106 60 106C50 106 42 92 42 72C32 76 20 76 14 64C8 50 22 38 40 46C38 36 46 26 60 26Z",
    body: (
      <>
        <path d="M68 58C82 40 110 44 106 62C102 76 84 76 68 64Z" fill="#cdf3ef" />
        <path d="M52 58C38 40 10 44 14 62C18 76 36 76 52 64Z" fill="#cdf3ef" />
        <path d="M60 58C74 58 79 70 77 82C75 97 68 106 60 106C52 106 45 97 43 82C41 70 46 58 60 58Z" fill="#e9a566" />
        <path d="M44 78H76M46 90H74" fill="none" />
        <path d="M50 27L45 16M70 27L75 16" fill="none" />
        <ellipse cx="60" cy="46" rx="21" ry="18" fill="#e9a566" />
        <circle cx="47" cy="38" r="12" fill="#ff4b3e" />
        <circle cx="73" cy="38" r="12" fill="#ff4b3e" />
        <path d="M44 38a4 6 0 1 0 8 0a4 6 0 1 0-8 0M68 38a4 6 0 1 0 8 0a4 6 0 1 0-8 0" fill="#111" stroke="none" />
        <path d="M48 38l6-5v6zM72 38l6-5v6z" fill="#fff" stroke="none" />
        <path d="M52 53q8 9 16 0z" fill="#fff" />
      </>
    ),
  },
};

const tilts = [-5, 4, -3, 6];

function Badge({ name, tilt: restingTilt }: { name: BadgeArt; tilt: number }) {
  const [tilt, setTilt] = useState(restingTilt);
  const { cut, body } = art[name];
  return (
    <svg
      className={styles.art}
      viewBox="0 0 120 120"
      aria-hidden="true"
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      onClick={() => setTilt(-tilt)}
    >
      <path d={cut} fill="#fff" stroke="#fff" strokeWidth="15" strokeLinejoin="round" />
      <g stroke="#111" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        {body}
      </g>
    </svg>
  );
}

/** Four facts, each with its own small sticker. Tap a sticker to tilt it the other way. */
export function Badges() {
  return (
    <ul className={styles.badges}>
      {profile.badges.map((badge, i) => (
        <li key={badge.art}>
          <Badge name={badge.art} tilt={tilts[i % tilts.length]} />
          <strong>{badge.title}</strong>
          <span>{badge.detail}</span>
        </li>
      ))}
    </ul>
  );
}
