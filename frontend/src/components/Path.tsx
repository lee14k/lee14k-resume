import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { stickers } from "../assets/stickers";
import { pathEntries } from "../content/path";
import styles from "./Path.module.css";
import { Sticker } from "./Sticker";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-03" reads as "Mar 2026", "present" as "now". */
function formatDate(value: string) {
  if (value === "present") return "now";
  const [year, month] = value.split("-");
  return month ? `${months[Number(month) - 1]} ${year}` : year;
}

function formatRange(start: string, end?: string) {
  return end ? `${formatDate(start)} – ${formatDate(end)}` : formatDate(start);
}

/** "https://www.visible.link/" reads as "visible.link". */
function linkLabel(href: string) {
  return new URL(href).hostname.replace(/^www\./, "");
}

export function Path() {
  const listRef = useRef<HTMLOListElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const strollTimer = useRef(0);
  /** The stop the globe is standing at. */
  const [stop, setStop] = useState(0);
  const [stroll, setStroll] = useState({ ms: 0, walking: false });

  // Keep the globe on its stop, including while entries above it open, close or rewrap.
  useLayoutEffect(() => {
    const list = listRef.current!;
    const place = () => {
      const item = list.children[stop] as HTMLElement;
      walkerRef.current!.style.translate = `0 ${item.offsetTop}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [stop]);

  function walkTo(next: number) {
    if (next === stop) return;
    const ms = Math.min(450 + Math.abs(next - stop) * 170, 1500);
    setStop(next);
    setStroll({ ms, walking: true });
    clearTimeout(strollTimer.current);
    // Afterwards the globe follows layout changes at once instead of strolling after them.
    strollTimer.current = window.setTimeout(() => setStroll({ ms: 0, walking: false }), ms);
  }

  return (
    <section className={`section ${styles.section}`} id="path">
      <div className="wrap">
        <p className="section__eyebrow">Path</p>
        <h2 className="section__title">Roles, schools, and turning points.</h2>
        <p className="section__lede">
          From the lab bench to production software. Open any line for the details.
        </p>
        <div className={styles.trail}>
          <div
            ref={walkerRef}
            className={styles.walker}
            data-walking={stroll.walking}
            style={{ "--stroll": `${stroll.ms}ms` } as CSSProperties}
          >
            <div className={styles.step}>
              <Sticker
                className={styles.globe}
                src={stickers.globe}
                width={180}
                height={192}
                tilt={-5}
                dot="teal"
              />
            </div>
          </div>
          <ol ref={listRef} className={styles.list}>
            {pathEntries.map((entry, i) => (
              <li key={entry.id} data-cat="tilt" data-kind={entry.kind}>
                {i < pathEntries.length - 1 ? (
                  <svg className={styles.way} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d={i % 2 ? "M50 0C-6 34 -6 66 50 100" : "M50 0C106 34 106 66 50 100"} />
                  </svg>
                ) : null}
                <details className={styles.item} open={i === 0}>
                  <summary className={styles.row} onClick={() => walkTo(i)}>
                    <time>{formatRange(entry.start, entry.end)}</time>
                    <h3>
                      {entry.title}
                      {entry.org ? <span className={styles.org}> · {entry.org}</span> : null}
                    </h3>
                    <span className={styles.kind}>{entry.kind}</span>
                  </summary>
                  <div className={styles.more}>
                    <p>{entry.summary}</p>
                    {entry.badges?.length ? (
                      <div className={styles.badges}>
                        {entry.badges.map((badge) => (
                          <span className="badge" key={badge}>
                            {badge}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {entry.href ? (
                      <a className={styles.link} href={entry.href} target="_blank" rel="noreferrer">
                        {linkLabel(entry.href)} ↗
                      </a>
                    ) : null}
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
