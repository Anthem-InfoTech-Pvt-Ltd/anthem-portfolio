"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { techCategories, techShowcase } from "../../data/site";
import styles from "./techOrbit.module.css";

const STAGE = 470;
const TOUR_INTERVAL = 2600;
const RINGS = [
  { id: "inner", radius: 92, duration: 60, reverse: false, offset: -90 },
  { id: "middle", radius: 150, duration: 84, reverse: true, offset: -80 },
  { id: "outer", radius: 208, duration: 112, reverse: false, offset: -72 },
];

const TechOrbit = () => {
  const sectionRef = useRef(null);
  const wrapRef = useRef(null);
  const lastPointer = useRef("mouse");
  const [filter, setFilter] = useState("All");
  const [focused, setFocused] = useState(null);
  const [visible, setVisible] = useState(false);
  const [scale, setScale] = useState(1);
  const [tourIndex, setTourIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "80px",
    });
    observer.observe(sectionRef.current);

    const resizeObserver = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / STAGE));
    });
    resizeObserver.observe(wrapRef.current);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  const rings = useMemo(
    () =>
      RINGS.map((ring) => ({
        ...ring,
        items: techShowcase.filter((tech) => tech.ring === ring.id),
      })),
    []
  );

  const matching = useMemo(
    () => techShowcase.filter((tech) => filter === "All" || tech.category === filter),
    [filter]
  );
  const matchCount = matching.length;
  const touring = visible && !reducedMotion && focused === null;

  useEffect(() => {
    setTourIndex(0);
  }, [filter]);

  useEffect(() => {
    if (!touring || matchCount === 0) return undefined;
    const timer = setInterval(() => setTourIndex((index) => (index + 1) % matchCount), TOUR_INTERVAL);
    return () => clearInterval(timer);
  }, [touring, matchCount]);

  const activeName = focused ?? (touring ? matching[tourIndex % matchCount]?.name ?? null : null);
  const current = activeName === null ? null : techShowcase.find((tech) => tech.name === activeName);
  const compact = scale < 0.86;
  const paused = !visible || focused !== null;

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="tech-orbit-heading">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Our stack</p>
            <h2 id="tech-orbit-heading" className={styles.title}>
              Technologies We Build With
            </h2>
            <p className={styles.lede}>
              {techShowcase.length} technologies, one team. Filter the orbit by discipline, or
              hover or tap any node to see what we use it for.
            </p>

            <div className={styles.filters} role="group" aria-label="Filter technologies">
              {techCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={styles.filter}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className={styles.readout} aria-live={focused === null ? "off" : "polite"}>
              {current ? (
                <>
                  <span className={styles.readoutIcon}>
                    <i className={current.icon} aria-hidden="true" />
                  </span>
                  <div>
                    <p className={styles.readoutName}>
                      {current.name} <span>{current.category}</span>
                    </p>
                    <p className={styles.readoutText}>{current.blurb}</p>
                  </div>
                </>
              ) : (
                <>
                  <span className={styles.readoutIcon}>
                    <i className="fa-solid fa-hand-pointer" aria-hidden="true" />
                  </span>
                  <div>
                    <p className={styles.readoutName}>
                      {filter === "All" ? "Full stack" : filter} <span>{matchCount} shown</span>
                    </p>
                    <p className={styles.readoutText}>
                      Pick a node on the orbit to see what it powers.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div
            ref={wrapRef}
            className={styles.orbitWrap}
            style={{ height: STAGE * scale }}
            onPointerDown={(event) => {
              lastPointer.current = event.pointerType;
            }}
          >
            <div
              className={styles.stage}
              data-paused={paused}
              data-compact={compact}
              style={{ transform: `scale(${scale})` }}
            >
              <span className={styles.glow} aria-hidden="true" />

              {rings.map((ring) => (
                <div
                  key={ring.id}
                  className={`${styles.ring} ${ring.reverse ? styles.reverse : ""}`}
                  style={{ "--r": `${ring.radius}px`, "--dur": `${ring.duration}s` }}
                >
                  {ring.items.map((tech, index) => {
                    const angle = ring.offset + (360 / ring.items.length) * index;
                    const matches = filter === "All" || tech.category === filter;
                    return (
                      <div
                        key={tech.name}
                        className={styles.node}
                        style={{ "--a": `${angle}deg` }}
                      >
                        <div className={styles.upright}>
                          <button
                            type="button"
                            className={styles.pill}
                            data-dim={!matches}
                            data-on={activeName === tech.name}
                            aria-label={`${tech.name}: ${tech.blurb}`}
                            onPointerEnter={(event) => {
                              if (event.pointerType === "mouse") setFocused(tech.name);
                            }}
                            onPointerLeave={(event) => {
                              if (event.pointerType === "mouse") setFocused(null);
                            }}
                            onFocus={() => setFocused(tech.name)}
                            onBlur={() => setFocused(null)}
                            onClick={() => {
                              if (lastPointer.current !== "mouse") {
                                setFocused((prev) => (prev === tech.name ? null : tech.name));
                              }
                            }}
                          >
                            <i className={tech.icon} aria-hidden="true" />
                            <span className={styles.label}>{tech.name}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}

              <div className={styles.hub} aria-hidden="true">
                {current ? (
                  <>
                    <i className={current.icon} />
                    <strong>{current.name}</strong>
                  </>
                ) : (
                  <>
                    <strong className={styles.hubCount}>{matchCount}</strong>
                    <span>{filter === "All" ? "technologies" : filter}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechOrbit;
