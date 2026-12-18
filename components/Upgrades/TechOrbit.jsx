"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { techCategories, techShowcase } from "../../data/site";
import styles from "./techOrbit.module.css";

const STAGE = 640;
const RINGS = [
  { id: "inner", radius: 158, duration: 70, reverse: false, offset: -90 },
  { id: "outer", radius: 252, duration: 96, reverse: true, offset: -64 },
];

const TechOrbit = () => {
  const sectionRef = useRef(null);
  const wrapRef = useRef(null);
  const lastPointer = useRef("mouse");
  const [filter, setFilter] = useState("All");
  const [focused, setFocused] = useState(null);
  const [visible, setVisible] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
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

  const matchCount = techShowcase.filter(
    (tech) => filter === "All" || tech.category === filter
  ).length;
  const current = focused === null ? null : techShowcase.find((tech) => tech.name === focused);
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
              {techShowcase.length} technologies, one team. Filter the orbit by discipline, then
              hover or tap a node to see what we use it for.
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

            <div className={styles.readout} aria-live="polite">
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
                            data-on={focused === tech.name}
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
