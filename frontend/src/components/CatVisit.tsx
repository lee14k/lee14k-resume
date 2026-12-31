import { useEffect, useRef, useState } from "react";
import { Cat } from "./Cat";
import type { CatPose } from "./Cat";
import styles from "./CatVisit.module.css";

/** Quiet time before the cat shows up. Add ?cat to the address to see it after 2 seconds. */
const IDLE_MS = 25_000;
const DEMO_IDLE_MS = 2_000;

const ACTIVITY = ["pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;
/** Pixels per second. */
const WALK_SPEED = 120;
const RUN_SPEED = 1000;
/** Ignore the tiny drift some mice report while resting. */
const MOVE_THRESHOLD_PX = 6;

type Kind = "sticker" | "shot" | "graph";
type Target = { el: HTMLElement; kind: Kind; rect: DOMRect };

/** The cat only bothers things that are almost fully on screen, below the sticky nav. */
function pickTarget(top: number): Target | null {
  const found: Target[] = [];
  for (const el of document.querySelectorAll<HTMLElement>("[data-cat]")) {
    const rect = el.getBoundingClientRect();
    const shown = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, top);
    if (rect.height > 0 && shown / rect.height > 0.8) {
      found.push({ el, kind: el.dataset.cat as Kind, rect });
    }
  }
  return found.length ? found[Math.floor(Math.random() * found.length)] : null;
}

/** A small wobble for each exploratory tap. */
function nudge({ el }: Target) {
  el.animate([{ rotate: "0deg" }, { rotate: "2.5deg", offset: 0.35 }, { rotate: "-1deg", offset: 0.7 }, { rotate: "0deg" }], 320);
}

/** Knocks the target over and returns a function that puts it back. */
function knock({ el, kind, rect }: Target): () => void {
  const now = getComputedStyle(el).transform;
  const from = now === "none" ? "rotate(0deg)" : now;
  const drop = innerHeight - rect.top + 80;

  const fall =
    kind === "shot"
      ? // Hangs crooked from its top right corner.
        el.animate(
          [
            { transform: from, transformOrigin: "96% 4%" },
            { transform: "rotate(-15deg)", transformOrigin: "96% 4%", offset: 0.3 },
            { transform: "rotate(-5deg)", transformOrigin: "96% 4%", offset: 0.55 },
            { transform: "rotate(-11deg)", transformOrigin: "96% 4%", offset: 0.8 },
            { transform: "rotate(-9deg)", transformOrigin: "96% 4%" },
          ],
          { duration: 1300, easing: "ease-in-out", fill: "forwards" },
        )
      : el.animate(
          [
            { transform: from },
            { transform: "translate(16px, -20px) rotate(28deg)", offset: 0.22, easing: "cubic-bezier(0.5, 0, 0.9, 0.5)" },
            { transform: `translate(60px, ${drop}px) rotate(150deg)` },
          ],
          { duration: 1000, fill: "forwards" },
        );

  return () => {
    fall.cancel();
    el.animate(
      kind === "shot"
        ? [{ transform: "rotate(-9deg)", transformOrigin: "96% 4%" }, { transform: from, transformOrigin: "96% 4%" }]
        : [
            { transform: `${from} scale(0)` },
            { transform: `${from} scale(1.12)`, offset: 0.6 },
            { transform: from },
          ],
      { duration: 480, easing: "cubic-bezier(0.3, 1.2, 0.4, 1)" },
    );
  };
}

/**
 * When a visitor stops moving for a while, the cat walks in and knocks
 * something over. Any activity sends it running and puts everything back.
 */
export function CatVisit() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<CatPose | null>(null);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const idleMs = new URLSearchParams(location.search).has("cat") ? DEMO_IDLE_MS : IDLE_MS;
    let idleTimer = 0;
    let visit: AbortController | null = null;
    let putBack: (() => void) | null = null;
    let leaving = false;
    let lastX = -1;
    let lastY = -1;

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

    async function start() {
      const typing = document.activeElement?.matches("input, textarea");
      if (document.hidden || typing || visit || leaving) return schedule();

      visit = new AbortController();
      const { signal } = visit;
      const box = boxRef.current!;
      const width = box.offsetWidth;
      const height = box.offsetHeight;
      const navBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      const target = pickTarget(navBottom);

      let stopX = innerWidth * 0.45;
      let floor = innerHeight - 6;
      if (target?.kind === "graph") {
        floor = target.rect.top + target.rect.height * 0.72;
      } else if (target) {
        const { rect } = target;
        // Stand beside it, or walk along its top edge when it fills the screen.
        const beside = rect.left > width * 0.75;
        stopX = beside ? rect.left - width * 0.9 : rect.left + rect.width * 0.1;
        floor = beside ? rect.bottom : rect.top + 8;
      }
      const y = Math.min(Math.max(floor, navBottom + height + 8), innerHeight - 4) - height;

      try {
        setFlip(false);
        setPose("walk");
        if (target?.kind === "graph") {
          const stop = leavePrints(signal);
          await travel(-width, innerWidth + 10, y, WALK_SPEED, signal);
          stop();
        } else {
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
            putBack = knock(target);
            await wait(550, signal);
            setPose("sit");
          }
          // Admires its work until someone comes back, up to a point.
          await wait(6000, signal);
          setPose("walk");
          await travel(stopX, innerWidth + 10, y, WALK_SPEED, signal);
        }
        setPose(null);
      } catch {
        // Caught in the act.
        leaving = true;
        const x = box.getBoundingClientRect().left;
        const right = x + width / 2 > innerWidth / 2;
        setFlip(!right);
        setPose("run");
        await travel(x, right ? innerWidth + 10 : -width - 10, y, RUN_SPEED);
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
      putBack?.();
      putBack = null;
      schedule();
    }

    function onMove(event: PointerEvent) {
      if (lastX >= 0 && Math.hypot(event.clientX - lastX, event.clientY - lastY) < MOVE_THRESHOLD_PX) return;
      lastX = event.clientX;
      lastY = event.clientY;
      wake();
    }

    const options = { passive: true, capture: true };
    ACTIVITY.forEach((name) => window.addEventListener(name, wake, options));
    window.addEventListener("pointermove", onMove, options);
    document.addEventListener("visibilitychange", wake);
    schedule();

    return () => {
      ACTIVITY.forEach((name) => window.removeEventListener(name, wake, options));
      window.removeEventListener("pointermove", onMove, options);
      document.removeEventListener("visibilitychange", wake);
      wake();
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div ref={boxRef} className={styles.box} data-pose={pose ?? "away"} aria-hidden="true">
      {pose ? (
        <div className={flip ? styles.flip : undefined}>
          <Cat pose={pose} />
        </div>
      ) : null}
    </div>
  );
}
