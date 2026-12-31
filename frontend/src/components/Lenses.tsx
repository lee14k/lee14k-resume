import { stickers } from "../assets/stickers";
import { lenses } from "../content/lenses";
import styles from "./Lenses.module.css";
import { Sticker } from "./Sticker";

const title = "From lab bench to laptop.";

/** Three notes taped to a full-width sheet of lime. */
export function Lenses() {
  return (
    <section className={`section ${styles.section}`} id="about">
      <div className="wrap">
        <div className={styles.intro}>
          <div>
            <p className={`section__eyebrow ${styles.eyebrow}`}>About</p>
            <h2 className={`section__title ${styles.title}`} data-text={title}>
              {title}
            </h2>
          </div>
          <Sticker
            className={styles.sticker}
            src={stickers.kitty}
            width={180}
            height={158}
            tilt={6}
            dot="teal"
          />
        </div>
        <ul className={styles.list}>
          {lenses.map((lens) => (
            <li key={lens.id} className={styles.note} data-cat="tilt">
              <h3>{lens.title}</h3>
              <p>{lens.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
