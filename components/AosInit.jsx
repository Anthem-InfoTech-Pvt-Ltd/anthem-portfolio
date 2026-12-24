"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";

export default function AosInit() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  useEffect(() => {
    // AOS measures every animated element, so wait until the page has settled
    const idle = window.requestIdleCallback ?? ((run) => window.setTimeout(run, 200));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const init = idle(() => AOS.init({ duration: 800, once: true }), { timeout: 1500 });

    // Sections using content-visibility get their real height as they come near the
    // screen, which moves everything below, so AOS has to measure again.
    let frame = 0;
    const remeasure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => AOS.refresh());
    };
    document.addEventListener("contentvisibilityautostatechange", remeasure, true);
    return () => {
      cancelIdle(init);
      cancelAnimationFrame(frame);
      document.removeEventListener("contentvisibilityautostatechange", remeasure, true);
    };
  }, []);

  useEffect(() => {
    if (firstPath.current === pathname) return undefined; // AOS.init covers the first page
    firstPath.current = null;
    // Client-side navigation mounts new [data-aos] nodes; re-scan so they reveal.
    const id = window.requestAnimationFrame(() => AOS.refreshHard());
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
