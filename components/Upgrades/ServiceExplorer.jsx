"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import services from "../../data/iconBox/icon-box.json";
import { ICONS, EXTRAS } from "./serviceExplorerData";

const AUTOPLAY_MS = 7000;
const items = services.slice(0, 8);

const ServiceExplorer = () => {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(true);
  const rootRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((next, focus = false) => {
    const target = (next + items.length) % items.length;
    setIndex(target);
    if (focus) tabRefs.current[target]?.focus();
  }, []);

  const handleKeyDown = (event) => {
    const keys = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: items.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      goTo(keys[event.key], true);
    }
  };

  const active = items[index];
  const extra = EXTRAS[active.id];
  const running = inView && !hovering && !reduced;

  return (
    <section
      ref={rootRef}
      className="se-section"
      aria-labelledby="se-heading"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div className="container">
        <header className="se-header">
          <h2 id="se-heading" className="se-title">
            More Ways We Can Help Your Business Grow
          </h2>
          <p className="se-lead">
            Since 2011, we excel in AI-powered software development, ML-based automation,
            and modern mobile app engineering — building scalable web applications and
            advanced digital solutions tailored for measurable growth, operational
            efficiency, and long-term digital success.
          </p>
        </header>

        <div className="se-shell">
          <div
            className="se-tabs"
            role="tablist"
            aria-label="Our services"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
          >
            {items.map((item, i) => {
              const selected = i === index;
              return (
                <button
                  key={item.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`se-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="se-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`se-tab${selected ? " is-active" : ""}`}
                  onClick={() => goTo(i)}
                >
                  <span className="se-tab-icon">{ICONS[item.id]}</span>
                  <span className="se-tab-label">{item.title}</span>
                  {selected && (
                    <span
                      key={`${item.id}-${running}`}
                      className={`se-progress${running ? " is-running" : ""}`}
                      style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                      onAnimationEnd={() => running && goTo(index + 1)}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="se-panel"
            id="se-panel"
            role="tabpanel"
            aria-labelledby={`se-tab-${active.id}`}
            aria-live="polite"
          >
            <span className="se-watermark" aria-hidden="true">
              {ICONS[active.id]}
            </span>

            <div key={active.id} className="se-panel-body">
              <div className="se-hero-row" style={{ "--i": 0 }}>
                <span className="se-ring">
                  <span className="se-ring-icon">{ICONS[active.id]}</span>
                </span>
                <h3 className="se-panel-title">{active.title}</h3>
              </div>

              <p className="se-desc" style={{ "--i": 1 }}>
                {active.desc}
              </p>

              <ul className="se-outcomes">
                {extra.outcomes.map((text, n) => (
                  <li key={text} style={{ "--i": n + 2 }}>
                    <span className="se-check" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>

              <div className="se-footer" style={{ "--i": 5 }}>
                <ul className="se-tags" aria-label="Technologies">
                  {extra.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <Link href={active.link} className="se-link">
                  Explore {active.title}
                  <span className="se-link-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceExplorer;
