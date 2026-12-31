import type { CSSProperties, ReactNode } from "react";
import styles from "./Cat.module.css";
import { RUN, YARN_STRANDS } from "./catFrames";
import { FAR_EAR, FRONT_LEG, HEAD, HIND_LEG, TAIL } from "./catShapes";

/** Chase and run share the same drawings. Run plays them faster. */
export type CatPose = "walk" | "chase" | "run" | "sit" | "swat";

const WALK_BODY =
  "M289 194C305 204 330 218 348 219C370 216 400 196 441 180C480 167 540 162 613 161C668 162 692 210 686 262C680 320 640 352 600 347C575 343 562 333 545 336C480 357 430 378 376 382C330 382 270 372 246 330L237 312L240 240Z";
const SIT_BODY =
  "M316 214C299 240 295 268 299 304C304 345 318 372 344 388C385 408 418 424 436 442C402 444 398 484 432 484L556 484C594 484 614 462 613 420C610 334 522 292 446 232C404 194 396 150 362 110Z";
const SIT_TAIL = "M580 462C680 488 762 474 790 408C800 380 792 358 780 346";

/** A thick round line, for the curled tail. The width is a variable so the white layers can add to it. */
function Limb({ d, w, className }: { d: string; w: number; className?: string }) {
  return <path className={`${styles.limb} ${className ?? ""}`} d={d} style={{ "--w": `${w}px` } as CSSProperties} />;
}

type LegProps = { name: string; hind?: boolean; x: number; y: number };

/**
 * One of the logo's own legs, turned from its leaping angle to point straight
 * down, and hung from a round joint so it can swing without opening a gap.
 */
function Leg({ name, hind, x, y }: LegProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`${styles.leg} ${styles[name]}`}>
        <circle r={hind ? 54 : 34} />
        <g transform={hind ? "rotate(62) translate(-622 -298)" : "rotate(-67) translate(-285 -338)"}>
          <path d={hind ? HIND_LEG : FRONT_LEG} />
        </g>
      </g>
    </g>
  );
}

/**
 * Stacks one drawing three ways: a white die-cut edge, the darker far side,
 * then the near side with the logo's thin white gap around it.
 */
function Layers({ near, far, face }: { near: ReactNode; far: ReactNode; face: ReactNode }) {
  return (
    <>
      <g className={styles.edge}>
        {far}
        {near}
      </g>
      <g className={styles.far}>{far}</g>
      <g className={styles.gap}>{near}</g>
      <g className={styles.near}>{near}</g>
      {face}
    </>
  );
}

function Face() {
  return (
    <>
      <ellipse className={styles.eye} cx="186" cy="229" rx="6.5" ry="9" fill="#fff" />
      <path
        className={styles.whiskers}
        d="M152 254L128 246M149 264H128M151 275L137 281M200 248C186 253 174 257 173 263C174 270 190 276 207 282M174 263H207"
      />
    </>
  );
}

/** The run cycle, one drawing at a time, held for a beat each like the original animation. */
const runCycle = RUN.map((frame, i) => (
  <g key={i} className={styles.frame} style={{ "--i": i } as CSSProperties}>
    <g className={styles.edge}>
      <path d={frame.far} />
      <path d={frame.near} />
    </g>
    <g className={styles.far}>
      <path d={frame.far} />
    </g>
    <g className={styles.near}>
      <path d={frame.near} />
    </g>
    <path d={frame.whiskers} fill="#d94918" />
    <path d={frame.eye} fill="#fff" />
  </g>
));

const poses = {
  walk: (
    <Layers
      far={
        <>
          <path d={FAR_EAR} />
          <Leg name="frontFar" x={326} y={304} />
          <Leg name="hindFar" x={600} y={302} hind />
        </>
      }
      near={
        <>
          <path className={styles.tail} d={TAIL} />
          <path d={WALK_BODY} />
          <path d={HEAD} />
          <Leg name="frontNear" x={300} y={304} />
          <Leg name="hindNear" x={592} y={302} hind />
        </>
      }
      face={<Face />}
    />
  ),
  // Set forward, so the nose stops where the walking cat's does.
  sit: (
    <g transform="translate(-86 0)">
    <Layers
      far={
        <>
          <g className={styles.sitHead}>
            <path d={FAR_EAR} />
          </g>
          <Leg name="frontFar" x={338} y={302} />
        </>
      }
      near={
        <>
          <Limb className={styles.sitTail} d={SIT_TAIL} w={42} />
          <path d={SIT_BODY} />
          <g className={styles.sitHead}>
            <path d={HEAD} />
          </g>
          <Leg name="frontNear" x={346} y={302} />
        </>
      }
      face={
        <g className={styles.sitHead}>
          <Face />
        </g>
      }
    />
    </g>
  ),
  chase: runCycle,
  run: runCycle,
};

/** The Orange Cat Media cat, facing right. */
export function Cat({ pose }: { pose: CatPose }) {
  return (
    <svg className={`${styles.cat} ${styles[pose]}`} viewBox="0 0 900 500" aria-hidden="true">
      <g transform="translate(900 0) scale(-1 1)" strokeLinecap="round" strokeLinejoin="round">
        {pose === "swat" ? poses.sit : poses[pose]}
      </g>
    </svg>
  );
}

/**
 * The squinting drawing from the run, seen only from the chin up: from behind
 * an edge it reads as a cat settled down there, ears, back and tail showing.
 */
export function CatPeek({ happy }: { happy: boolean }) {
  const { near, far, eye, whiskers } = RUN[4];
  return (
    <svg className={styles.cat} viewBox="20 21 860 176" aria-hidden="true">
      <g transform="translate(900 0) scale(-1 1)" strokeLinejoin="round">
        <Layers far={<path d={far} />} near={<path d={near} />} face={<path d={whiskers} fill="#d94918" />} />
        {happy ? <path d={eye} fill="#fff" /> : <ellipse cx="136" cy="127" rx="6.5" ry="9" fill="#fff" />}
      </g>
    </svg>
  );
}

export function Yarn() {
  return (
    <svg className={styles.yarn} viewBox="-56 -56 112 112" aria-hidden="true">
      <circle r="50" fill="#3395e4" stroke="#fff" strokeWidth="10" paintOrder="stroke" />
      <path d={YARN_STRANDS} transform="scale(0.9)" fill="none" stroke="#257fc7" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
