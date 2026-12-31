import { stickers } from "../assets/stickers";
import { lenses } from "../content/lenses";
import styles from "./Lenses.module.css";
import { Sticker } from "./Sticker";

export function Lenses() {
  return (
    <section className={`section ${styles.section}`} id="about">
      <div className="wrap">
        <div className={styles.intro}>
          <div>
            <p className="section__eyebrow">About</p>
            <h2 className="section__title">From lab bench to laptop.</h2>
          </div>
          <Sticker
            className={styles.sticker}
            src={stickers.kitty}
            width={180}
            height={158}
            tilt={6}
            dot="pink"
          />
        </div>
        <ol className={styles.list}>
          {lenses.map((lens) => (
            <li key={lens.id} className={styles.item} data-cat="tilt">
              <span className={styles.number}>{lens.number}</span>
              <h3>{lens.title}</h3>
              <p>{lens.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
