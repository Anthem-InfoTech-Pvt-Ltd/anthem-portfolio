"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";

export default function AosInit() {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    // Client-side navigation mounts new [data-aos] nodes; re-scan so they reveal.
    const id = window.requestAnimationFrame(() => AOS.refreshHard());
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
