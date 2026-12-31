/** What the cat can do to the page. Every trick returns a function that undoes it. */
export type Undo = () => void;
export type Kind = "sticker" | "shot" | "graph" | "tilt";
export type Target = { el: HTMLElement; kind: Kind; rect: DOMRect };
export type Point = { x: number; y: number };

const REACHABLE = "[data-cat], h1, .section__title, article";
const FALL_CHANCE = 0.35;

function distance({ x, y }: Point, r: DOMRect) {
  return Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
}

/** Everything within reach, nearest to where the visitor is looking first. */
export function findTargets(look: Point, top: number): Target[] {
  const found: Target[] = [];
  for (const el of document.querySelectorAll<HTMLElement>(REACHABLE)) {
    const rect = el.getBoundingClientRect();
    const shown = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, top);
    if (rect.height > 0 && rect.height < innerHeight * 0.8 && shown / rect.height > 0.8) {
      found.push({ el, kind: (el.dataset.cat as Kind) ?? "tilt", rect });
    }
  }
  const area = (t: Target) => t.rect.width * t.rect.height;
  return found.sort((a, b) => distance(look, a.rect) - distance(look, b.rect) || area(a) - area(b));
}

function currentTransform(el: HTMLElement) {
  const now = getComputedStyle(el).transform;
  return now === "none" ? "rotate(0deg)" : now;
}

/** A small wobble for each exploratory tap. */
export function nudge({ el, rect }: Target) {
  const a = Math.min(2.5, 700 / rect.width);
  el.animate([{ rotate: "0deg" }, { rotate: `${a}deg`, offset: 0.35 }, { rotate: `${-a / 2}deg`, offset: 0.7 }, { rotate: "0deg" }], 320);
}

/** Leaves it hanging crooked from its top right corner. Wide things tilt less. */
export function tilt({ el, kind, rect }: Target, strength = 1): Undo {
  const from = currentTransform(el);
  const most = kind === "sticker" ? 16 : 9;
  // Pixels the low corner drops. Text gets less, so it stays clear of the line below.
  const sag = kind === "tilt" ? 24 : 56;
  const angle = Math.min(most, (Math.atan(sag / rect.width) * 180) / Math.PI) * strength;
  const x = el.offsetWidth * 0.46;
  const y = el.offsetHeight * -0.46;
  const at = (share: number) =>
    `translate(${x}px, ${y}px) rotate(${-angle * share}deg) translate(${-x}px, ${-y}px) ${from}`;

  const swing = el.animate(
    [
      { transform: at(0) },
      { transform: at(1.65), offset: 0.3 },
      { transform: at(0.6), offset: 0.55 },
      { transform: at(1.2), offset: 0.8 },
      { transform: at(1) },
    ],
    { duration: 1300, easing: "ease-in-out", fill: "forwards" },
  );
  return () => {
    const now = currentTransform(el);
    swing.cancel();
    el.animate([{ transform: now }, { transform: from }], {
      duration: 480,
      easing: "cubic-bezier(0.3, 1.5, 0.4, 1)",
    });
  };
}

function drop({ el, rect }: Target): Undo {
  const from = currentTransform(el);
  const fall = el.animate(
    [
      { transform: from },
      { transform: "translate(16px, -20px) rotate(28deg)", offset: 0.22, easing: "cubic-bezier(0.5, 0, 0.9, 0.5)" },
      { transform: `translate(60px, ${innerHeight - rect.top + 80}px) rotate(150deg)` },
    ],
    { duration: 1000, fill: "forwards" },
  );
  return () => {
    fall.cancel();
    el.animate(
      [{ transform: `${from} scale(0)` }, { transform: `${from} scale(1.12)`, offset: 0.6 }, { transform: from }],
      { duration: 480, easing: "cubic-bezier(0.3, 1.2, 0.4, 1)" },
    );
  };
}

/** Usually a tilt. Now and then a sticker goes right off the page. */
export function shove(target: Target): Undo {
  return target.kind === "sticker" && Math.random() < FALL_CHANCE ? drop(target) : tilt(target);
}

/** One breath in and out. Matches the breathe keyframes in CatVisit.module.css. */
const BREATH_MS = 2600;
const RUMBLES_PER_BREATH = 22;

/** A purr that swells and fades with each breath. `px` is how far it moves at its strongest. */
export function rumble(el: HTMLElement, px: number): Undo {
  const steps = RUMBLES_PER_BREATH * 2;
  const frames = Array.from({ length: steps + 1 }, (_, i) => {
    const swell = Math.sin((Math.PI * i) / steps) ** 2;
    const side = i % 2 ? 1 : -1;
    return { translate: `0 ${(px * swell * side).toFixed(3)}px`, easing: "ease-in-out" };
  });
  const purring = el.animate(frames, { duration: BREATH_MS, iterations: Infinity });
  return () => purring.cancel();
}

export type Ledge = Point & { angle: number; el: HTMLElement | null };

/** A top edge with room above it to peek over, or the bottom of the window. */
export function findLedge(look: Point, navBottom: number, headWidth: number, headHeight: number): Ledge {
  const ledges = [...document.querySelectorAll<HTMLElement>('[data-cat="shot"], article[data-ink]')]
    .map((el) => {
      const rect = el.getBoundingClientRect();
      const m = new DOMMatrix(getComputedStyle(el).transform);
      const across = Math.max(el.offsetWidth * -0.38, -el.offsetWidth / 2 + 12);
      const up = el.offsetHeight / -2;
      return {
        el,
        rect,
        angle: (Math.atan2(m.b, m.a) * 180) / Math.PI,
        x: rect.left + rect.width / 2 + m.a * across + m.c * up,
        y: rect.top + rect.height / 2 + m.b * across + m.d * up,
      };
    })
    .filter((l) => l.y - headHeight > navBottom + 4 && l.y < innerHeight - 40 && l.x + headWidth < innerWidth)
    .filter((l) => {
      // On a phone the screenshot covers its panel's top edge. Use the screenshot's edge instead.
      const shot = l.el.querySelector('[data-cat="shot"]')?.getBoundingClientRect();
      return !shot || shot.top > l.y || shot.left > l.x + headWidth || shot.right < l.x;
    })
    .sort((a, b) => distance(look, a.rect) - distance(look, b.rect));
  if (ledges.length) return ledges[0];
  return { el: null, angle: 0, x: Math.min(innerWidth * 0.62, innerWidth - headWidth - 12), y: innerHeight };
}
