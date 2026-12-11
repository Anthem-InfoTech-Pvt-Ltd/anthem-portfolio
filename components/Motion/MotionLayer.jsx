"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * One dependency-free interaction layer for the whole site:
 *  - scroll progress bar and hero scroll-out
 *  - parallax ([data-parallax]) and counter-drifting images ([data-float])
 *  - directional, staggered reveal-on-scroll ([data-reveal="up|left|right|zoom"])
 *  - 3D tilt + glare + animated border on cards ([data-spotlight])
 *  - magnetic buttons, pointer-lit hero grid and a cursor follower
 * Work is driven by a single requestAnimationFrame that only runs when
 * something changed. Everything except the progress bar is skipped under
 * prefers-reduced-motion.
 */
const REVEALS = [
  [".section-title", "up"],
  [".cta-content", "zoom"],
  [".about-image-area", "left"],
  [".about-content-area", "right"],
  [".success-content", "right"],
  ['[class*="cardGrid"] > li', "up"],
  ['[class*="badgeRow"]', "zoom"],
  [".row-cols-lg-4 > .col", "up"],
  [".brand-item", "zoom"],
  // Inner pages
  [".contact-info", "up"],
  [".contact-form-area", "right"],
  [".team-container .team", "up"],
  [".gallery-card", "up"],
  [".masonry-item", "zoom"],
  [".service-card", "up"],
  [".industry-item", "zoom"],
  [".portfolio-item", "zoom"],
  [".card.zoom-effect", "up"],
  [".single-portfolio", "up"],
  [".equal-card", "up"],
  [".pf-filter-bar", "up"],
  [".pf-intro", "up"],
  [".technology-box", "left"],
  [".about-funfact", "up"],
];
const SPOTLIGHT = [
  ".icon-box",
  '[class*="upgrades-module"][class$="__card"]',
  ".service-card",
  ".gallery-card",
  ".equal-card",
  ".contact-info",
  ".about-funfact",
  ".technology-box",
  ".static-testimonial",
  ".card.zoom-effect",
];
const HERO_PARALLAX = ".intro-section .hero-bg-img";
const INTERACTIVE =
  "a,button,[role='button'],input,textarea,select,label,summary,[data-spotlight]";

export default function MotionLayer() {
  const pathname = usePathname();
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    // Automated browsers (AI agents, crawlers driven by WebDriver) get the static page:
    // nothing hidden until scrolled and no buttons that move under their cursor.
    // Append ?motion to a URL to preview the animated version in such a browser.
    const automated =
      navigator.webdriver === true && !new URLSearchParams(window.location.search).has("motion");
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || automated;
    const finePointer =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches && !automated;
    const root = document.documentElement;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const cleanups = [];

    const visible = new Set();
    const pointer = { x: 0, y: 0, rx: 0, ry: 0, shown: false };
    let tiltEl = null;
    let magnetEl = null;
    let heroEl = null;
    let raf = 0;

    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    const frame = () => {
      raf = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = root.scrollHeight - vh;
      root.style.setProperty("--scroll", max > 0 ? (y / max).toFixed(4) : "0");
      root.toggleAttribute("data-scrolled", y > 24);
      if (reduce) return;

      root.style.setProperty("--hero-p", clamp(y / (vh * 0.75), 0, 1).toFixed(3));

      visible.forEach((el) => {
        const parent = el.parentElement || el;
        const rect = parent.getBoundingClientRect();
        const centre = rect.top + rect.height / 2 - vh / 2;
        if (el.hasAttribute("data-parallax")) {
          const scale = Number(el.dataset.ps || 1.18);
          const limit = ((scale - 1) * rect.height) / 2;
          const offset = clamp(centre * -Number(el.dataset.parallax || 0.15), -limit, limit);
          el.style.setProperty("--py", `${offset.toFixed(1)}px`);
        }
        if (el.hasAttribute("data-float")) {
          el.style.setProperty("--fy", `${(centre * Number(el.dataset.float)).toFixed(1)}px`);
        }
      });

      let needsMore = false;

      if (finePointer) {
        // Cursor ring eases toward the pointer; the dot snaps to it
        pointer.rx += (pointer.x - pointer.rx) * 0.2;
        pointer.ry += (pointer.y - pointer.ry) * 0.2;
        if (ring) ring.style.transform = `translate3d(${pointer.rx.toFixed(1)}px, ${pointer.ry.toFixed(1)}px, 0)`;
        if (dot) dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
        if (Math.abs(pointer.x - pointer.rx) > 0.3 || Math.abs(pointer.y - pointer.ry) > 0.3) {
          needsMore = true;
        }

        if (tiltEl) {
          const r = tiltEl.getBoundingClientRect();
          const x = pointer.x - r.left;
          const yy = pointer.y - r.top;
          tiltEl.style.setProperty("--mx", `${x}px`);
          tiltEl.style.setProperty("--my", `${yy}px`);
          tiltEl.style.setProperty("--rx", `${((yy / r.height - 0.5) * -12).toFixed(2)}deg`);
          tiltEl.style.setProperty("--ry", `${((x / r.width - 0.5) * 12).toFixed(2)}deg`);
        }

        if (magnetEl) {
          const r = magnetEl.getBoundingClientRect();
          const dx = pointer.x - (r.left + r.width / 2);
          const dy = pointer.y - (r.top + r.height / 2);
          magnetEl.style.setProperty("--bx", `${clamp(dx * 0.3, -12, 12).toFixed(1)}px`);
          magnetEl.style.setProperty("--by", `${clamp(dy * 0.4, -8, 8).toFixed(1)}px`);
        }

        if (heroEl) {
          const r = heroEl.getBoundingClientRect();
          heroEl.style.setProperty("--hx", `${(pointer.x - r.left).toFixed(0)}px`);
          heroEl.style.setProperty("--hy", `${(pointer.y - r.top).toFixed(0)}px`);
        }
      }

      if (needsMore) request();
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    cleanups.push(() => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(raf);
    });

    if (reduce) return () => cleanups.forEach((fn) => fn());

    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.setAttribute("data-revealed", "");
          revealObserver.unobserve(el);
          // Drop the slow reveal transition once finished so hover states stay instant
          window.setTimeout(() => el.removeAttribute("data-reveal-ready"), 2200);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    cleanups.push(() => revealObserver.disconnect());

    // Only animate parallax nodes that are on screen
    const motionObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      request();
    });
    cleanups.push(() => {
      motionObserver.disconnect();
      visible.clear();
    });

    // Tag markup so no component has to be rewritten. Pages that fetch their content
    // render cards after the first pass, so this runs again whenever the DOM grows.
    const seen = new WeakSet();
    const fresh = (el) => {
      if (seen.has(el)) return false;
      seen.add(el);
      return true;
    };
    const staggerCount = new Map();
    const scan = () => {
      REVEALS.forEach(([selector, kind]) =>
        document.querySelectorAll(selector).forEach((el) => {
          if (!fresh(el) || el.hasAttribute("data-reveal")) return;
          el.setAttribute("data-reveal", kind);
          // Grid columns wrap each card, so count within the row instead of the column
          const group = el.closest(".row") || el.parentElement;
          const n = staggerCount.get(group) || 0;
          staggerCount.set(group, n + 1);
          if (n > 0) el.style.setProperty("--d", `${(n % 4) * 120}ms`);
          el.setAttribute("data-reveal-ready", "");
          revealObserver.observe(el);
        })
      );
      SPOTLIGHT.forEach((selector) =>
        document.querySelectorAll(selector).forEach((el) => el.setAttribute("data-spotlight", ""))
      );
      document.querySelectorAll(HERO_PARALLAX).forEach((el) => {
        if (!fresh(el)) return;
        el.setAttribute("data-parallax", "0.3");
        el.setAttribute("data-ps", "1.3");
        el.style.setProperty("--ps", "1.3");
      });
      document.querySelectorAll(".about-image-area").forEach((area) =>
        area.querySelectorAll(".about-image").forEach((img, i) => {
          if (fresh(img)) img.setAttribute("data-float", i % 2 ? "0.09" : "-0.07");
        })
      );
      document
        .querySelectorAll("[data-parallax],[data-float]")
        .forEach((el) => motionObserver.observe(el));
    };

    scan();
    let scanTimer = 0;
    const mutations = new MutationObserver(() => {
      window.clearTimeout(scanTimer);
      scanTimer = window.setTimeout(scan, 150);
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    cleanups.push(() => {
      mutations.disconnect();
      window.clearTimeout(scanTimer);
    });

    if (finePointer) {
      const resetMagnet = (el) => {
        el.style.removeProperty("--bx");
        el.style.removeProperty("--by");
      };
      const resetTilt = (el) => {
        el.removeAttribute("data-hover");
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
      };

      const onMove = (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        if (!pointer.shown) {
          pointer.shown = true;
          pointer.rx = e.clientX;
          pointer.ry = e.clientY;
          root.setAttribute("data-cursor", "");
        }
        root.removeAttribute("data-cursor-out");

        const t = e.target instanceof Element ? e.target : null;
        ring?.classList.toggle("is-active", Boolean(t?.closest(INTERACTIVE)));

        const nextTilt = t?.closest("[data-spotlight]") || null;
        if (tiltEl && tiltEl !== nextTilt) resetTilt(tiltEl);
        tiltEl = nextTilt;
        tiltEl?.setAttribute("data-hover", "");

        const nextMagnet = t?.closest(".btn-bottom") || null;
        if (magnetEl && magnetEl !== nextMagnet) resetMagnet(magnetEl);
        magnetEl = nextMagnet;

        heroEl = t?.closest(".intro-section, .page-title-section") || null;
        request();
      };
      const onLeave = () => {
        root.setAttribute("data-cursor-out", "");
        if (tiltEl) resetTilt(tiltEl);
        if (magnetEl) resetMagnet(magnetEl);
        tiltEl = null;
        magnetEl = null;
        heroEl = null;
      };
      const onDown = () => ring?.classList.add("is-down");
      const onUp = () => ring?.classList.remove("is-down");

      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerdown", onDown, { passive: true });
      document.addEventListener("pointerup", onUp, { passive: true });
      root.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        document.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerdown", onDown);
        document.removeEventListener("pointerup", onUp);
        root.removeEventListener("mouseleave", onLeave);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
