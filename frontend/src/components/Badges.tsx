import type { CSSProperties, ReactNode } from "react";
import { profile } from "../content/profile";
import type { BadgeArt } from "../content/profile";
import styles from "./Badges.module.css";
import { Confetti } from "./Confetti";
import { useRestick } from "./useRestick";

/** Each drawing is a solid black shape with color laid on top, so the ink line
    varies in weight like the other stickers. `shade` is a halftone fill. */
const art: Record<BadgeArt, (shade: string) => ReactNode> = {
  box: (shade) => (
    <>
      <path d="M17 60L103 26L186 50L183 143L99 187L18 151Z" />
      <path d="M33 63L103 36L167 55L98 84Z" fill="#f3d6a4" />
      <path d="M27 74L91 95L91 173L29 144Z" fill="#dcab6b" />
      <path d="M103 96L175 64L172 135L104 171Z" fill="#b98148" />
      <path d="M175 64L172 135L104 171L104 150Z" fill={shade} />
      <path d="M59 53L78 46L142 65L142 100L123 109L123 73Z" />
      <path d="M66 54L78 50L134 67L124 71Z" fill="#fff6e0" />
      <path d="M128 78L137 74L137 97L128 101Z" fill="#e6d3ad" />
      <path d="M43 135L43 115L36 113L47 97L58 120L51 118L52 139Z" />
      <path d="M67 146L67 126L60 124L71 107L82 131L75 128L76 150Z" />
    </>
  ),
  cap: (shade) => (
    <>
      <path d="M44 88L46 142Q102 184 160 138L159 86L104 104Z" />
      <path d="M56 110L104 131L149 107L149 132Q102 163 56 136Z" fill="#33478a" />
      <path d="M104 131L149 107L149 132Q128 147 104 149Z" fill={shade} />
      <path d="M3 75L100 28L198 71L104 121Z" />
      <path d="M27 75L100 40L174 71L104 105Z" fill="#4a63b5" />
      <path d="M27 75L100 40L117 47L46 84Z" fill="#7d93d8" />
      <path d="M100 71L170 84Q177 86 177 95V130" fill="none" stroke="#000" strokeWidth="13" />
      <path d="M100 71L170 84Q177 86 177 95V130" fill="none" stroke="#f6b92f" strokeWidth="5" />
      <ellipse cx="100" cy="70" rx="12" ry="8" />
      <ellipse cx="99" cy="68" rx="7" ry="3.5" fill="#f6b92f" />
      <path d="M164 122H189L197 177L157 175Z" />
      <path d="M170 135H184L189 169L180 164L177 169L172 164L165 168Z" fill="#f6b92f" />
      <path d="M170 128H184V131H170Z" fill="#f6b92f" />
    </>
  ),
  flask: (shade) => (
    <>
      <path d="M70 11H133Q140 13 136 29L128 35V74L184 160Q193 187 168 189H34Q9 187 20 160L74 75V35L66 29Q63 13 70 11Z" />
      <path d="M76 19H126L125 26H77Z" fill="#fff" />
      <path d="M84 36H116V79L170 164Q174 175 162 176H43Q30 175 35 163L84 80Z" fill="#e3f1f5" />
      <path d="M58 122Q79 110 100 122T144 122L170 164Q174 175 162 176H43Q30 175 35 163Z" fill="#5fae3a" />
      <path d="M58 122Q79 110 100 122T144 122L151 133Q124 144 100 134T52 133Z" fill="#9ad866" />
      <path d="M144 122L170 164Q174 175 162 176H92Q140 168 136 124Z" fill={shade} />
      <path d="M55 120Q79 105 100 119T147 119L149 126Q122 134 100 125T53 127Z" />
      <path d="M91 42H97V82L80 108L74 107L91 80Z" fill="#fff" />
      <circle cx="108" cy="98" r="8" />
      <circle cx="107" cy="97" r="3.5" fill="#9ad866" />
      <circle cx="104" cy="68" r="5" />
      <path d="M45 158L64 157V163L43 164ZM55 143L69 142V147L52 149Z" />
    </>
  ),
  fly: (shade) => (
    <>
      <path
        d="M84 68L54 58L44 32M116 68L146 58L156 32M80 80L44 82L18 102M120 80L156 82L182 102M88 100L66 140L62 190M112 100L134 140L138 190"
        fill="none"
        stroke="#000"
        strokeWidth="8"
      />
      <path d="M96 78C54 82 12 126 20 160C28 186 76 164 100 104Z" />
      <path d="M104 78C146 82 188 126 180 160C172 186 124 164 100 104Z" />
      <path d="M88 90C58 96 26 132 30 155C38 170 72 146 92 104Z" fill="#dcecf1" />
      <path d="M112 90C142 96 174 132 170 155C162 170 128 146 108 104Z" fill="#dcecf1" />
      <path d="M84 98Q52 116 38 150L42 151Q58 122 86 102ZM116 98Q148 116 162 150L158 151Q142 122 114 102Z" />
      <path d="M100 88C133 90 134 132 123 164C115 187 85 187 77 164C66 132 67 90 100 88Z" />
      <path d="M100 98C121 100 124 116 122 128Q100 137 78 128C76 116 79 100 100 98Z" fill="#e9ab5c" />
      <path d="M79 137Q100 146 121 137L118 151Q100 159 82 151Z" fill="#e9ab5c" />
      <path d="M110 99C121 103 124 116 122 128Q115 131 107 132ZM112 141L121 137L118 151L108 154Z" fill={shade} />
      <ellipse cx="100" cy="76" rx="28" ry="25" />
      <ellipse cx="99" cy="75" rx="20" ry="17" fill="#c98743" />
      <path d="M89 66L92 82L88 82ZM100 64L102 82H98ZM111 66L112 82L108 82Z" />
      <path d="M93 26L84 8L91 10L99 25ZM107 26L116 8L109 10L101 25Z" />
      <path d="M100 23C132 14 140 34 131 52C124 64 76 64 69 52C60 34 68 14 100 23Z" />
      <path d="M100 32L108 48L100 56L92 48Z" fill="#c98743" />
      <path d="M93 30C78 22 68 32 76 47C83 56 92 50 95 40Z" fill="#dc2f2a" />
      <path d="M107 30C122 22 132 32 124 47C117 56 108 50 105 40Z" fill="#dc2f2a" />
      <path d="M88 31C79 28 75 34 78 40Q81 33 88 31ZM112 31C108 32 106 36 106 40Q109 33 118 31Z" fill="#ff8d7f" />
    </>
  ),
};

const tilts = [-5, 4, -3, 6];

function Badge({ name, tilt: restingTilt }: { name: BadgeArt; tilt: number }) {
  const { tilt, bits, restick, removeBit } = useRestick(restingTilt);
  const shadeId = `shade-${name}`;
  const drawing = art[name](`url(#${shadeId})`);
  return (
    <div className={styles.sticker}>
      <svg
        className={styles.art}
        data-cat="sticker"
        viewBox="0 0 200 200"
        aria-hidden="true"
        style={{ "--tilt": `${tilt}deg` } as CSSProperties}
        onClick={(event) => restick(event.currentTarget)}
      >
        <pattern id={shadeId} width="6.5" height="6.5" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
          <circle cx="3.25" cy="3.25" r="2.2" />
        </pattern>
        {/* The drawing again, swollen and white: the die-cut border. */}
        <g className={styles.cut}>{drawing}</g>
        <g strokeLinejoin="round" strokeLinecap="round">
          {drawing}
        </g>
      </svg>
      <Confetti bits={bits} onDone={removeBit} />
    </div>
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
