import { useEffect, useRef, useState } from "react";
import { Cat, CatPeek, Yarn } from "./Cat";
import type { CatPose } from "./Cat";
import { findLedge, findTargets, inTheWay, nudge, shove, tilt, tremble } from "./catTricks";
import type { Point, Target, Undo } from "./catTricks";
import styles from "./CatVisit.module.css";

/**
 * Quiet time before the cat shows up. Add ?cat to the address to see it after
 * 2 seconds, or ?cat=swat, ?cat=cursor, ?cat=chase or
 * ?cat=purr to pick what it does.
 */
const IDLE_MS = 25_000;
const DEMO_IDLE_MS = 2_000;

const ACTIVITY = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
/** Pixels per second. */
const WALK_SPEED = 120;
const RUN_SPEED = 1000;
/** Ignore the tiny drift some mice report while resting. */
const MOVE_THRESHOLD_PX = 6;

/** Yarn first, then the cat this many cat-lengths behind, as in the original animation. */
const YARN_LEAD = 0.75;

const TRICKS = ["swat", "cursor", "chase", "purr"] as const;
type Trick = (typeof TRICKS)[number];
/** Where the outstretched paw is in the swat pose, as a share of the cat's width. */
const PAW = { x: 0.9, y: 0.35 };
type Pose = CatPose | "peek" | "purr";

/**
 * When a visitor stops moving for a while, the cat comes by to push things
 * over, chase yarn or purr. Any activity sends it off and puts everything back.
 */
export function CatVisit() {
  const boxRef = useRef<HTMLDivElement>(null);
  const yarnRef = useRef<HTMLDivElement>(null);
  const ledgeRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<Pose | null>(null);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const demo = new URLSearchParams(location.search).get("cat");
    const idleMs = demo === null ? IDLE_MS : DEMO_IDLE_MS;
    let idleTimer = 0;
    let visit: AbortController | null = null;
    let undo: Undo[] = [];
    let lastTrick: Trick | null = null;
    /** Set while the cat runs, so a startled cat keeps going the same way. */
    let heading: 1 | -1 | null = null;
    let yarnRoll: Animation | null = null;
    let leaving = false;
    let lastX = -1;
    let lastY = -1;
    /** The resting mouse cursor. Null on touch screens and when it has left the window. */
    let cursor: Point | null = null;

    function wait(ms: number, signal: AbortSignal) {
      return new Promise<void>((resolve, reject) => {
        const timer = setTimeout(resolve, ms);
        signal.addEventListener("abort", () => {
          clearTimeout(timer);
          reject(signal.reason);
        });
      });
    }

    async function travel(fromX: number, toX: number, y: number, speed: number, signal?: AbortSignal) {
      const box = boxRef.current!;
      const move = box.animate(
        [{ transform: `translate(${fromX}px, ${y}px)` }, { transform: `translate(${toX}px, ${y}px)` }],
        { duration: (Math.abs(toX - fromX) / speed) * 1000, fill: "forwards" },
      );
      signal?.addEventListener("abort", () => move.pause());
      await Promise.race([
        move.finished,
        new Promise((_, reject) => signal?.addEventListener("abort", () => reject(signal.reason))),
      ]);
    }

    /** While crossing the commit graph, tell it where each paw lands. */
    function leavePrints(signal: AbortSignal) {
      const timer = setInterval(() => {
        const rect = boxRef.current?.getBoundingClientRect();
        if (rect) {
          window.dispatchEvent(
            new CustomEvent("cat-step", { detail: { x: rect.left + rect.width * 0.6, y: rect.bottom - 6 } }),
          );
        }
      }, 250);
      signal.addEventListener("abort", () => clearInterval(timer));
      return () => clearInterval(timer);
    }

    function chooseTrick(cursorInReach: boolean): Trick {
      const possible = TRICKS.filter((trick) => trick !== "cursor" || cursorInReach);
      const asked = possible.find((trick) => trick === demo);
      if (asked) return asked;
      const fresh = possible.filter((trick) => trick !== lastTrick);
      return fresh[Math.floor(Math.random() * fresh.length)];
    }

    /** Walks up to something, taps it twice, then shoves it. */
    async function swat(target: Target | undefined, y: number, stopX: number, signal: AbortSignal) {
      const width = boxRef.current!.offsetWidth;
      setFlip(false);
      setPose("walk");
      await travel(-width, stopX, y, WALK_SPEED, signal);
      setPose("sit");
      await wait(1100, signal);
      if (target) {
        setPose("swat");
        // Matches the swat keyframes in Cat.module.css.
        await wait(500, signal);
        nudge(target);
        await wait(380, signal);
        nudge(target);
        await wait(470, signal);
        undo.push(shove(target));
        await wait(550, signal);
        setPose("sit");
      }
      // Admires its work until someone comes back, up to a point.
      await wait(6000, signal);
      setPose("walk");
      await travel(stopX, innerWidth + 10, y, WALK_SPEED, signal);
    }

    /** Comes in from the nearer side, sits down by the cursor and bats at it. */
    async function swatCursor({ x }: Point, y: number, signal: AbortSignal) {
      const width = boxRef.current!.offsetWidth;
      const reach = width * PAW.x;
      const fromLeft = x > reach && (x < innerWidth / 2 || x + reach > innerWidth);
      const start = fromLeft ? -width : innerWidth + 10;
      const stop = fromLeft ? x - reach : x - width + reach;

      setFlip(!fromLeft);
      setPose("walk");
      await travel(start, stop, y, WALK_SPEED, signal);
      setPose("sit");
      await wait(1300, signal);
      for (const rest of [1500, 700, 2600]) {
        setPose("swat");
        await wait(1900, signal);
        setPose("sit");
        await wait(rest, signal);
      }
      // It never moved. Boring.
      setFlip(fromLeft);
      setPose("walk");
      await travel(stop, start, y, WALK_SPEED, signal);
    }

    /** Crosses the screen after the yarn, clipping things on the way, then back again. */
    async function chase(targets: Target[], y: number, signal: AbortSignal) {
      const box = boxRef.current!;
      const yarn = yarnRef.current!;
      const width = box.offsetWidth;
      const size = yarn.offsetWidth;
      const speed = width * 2.2;
      const lead = width * YARN_LEAD;
      const ground = y + box.offsetHeight - size;

      for (const way of [1, -1] as const) {
        heading = way;
        const from = way === 1 ? -width - lead - size : innerWidth + lead + size;
        const to = way === 1 ? innerWidth + 10 : -width - 10;
        const ahead = way === 1 ? width + lead : -lead - size;
        yarnRoll = yarn.animate(
          [
            { transform: `translate(${from + ahead}px, ${ground}px)` },
            { transform: `translate(${to + ahead}px, ${ground}px)` },
          ],
          { duration: (Math.abs(to - from) / speed) * 1000, fill: "forwards" },
        );
        setFlip(way === -1);
        setPose("chase");
        if (way === 1) {
          for (const target of inTheWay(targets, y, y + box.offsetHeight)) {
            const reach = target.rect.left + Math.min(target.rect.width * 0.3, 120) - from - width;
            const timer = setTimeout(() => undo.push(tilt(target, 0.8)), (reach / speed) * 1000);
            signal.addEventListener("abort", () => clearTimeout(timer));
          }
        }
        await travel(from, to, y, speed, signal);
        setPose(null);
        await wait(700, signal);
      }
      heading = null;
    }

    /** Rises behind an edge, closes its eyes and purrs until the edge buzzes. */
    async function purr(navBottom: number, signal: AbortSignal) {
      const ledge = ledgeRef.current!;
      const head = headRef.current!;
      const { x, y, angle, el } = findLedge(look(), navBottom, ledge.offsetWidth, ledge.offsetHeight);
      ledge.style.transform = `translate(${x}px, ${y - ledge.offsetHeight}px) rotate(${angle}deg)`;

      async function rise(from: string, to: string, duration: number) {
        const move = head.animate([{ translate: from }, { translate: to }], {
          duration,
          easing: "cubic-bezier(0.3, 1.3, 0.5, 1)",
          fill: "forwards",
        });
        await Promise.race([move.finished, wait(duration + 50, signal)]);
      }

      setPose("peek");
      await rise("0 104%", "0 50%", 420);
      await wait(1100, signal);
      await rise("0 50%", "0 0", 480);
      await wait(1300, signal);
      setPose("purr");
      if (el) undo.push(tremble(el));
      await wait(6500, signal);
      undo.splice(0).forEach((fix) => fix());
      setPose("peek");
      await wait(900, signal);
      await rise("0 0", "0 104%", 380);
    }

    function look() {
      return lastX >= 0 ? { x: lastX, y: lastY } : { x: innerWidth / 2, y: innerHeight / 2 };
    }

    async function start() {
      const typing = document.activeElement?.matches("input, textarea");
      if (document.hidden || typing || visit || leaving) return schedule();

      visit = new AbortController();
      const { signal } = visit;
      const box = boxRef.current!;
      const width = box.offsetWidth;
      const height = box.offsetHeight;
      const navBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      const targets = findTargets(look(), navBottom);
      const target = targets.at(0);
      const pawLine = cursor ? cursor.y - width * PAW.y : 0;
      const trick = chooseTrick(cursor !== null && pawLine > navBottom && pawLine + height < innerHeight);
      lastTrick = trick;

      let stopX = innerWidth * 0.45;
      let floor = innerHeight - 6;
      if (target?.kind === "graph") {
        floor = target.rect.top + target.rect.height * 0.72;
      } else if (target) {
        const { rect } = target;
        // Stand beside it, or walk along its top edge when it fills the screen.
        const beside = rect.left > width * 0.75;
        stopX = beside ? rect.left - width * 0.9 : rect.left + rect.width * 0.1;
        floor = beside || trick === "chase" ? rect.bottom : rect.top + 8;
      }
      let y = Math.min(Math.max(floor, navBottom + height + 8), innerHeight - 4) - height;
      if (trick === "cursor") y = pawLine;

      try {
        if (trick === "purr") {
          await purr(navBottom, signal);
        } else if (trick === "chase") {
          await chase(targets, y, signal);
        } else if (trick === "cursor" && cursor) {
          await swatCursor(cursor, y, signal);
        } else if (target?.kind === "graph") {
          setFlip(false);
          setPose("walk");
          const stop = leavePrints(signal);
          await travel(-width, innerWidth + 10, y, WALK_SPEED, signal);
          stop();
        } else {
          await swat(target, y, stopX, signal);
        }
        setPose(null);
      } catch {
        // Caught in the act.
        leaving = true;
        if (trick === "purr") {
          const head = headRef.current!;
          await head.animate([{ translate: getComputedStyle(head).translate }, { translate: "0 104%" }], {
            duration: 160,
            fill: "forwards",
          }).finished;
        } else {
          yarnRoll?.updatePlaybackRate(2.5);
          const x = box.getBoundingClientRect().left;
          const right = heading ? heading === 1 : x + width / 2 > innerWidth / 2;
          setFlip(!right);
          setPose("run");
          await travel(x, right ? innerWidth + 10 : -width - 10, y, RUN_SPEED);
          heading = null;
        }
        leaving = false;
        setPose(null);
      }
    }

    function schedule() {
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(start, idleMs);
    }

    function wake() {
      visit?.abort();
      visit = null;
      undo.splice(0).forEach((fix) => fix());
      schedule();
    }

    function onLeave() {
      cursor = null;
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType === "mouse") cursor = { x: event.clientX, y: event.clientY };
      if (lastX >= 0 && Math.hypot(event.clientX - lastX, event.clientY - lastY) < MOVE_THRESHOLD_PX) return;
      lastX = event.clientX;
      lastY = event.clientY;
      wake();
    }

    const options = { passive: true, capture: true };
    ACTIVITY.forEach((name) => window.addEventListener(name, wake, options));
    // Page scrolls only. The commit graph scrolls itself to today when its data loads.
    document.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", onMove, options);
    document.addEventListener("visibilitychange", wake);
    document.documentElement.addEventListener("mouseleave", onLeave);
    schedule();

    return () => {
      ACTIVITY.forEach((name) => window.removeEventListener(name, wake, options));
      document.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", onMove, options);
      document.removeEventListener("visibilitychange", wake);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      wake();
      clearTimeout(idleTimer);
    };
  }, []);

  const peeking = pose === "peek" || pose === "purr";
  return (
    <div data-pose={pose ?? "away"} aria-hidden="true">
      <div ref={yarnRef} className={styles.yarn}>
        <div className={styles.hop}>
          <div className={styles.roll}>
            <Yarn />
          </div>
        </div>
      </div>
      <div ref={boxRef} className={styles.box}>
        {pose && !peeking ? (
          <div className={flip ? styles.flip : undefined}>
            <Cat pose={pose} />
          </div>
        ) : null}
      </div>
      <div ref={ledgeRef} className={styles.ledge} data-peeking={peeking}>
        <div ref={headRef}>
          <div className={pose === "purr" ? styles.purr : undefined}>
            <CatPeek happy={pose === "purr"} />
          </div>
        </div>
      </div>
    </div>
  );
}
