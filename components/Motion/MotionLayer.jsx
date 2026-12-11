"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One dependency-free interaction layer for the whole site:
 *  - scroll progress bar
 *  - parallax for [data-parallax="speed"] (only visible nodes are updated)
 *  - pointer spotlight + tilt for [data-spotlight]
 *  - reveal-on-scroll for [data-reveal]
 * Everything is skipped under prefers-reduced-motion.
 */
const AUTO_PARALLAX = [".intro-section .hero-bg-img"];
const AUTO_SPOTLIGHT = [
  ".icon-box",
  '[class*="upgrades-module"][class*="card"]',
];
const AUTO_REVEAL = [".section-title", ".cta-wrap", ".brand-item"];

export default function MotionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const root = document.documentElement;
    const cleanups = [];

    // 1. Scroll progress
    let ticking = false;
    const updateScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", max > 0 ? String(window.scrollY / max) : "0");
      root.toggleAttribute("data-scrolled", window.scrollY > 24);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    if (reduce) return () => cleanups.forEach((fn) => fn());

    // 2. Tag existing markup so no component has to be rewritten
    const tag = (selectors, attr, value = "") =>
      selectors.forEach((sel) =>
        document.querySelectorAll(sel).forEach((el) => {
          if (!el.hasAttribute(attr)) el.setAttribute(attr, value);
        })
      );
    tag(AUTO_PARALLAX, "data-parallax", "0.18");
    tag(AUTO_SPOTLIGHT, "data-spotlight");
    tag(AUTO_REVEAL, "data-reveal");

    // 3. Reveal on scroll
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            revealObserver.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => {
      el.setAttribute("data-reveal-ready", "");
      revealObserver.observe(el);
    });
    cleanups.push(() => revealObserver.disconnect());

    // 4. Parallax, updated only while the element is on screen
    const visible = new Set();
    const parallaxObserver = new IntersectionObserver((entries) =>
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
    );
    document.querySelectorAll("[data-parallax]").forEach((el) => parallaxObserver.observe(el));
    let raf = 0;
    const loop = () => {
      const vh = window.innerHeight;
      visible.forEach((el) => {
        const parent = el.parentElement || el;
        const rect = parent.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - vh / 2) * -Number(el.dataset.parallax || 0.15);
        el.style.setProperty("--py", `${offset.toFixed(1)}px`);
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      parallaxObserver.disconnect();
    });

    // 5. Pointer spotlight and tilt
    if (finePointer) {
      let target = null;
      let frame = 0;
      let px = 0;
      let py = 0;
      const apply = () => {
        frame = 0;
        if (!target) return;
        const r = target.getBoundingClientRect();
        const x = px - r.left;
        const y = py - r.top;
        target.style.setProperty("--mx", `${x}px`);
        target.style.setProperty("--my", `${y}px`);
        target.style.setProperty("--rx", `${(((y / r.height) - 0.5) * -6).toFixed(2)}deg`);
        target.style.setProperty("--ry", `${(((x / r.width) - 0.5) * 6).toFixed(2)}deg`);
      };
      const onMove = (e) => {
        const el = e.target.closest?.("[data-spotlight]");
        if (target && target !== el) target.removeAttribute("data-hover");
        target = el;
        if (!el) return;
        el.setAttribute("data-hover", "");
        px = e.clientX;
        py = e.clientY;
        if (!frame) frame = requestAnimationFrame(apply);
      };
      const onLeave = () => {
        if (target) {
          target.removeAttribute("data-hover");
          target.style.removeProperty("--rx");
          target.style.removeProperty("--ry");
          target = null;
        }
      };
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        document.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
