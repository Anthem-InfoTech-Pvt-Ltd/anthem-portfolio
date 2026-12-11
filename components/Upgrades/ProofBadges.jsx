import { siteConfig, upworkStats } from "../../data/site";
import styles from "./upgrades.module.css";

const ProofBadges = () => {
  const { upworkUrl } = siteConfig;

  return (
    <section className={styles.badgeSection} aria-label="Verified client results on Upwork">
      <div className="container">
        <ul className={styles.badgeRow}>
          {upworkStats.map((stat) => (
            <li key={stat.label} className={styles.badge}>
              <span className={styles.badgeValue}>{stat.value}</span>
              <span className={styles.badgeLabel}>{stat.label}</span>
            </li>
          ))}
        </ul>
        {upworkUrl ? (
          <p className={styles.badgeFooter}>
            Verified on{" "}
            <a href={upworkUrl} target="_blank" rel="noopener noreferrer">
              Hemant&apos;s Upwork profile
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
};

export default ProofBadges;
