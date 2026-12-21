<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> Anthem_staging
import Image from "next/image";
import Link from "next/link";
import { featuredOffers } from "../../data/site";
import styles from "./upgrades.module.css";

const FeaturedOffers = () => (
  <section className={styles.offersSection} aria-labelledby="featured-offers-heading">
    <div className="container">
      <div className={styles.sectionHeading}>
        <h2 id="featured-offers-heading">What We Do Best</h2>
        <p>
          Three focused offers built on our most recent work, backed by more than a decade of
          delivery since 2011.
        </p>
      </div>
      <ul className={styles.cardGrid}>
        {featuredOffers.map((offer) => (
          <li key={offer.title} className={styles.cardItem}>
            <div className={`${styles.card} he-offer-card`}>
              <div className="he-offer-media">
                <Image
                  src={offer.image}
                  alt={offer.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="he-offer-img"
                />
                <span className="he-offer-sheen" aria-hidden="true" />
              </div>
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <Link href={offer.href} className={`${styles.cardLink} he-offer-link`}>
                {offer.cta}
                <span className="he-offer-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default FeaturedOffers;
<<<<<<< HEAD
=======
=======
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { featuredOffers } from "../../data/site";
import styles from "./offers.module.css";

const ROTATE_MS = 6500;

const FeaturedOffers = () => {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [armed, setArmed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setRevealed(true);
      },
      { threshold: 0.25 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rotating = autoplay && inView && !paused && !reduceMotion;

  const select = (index) => {
    setActive(index);
    setPaused(true);
  };

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="featured-offers-heading"
    >
      <div className="container">
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Three things we are known for</p>
          <h2 id="featured-offers-heading">What We Do Best</h2>
          <p className={styles.lede}>
            Three focused offers built on our most recent work, backed by more than a decade of
            delivery since 2011.
          </p>
        </div>

        <ul
          className={`${styles.stage} ${armed && !revealed ? styles.hidden : ""}`}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setPaused(false);
          }}
        >
          {featuredOffers.map((offer, index) => {
            const isActive = index === active;
            return (
              <li
                key={offer.title}
                className={styles.panel}
                data-active={isActive}
                style={{ "--i": index }}
                onPointerEnter={(event) => event.pointerType === "mouse" && select(index)}
                onPointerMove={handleMove}
                onFocus={() => select(index)}
                onClick={() => select(index)}
              >
                <div className={styles.media}>
                  <Image
                    src={offer.image}
                    alt={offer.imageAlt}
                    fill
                    sizes="(max-width: 991px) 100vw, 640px"
                    className={styles.image}
                  />
                </div>
                <span className={styles.spotlight} aria-hidden="true" />

                <div className={styles.body}>
                  <div className={styles.top}>
                    <span className={styles.kicker}>{offer.kicker}</span>
                    {offer.aiTags && (
                      <span className={styles.aiBadge}>
                        <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                        AI
                      </span>
                    )}
                  </div>

                  <div className={styles.bottom}>
                    <ul
                      className={styles.tags}
                      aria-label={`${offer.kicker} technologies and topics`}
                    >
                      {offer.tags.map((tag, tagIndex) => (
                        <li
                          key={tag}
                          className={offer.aiTags ? styles.tagAi : styles.tag}
                          style={{ "--k": tagIndex }}
                        >
                          {offer.aiTags && (
                            <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                          )}
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <h3 className={styles.title}>{offer.title}</h3>

                    <div className={styles.more}>
                      <div className={styles.moreInner}>
                        <p>{offer.description}</p>
                        <Link href={offer.href} className={styles.cta}>
                          <span>{offer.cta}</span>
                          <span className={styles.ctaArrow} aria-hidden="true">
                            <i className="fa-solid fa-arrow-right" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {isActive && autoplay && (
                  <span
                    key={`progress-${index}`}
                    className={styles.progress}
                    style={{
                      animationDuration: `${ROTATE_MS}ms`,
                      animationPlayState: rotating ? "running" : "paused",
                    }}
                    onAnimationEnd={() => setActive((current) => (current + 1) % featuredOffers.length)}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className={styles.dots} role="group" aria-label="Choose an offer">
          {featuredOffers.map((offer, index) => (
            <button
              key={offer.title}
              type="button"
              className={styles.dot}
              data-active={index === active}
              aria-label={offer.title}
              aria-pressed={index === active}
              onClick={() => {
                setActive(index);
                setAutoplay(false);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedOffers;
>>>>>>> main
>>>>>>> Anthem_staging
