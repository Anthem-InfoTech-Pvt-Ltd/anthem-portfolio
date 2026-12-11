import { techStack } from "../../data/site";
import styles from "./upgrades.module.css";

const half = Math.ceil(techStack.length / 2);
const rows = [
  { items: techStack.slice(0, half), reverse: false },
  { items: [...techStack.slice(half), ...techStack.slice(0, 2)], reverse: true },
];

const TechMarquee = () => (
  <section className={styles.marqueeSection} aria-labelledby="tech-marquee-heading">
    <p id="tech-marquee-heading" className={styles.marqueeLabel}>
      Technologies we build with
    </p>
    {rows.map((row) => (
      <div
        key={row.items.join("-")}
        className={`${styles.marquee} ${row.reverse ? styles.reverse : ""}`}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className={styles.track}
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {row.items.map((tech) => (
              <li key={tech} className={styles.tech}>
                {tech}
              </li>
            ))}
          </ul>
        ))}
      </div>
    ))}
  </section>
);

export default TechMarquee;
