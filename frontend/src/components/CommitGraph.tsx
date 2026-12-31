import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";
import { profile } from "../content/profile";
import styles from "./CommitGraph.module.css";

type ContributionDay = { date: string; count: number };

type ContributionsResponse = {
  username: string;
  days: ContributionDay[];
  total: number;
  daysWithPush: number;
  syncedAt: number;
  years?: number;
};

type YearBoard = {
  year: number;
  weeks: ContributionDay[][];
  total: number;
  daysWithPush: number;
};

/** Years with fewer contributions than this are left out, including a new year that has just started. */
const MIN_YEAR_TOTAL = 100;

function levelForCount(count: number): number {
  if (count <= 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

function buildWeeks(days: ContributionDay[]): ContributionDay[][] {
  if (!days.length) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const first = new Date(`${sorted[0].date}T00:00:00Z`);
  const pad = first.getUTCDay();
  const padded: ContributionDay[] = [
    ...Array.from({ length: pad }, (_, i) => ({
      date: `pad-${sorted[0].date}-${i}`,
      count: -1,
    })),
    ...sorted,
  ];
  const result: ContributionDay[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const chunk = padded.slice(i, i + 7);
    while (chunk.length < 7) {
      chunk.push({ date: `trail-${i}-${chunk.length}`, count: -1 });
    }
    result.push(chunk);
  }
  return result;
}

function buildYearBoards(days: ContributionDay[]): YearBoard[] {
  const byYear = new Map<number, ContributionDay[]>();
  for (const day of days) {
    const year = Number(day.date.slice(0, 4));
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year)!.push(day);
  }

  return [...byYear.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, yearDays]) => {
      const filled = new Map(yearDays.map((d) => [d.date, d.count]));
      const start = new Date(Date.UTC(year, 0, 1));
      const end = new Date(Date.UTC(year, 11, 31));
      const today = new Date();
      const last =
        year === today.getUTCFullYear()
          ? new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()))
          : end;

      const sequential: ContributionDay[] = [];
      for (let cursor = new Date(start); cursor <= last; cursor.setUTCDate(cursor.getUTCDate() + 1)) {
        const iso = cursor.toISOString().slice(0, 10);
        sequential.push({ date: iso, count: filled.get(iso) ?? 0 });
      }

      return {
        year,
        weeks: buildWeeks(sequential),
        total: sequential.reduce((sum, d) => sum + d.count, 0),
        daysWithPush: sequential.filter((d) => d.count > 0).length,
      };
    });
}

function busyBoards(days: ContributionDay[]): YearBoard[] {
  const boards = buildYearBoards(days);
  const busy = boards.filter((board) => board.total >= MIN_YEAR_TOTAL);
  return busy.length ? busy : boards;
}

const RIPPLE_WEEKS = 9;

/** Finds the day under a point. The gaps between squares count as the square beside them. */
function cellAt(x: number, y: number) {
  const grid = document.elementsFromPoint(x, y).find((el) => el instanceof HTMLElement && "grid" in el.dataset);
  if (!grid) return null;
  const rect = grid.getBoundingClientRect();
  const col = Math.min(Math.floor(((x - rect.left) / rect.width) * grid.children.length), grid.children.length - 1);
  const row = Math.min(Math.floor(((y - rect.top) / rect.height) * 7), 6);
  const cell = grid.children[col]?.children[row];
  return cell instanceof HTMLElement && cell.dataset.level ? cell : null;
}

/** Sends a wave of wet ink out from one square. `reach` is in squares. */
function ripple(cell: HTMLElement, reach: number) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const week = cell.parentElement!;
  const weeks = [...week.parentElement!.children];
  const col = weeks.indexOf(week);
  const row = [...week.children].indexOf(cell);

  for (let c = Math.max(0, col - reach); c <= Math.min(weeks.length - 1, col + reach); c++) {
    for (let r = 0; r < 7; r++) {
      const distance = Math.hypot(c - col, r - row);
      const square = weeks[c].children[r] as HTMLElement;
      if (distance > reach || !square.dataset.level) continue;
      const strength = 1 - distance / (reach + 1);
      square.animate(
        [
          { transform: "none", borderRadius: "2px" },
          { transform: `scale(${1 + 0.85 * strength})`, borderRadius: "50%", offset: 0.35 },
          { transform: `scale(${1 - 0.3 * strength})`, borderRadius: "50%", offset: 0.7 },
          { transform: "none", borderRadius: "2px" },
        ],
        { duration: 520, delay: distance * 45, easing: "ease-out" },
      );
    }
  }
}

function describe(date: string, count: number) {
  const day = new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return `${day}: ${count === 0 ? "nothing, I was resting" : `${count} contribution${count === 1 ? "" : "s"}`}`;
}

function WeekGrid({
  weeks,
  className,
  cellClassName,
  padClassName,
  weekClassName,
}: {
  weeks: ContributionDay[][];
  className: string;
  cellClassName: string;
  padClassName: string;
  weekClassName: string;
}) {
  return (
    <div
      className={className}
      data-grid
      style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
    >
      {weeks.map((week, wi) => (
        <div key={wi} className={weekClassName}>
          {week.map((day) =>
            day.count < 0 ? (
              <span key={day.date} className={padClassName} />
            ) : (
              <span
                key={day.date}
                className={cellClassName}
                data-level={levelForCount(day.count)}
                data-date={day.date}
                data-count={day.count}
              />
            ),
          )}
        </div>
      ))}
    </div>
  );
}

export function CommitGraph() {
  const [data, setData] = useState<ContributionsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const calendarRef = useRef<HTMLDivElement>(null);
  // Written to directly, so moving across the graph never re-renders a thousand squares.
  const readoutRef = useRef<HTMLParagraphElement>(null);
  const lastCell = useRef<HTMLElement | null>(null);

  function read(cell: HTMLElement) {
    if (readoutRef.current) {
      readoutRef.current.textContent = describe(cell.dataset.date!, Number(cell.dataset.count));
    }
  }

  function trail(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const cell = cellAt(event.clientX, event.clientY);
    if (!cell || cell === lastCell.current) return;
    lastCell.current = cell;
    ripple(cell, 2);
    read(cell);
  }

  function splash(event: MouseEvent<HTMLDivElement>) {
    const cell = cellAt(event.clientX, event.clientY);
    if (!cell) return;
    ripple(cell, RIPPLE_WEEKS);
    read(cell);
  }

  // The visiting cat walks across the graph and leaves paw prints.
  useEffect(() => {
    function onStep(event: Event) {
      const { x, y } = (event as CustomEvent<{ x: number; y: number }>).detail;
      const cell = cellAt(x, y);
      if (cell) ripple(cell, 3);
    }
    window.addEventListener("cat-step", onStep);
    return () => window.removeEventListener("cat-step", onStep);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/contributions");
        if (!response.ok) {
          const body = await response.json().catch(() => null);
          throw new Error(body?.detail ?? `Request failed (${response.status})`);
        }
        const json = (await response.json()) as ContributionsResponse;
        if (!cancelled) setData(json);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load contributions");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const yearBoards = useMemo(() => (data ? busyBoards(data.days) : []), [data]);
  const firstYear = yearBoards.at(-1)?.year;
  // The long calendar has no gaps: it runs from the first busy year to today.
  const days = useMemo(
    () => (data && firstYear ? data.days.filter((d) => d.date >= `${firstYear}-01-01`) : []),
    [data, firstYear],
  );
  const weeks = useMemo(() => buildWeeks(days), [days]);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const daysWithPush = days.filter((d) => d.count > 0).length;

  useEffect(() => {
    const node = calendarRef.current;
    if (!node || !weeks.length) return;
    node.scrollLeft = node.scrollWidth;
  }, [weeks]);

  const syncedLabel = data
    ? new Date(data.syncedAt * 1000).toISOString().slice(0, 10)
    : null;

  return (
    <section className={`section ${styles.section}`} id="commits">
      <div className="wrap">
        <p className="section__eyebrow">GitHub · {profile.githubUsername}</p>
        <h2 className="section__title">Yes, I really commit this much.</h2>
        <p className="section__lede">
          Each square is one day. The numbers come from GitHub and refresh daily.
        </p>

        <div className={styles.meta}>
          <div>
            <strong>{data ? total.toLocaleString() : "—"}</strong>
            <span>contributions{firstYear ? ` since ${firstYear}` : ""}</span>
          </div>
          <div>
            <strong>{data ? daysWithPush.toLocaleString() : "—"}</strong>
            <span>active days</span>
          </div>
        </div>

        <div className={styles.panel} onPointerMove={trail} onClick={splash}>
          {loading && <p className={styles.status}>Loading contribution graph…</p>}
          {error && (
            <p className={styles.status}>
              GitHub isn’t answering right now. You can see the graph on{" "}
              <a href={profile.github} target="_blank" rel="noreferrer">
                my profile
              </a>
              .
            </p>
          )}
          {!loading && !error && data && (
            <>
              <p className={styles.panelLabel}>{firstYear ? `${firstYear} to today` : "All years"}</p>
              <p className={styles.scrollHint}>Swipe to see earlier weeks</p>
              <p className={styles.readout} ref={readoutRef}>
                Run your cursor over the squares, or tap one.
              </p>
              <div className={styles.scroll} ref={calendarRef} data-cat="graph">
                <div
                  className={styles.graph}
                  data-grid
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, var(--cell))` }}
                  role="img"
                  aria-label={`GitHub contribution calendar for ${data.username}`}
                >
                  {weeks.map((week, wi) => (
                    <div key={wi} className={styles.week}>
                      {week.map((day) =>
                        day.count < 0 ? (
                          <span key={day.date} className={styles.cellPad} />
                        ) : (
                          <span
                            key={day.date}
                            className={styles.cell}
                            data-level={levelForCount(day.count)}
                            data-date={day.date}
                            data-count={day.count}
                          />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.yearBlock}>
                <p className={styles.panelLabel}>Year by year</p>
                <p className={styles.yearHint}>
                  One calendar per active year, newest first.
                </p>
                <ul className={styles.yearList}>
                  {yearBoards.map((board) => (
                    <li key={board.year} className={styles.yearRow}>
                      <div className={styles.yearMeta}>
                        <span className={styles.yearLabel}>{board.year}</span>
                        <div className={styles.yearStats}>
                          <strong>{board.total.toLocaleString()}</strong>
                          <span>{board.daysWithPush} days</span>
                        </div>
                      </div>
                      <div
                        className={styles.yearBoard}
                        role="img"
                        aria-label={`${board.year}: ${board.total} contributions across ${board.daysWithPush} active days`}
                      >
                        <WeekGrid
                          weeks={board.weeks}
                          className={styles.yearGraph}
                          weekClassName={styles.yearWeek}
                          cellClassName={styles.yearCell}
                          padClassName={styles.yearPad}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <p className={styles.footnote}>
          {syncedLabel
            ? `Last synced ${syncedLabel}.`
            : "Sync pending."}{" "}
          <a href={profile.github} target="_blank" rel="noreferrer">
            github.com/{profile.githubUsername}
          </a>
        </p>
      </div>
    </section>
  );
}
