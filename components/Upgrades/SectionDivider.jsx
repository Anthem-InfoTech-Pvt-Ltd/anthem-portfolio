"use client";

import { useEffect, useRef } from "react";

export default function SectionDivider({ label, icon = "fa-solid fa-diamond", tint = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      node.classList.add("is-in");
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-in");
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`sd${tint ? " sd-tint" : ""}`} role="separator" aria-label={label}>
      <span className="sd-line sd-line-l" aria-hidden="true" />
      <span className="sd-pill">
        <i className={icon} aria-hidden="true" />
        {label}
      </span>
      <span className="sd-line sd-line-r" aria-hidden="true" />
    </div>
  );
}
