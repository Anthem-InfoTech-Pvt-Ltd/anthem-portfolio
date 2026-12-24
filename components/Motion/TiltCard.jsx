"use client";

import { useRef } from "react";

const MAX_DEGREES = 20;

/**
 * Tilts its content toward the mouse. Does no work on load and ignores touch,
 * unlike react-parallax-tilt, which measures the page as soon as it mounts.
 */
export default function TiltCard({ scale = 1, transitionSpeed = 400, children }) {
  const ref = useRef(null);

  const set = (transform) => {
    if (ref.current) ref.current.style.transform = transform;
  };

  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    set(
      `perspective(1000px) rotateX(${(-y * 2 * MAX_DEGREES).toFixed(2)}deg) rotateY(${(x * 2 * MAX_DEGREES).toFixed(2)}deg) scale(${scale})`
    );
  };

  return (
    <div onPointerMove={onPointerMove} onPointerLeave={() => set("")}>
      <div ref={ref} style={{ transition: `transform ${transitionSpeed}ms cubic-bezier(.03,.98,.52,.99)` }}>
        {children}
      </div>
    </div>
  );
}
