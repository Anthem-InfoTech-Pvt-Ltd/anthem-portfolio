<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> Anthem_staging
import { teamProfiles, upworkStats } from "../../data/site";
import CountUp from "./CountUp";
import styles from "./upgrades.module.css";

const ProofBadges = () => {
  return (
    <section className={styles.badgeSection} aria-label="Verified client results on Upwork">
      <div className="container">
        <ul className={styles.badgeRow}>
          {upworkStats.map((stat) => (
            <li key={stat.label} className={styles.badge}>
              <CountUp value={stat.value} className={styles.badgeValue} />
              <span className={styles.badgeLabel}>{stat.label}</span>
            </li>
          ))}
        </ul>
        <p className={styles.badgeFooter}>
          Verify on Upwork:{" "}
          {teamProfiles.map((profile, index) => (
            <span key={profile.upwork}>
              {index > 0 ? " \u00b7 " : null}
              <a href={profile.upwork} target="_blank" rel="noopener noreferrer">
                {profile.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default ProofBadges;
<<<<<<< HEAD
=======
=======
import { teamProfiles, upworkRating, upworkStats } from "../../data/site";
import CountUp from "./CountUp";
import styles from "./upgrades.module.css";

const ProofBadges = () => {
  return (
    <section className={styles.badgeSection} aria-label="Verified client results on Upwork">
      <div className="container">
        <ul className={styles.badgeRow}>
          {upworkStats.map((stat) => (
            <li key={stat.label} className={styles.badge}>
              <CountUp value={stat.value} className={styles.badgeValue} />
              <span className={styles.badgeLabel}>
                {stat.logo ? (
                  <span className={styles.upworkLogo} aria-hidden="true">
                    <i className="fa-brands fa-upwork" />
                  </span>
                ) : null}
                {stat.label}
              </span>
              {stat.rating ? (
                <span
                  className={styles.badgeRating}
                  role="img"
                  aria-label={`Rated ${upworkRating.ratingValue.toFixed(1)} out of ${upworkRating.bestRating}`}
                >
                  <span className={styles.badgeStars} aria-hidden="true">
                    {Array.from({ length: upworkRating.bestRating }, (_, index) => (
                      <i key={index} className="fa-solid fa-star" />
                    ))}
                  </span>
                  <span aria-hidden="true">{upworkRating.ratingValue.toFixed(1)}</span>
                </span>
              ) : null}
            </li>
          ))}
        </ul>
        <p className={styles.badgeFooter}>
          Verify on Upwork:{" "}
          {teamProfiles.map((profile, index) => (
            <span key={profile.upwork}>
              {index > 0 ? " \u00b7 " : null}
              <a href={profile.upwork} target="_blank" rel="noopener noreferrer">
                {profile.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
};

export default ProofBadges;
>>>>>>> main
>>>>>>> Anthem_staging
