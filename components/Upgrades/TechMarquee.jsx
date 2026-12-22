"use client";

import { useEffect, useRef } from "react";
import { techStack } from "../../data/site";
import styles from "./upgrades.module.css";

const half = Math.ceil(techStack.length / 2);
const rows = [
  { id: "a", items: techStack.slice(0, half), direction: -1, speed: 42 },
  { id: "b", items: [...techStack.slice(half), ...techStack.slice(0, 2)], direction: 1, speed: 34 },
];

// Enough repeated sets that the strip always covers the viewport plus one set,
// so the loop never reveals empty space, even on very wide screens.
const REPEATS = 8;
const REACH = 190;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const TechMarquee = () => {
  const sectionRef = useRef(null);
  const laneRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lanes = laneRefs.current.filter(Boolean).map((el, index) => {
      const strip = el.firstElementChild;
      return {
        el,
        strip,
        pills: Array.from(strip.querySelectorAll("[data-pill]")),
        direction: rows[index].direction,
        speed: reduceMotion ? 0 : rows[index].speed,
        setWidth: 0,
        centers: [],
        shown: [],
        x: 0,
        inertia: 0,
        influence: 0,
        pointerX: 0,
        hovering: false,
        dragging: false,
        lastDragX: 0,
        lastDragTime: 0,
        dragVelocity: 0,
      };
    });

    const measure = () => {
      lanes.forEach((lane) => {
        lane.setWidth = lane.strip.offsetWidth / REPEATS;
        lane.centers = lane.pills.map((pill) => pill.offsetLeft + pill.offsetWidth / 2);
        lane.shown = lane.pills.map(() => 0);
      });
    };

    const cleanups = [];
    lanes.forEach((lane) => {
      const toLaneX = (event) => event.clientX - lane.el.getBoundingClientRect().left;

      const onEnter = () => {
        lane.hovering = true;
      };
      const onLeave = () => {
        if (!lane.dragging) lane.hovering = false;
      };
      const onDown = (event) => {
        lane.dragging = true;
        lane.hovering = true;
        lane.inertia = 0;
        lane.dragVelocity = 0;
        lane.lastDragX = event.clientX;
        lane.lastDragTime = performance.now();
        lane.pointerX = toLaneX(event);
        lane.el.setPointerCapture(event.pointerId);
      };
      const onMove = (event) => {
        lane.pointerX = toLaneX(event);
        if (!lane.dragging) return;
        const now = performance.now();
        const deltaX = event.clientX - lane.lastDragX;
        const deltaTime = Math.max(1, now - lane.lastDragTime);
        lane.x += deltaX;
        lane.dragVelocity = lane.dragVelocity * 0.6 + (deltaX / deltaTime) * 1000 * 0.4;
        lane.lastDragX = event.clientX;
        lane.lastDragTime = now;
      };
      const onUp = (event) => {
        if (!lane.dragging) return;
        lane.dragging = false;
        lane.inertia = clamp(lane.dragVelocity, -1600, 1600);
        if (lane.el.hasPointerCapture(event.pointerId)) {
          lane.el.releasePointerCapture(event.pointerId);
        }
      };

      lane.el.addEventListener("pointerenter", onEnter);
      lane.el.addEventListener("pointerleave", onLeave);
      lane.el.addEventListener("pointerdown", onDown);
      lane.el.addEventListener("pointermove", onMove);
      lane.el.addEventListener("pointerup", onUp);
      lane.el.addEventListener("pointercancel", onUp);
      cleanups.push(() => {
        lane.el.removeEventListener("pointerenter", onEnter);
        lane.el.removeEventListener("pointerleave", onLeave);
        lane.el.removeEventListener("pointerdown", onDown);
        lane.el.removeEventListener("pointermove", onMove);
        lane.el.removeEventListener("pointerup", onUp);
        lane.el.removeEventListener("pointercancel", onUp);
      });
    });

    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const tick = (time) => {
      if (!visible) {
        frame = 0;
        return;
      }
      const dt = Math.min(0.05, (time - lastTime) / 1000 || 0.016);
      lastTime = time;

      const scrollY = window.scrollY;
      const scrollSpeed = (scrollY - lastScrollY) / dt;
      lastScrollY = scrollY;
      const boostTarget = reduceMotion ? 0 : clamp(scrollSpeed * 0.5, -900, 900);
      scrollBoost += (boostTarget - scrollBoost) * Math.min(1, dt * 6);

      lanes.forEach((lane) => {
        if (!lane.setWidth) return;

        const slow = lane.hovering ? 0.3 : 1;
        const velocity =
          lane.direction * (lane.speed * slow + scrollBoost * 0.6) + lane.inertia;
        lane.inertia *= Math.exp(-dt * 3);

        if (!lane.dragging) lane.x += velocity * dt;
        lane.x %= lane.setWidth;
        if (lane.x > 0) lane.x -= lane.setWidth;

        const skew = reduceMotion ? 0 : clamp(-velocity * 0.008, -6, 6);
        lane.strip.style.transform = `translate3d(${lane.x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;

        const target = lane.hovering ? 1 : 0;
        lane.influence += (target - lane.influence) * Math.min(1, dt * 8);
        if (lane.influence < 0.003 && !lane.hovering) lane.influence = 0;

        if (lane.influence > 0 || lane.shown.some((value) => value > 0)) {
          for (let i = 0; i < lane.pills.length; i += 1) {
            const distance = Math.abs(lane.centers[i] + lane.x - lane.pointerX);
            const falloff = clamp(1 - distance / REACH, 0, 1);
            const value = falloff * falloff * (3 - 2 * falloff) * lane.influence;
            if (Math.abs(value - lane.shown[i]) > 0.004 || (value === 0 && lane.shown[i] !== 0)) {
              lane.shown[i] = value;
              lane.pills[i].style.setProperty("--p", value.toFixed(3));
            }
          }
        }
      });

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame) {
          lastTime = performance.now();
          lastScrollY = window.scrollY;
          frame = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(section);

    measure();
    const resizeObserver = new ResizeObserver(measure);
    lanes.forEach((lane) => resizeObserver.observe(lane.strip));
    document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.marqueeSection}
      aria-labelledby="tech-marquee-heading"
    >
      <p id="tech-marquee-heading" className={styles.marqueeLabel}>
        Technologies We Build With
      </p>
      {rows.map((row, rowIndex) => (
        <div
          key={row.id}
          ref={(node) => {
            laneRefs.current[rowIndex] = node;
          }}
          className={styles.lane}
        >
          <div className={styles.strip}>
            {Array.from({ length: REPEATS }, (_, copy) => (
              <ul
                key={copy}
                className={styles.set}
                aria-hidden={copy > 0 ? "true" : undefined}
              >
                {row.items.map((tech) => (
                  <li key={tech} data-pill className={styles.tech}>
                    {tech}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
      <p className={styles.marqueeHint}>Drag the rows, hover a pill, or just scroll.</p>
    </section>
  );
};

export default TechMarquee;
