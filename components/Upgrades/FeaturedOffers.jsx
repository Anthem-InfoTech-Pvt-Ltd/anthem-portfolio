import Link from "next/link";
import { featuredOffers } from "../../data/site";
import styles from "./upgrades.module.css";

const FeaturedOffers = () => (
  <section className={styles.offersSection} aria-labelledby="featured-offers-heading">
    <div className="container">
      <div className={styles.sectionHeading}>
        <h2 id="featured-offers-heading">What we do best</h2>
        <p>
          Three focused offers built on our most recent work, backed by more than a decade of
          delivery since 2011.
        </p>
      </div>
      <ul className={styles.cardGrid}>
        {featuredOffers.map((offer) => (
          <li key={offer.title} className={styles.cardItem}>
            <div className={styles.card}>
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <Link href={offer.href} className={styles.cardLink}>
                {offer.cta}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default FeaturedOffers;
