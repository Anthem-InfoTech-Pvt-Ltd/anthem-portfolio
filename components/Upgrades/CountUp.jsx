// "use client";

// import { useEffect, useRef, useState } from "react";

// const NUMBER = /^(\D*)(\d[\d,]*(?:\.\d+)?)(\D*)$/;

// const format = (n, decimals) =>
//   n.toLocaleString("en-US", {
//     minimumFractionDigits: decimals,
//     maximumFractionDigits: decimals,
//   });

// // Renders the final value on the server and first client render, then counts up
// // from zero once the element scrolls into view. Non-numeric values stay as text.
// const CountUp = ({ value, className }) => {
//   const ref = useRef(null);
//   const [text, setText] = useState(value);

//   useEffect(() => {
//     const match = NUMBER.exec(value);
//     if (!match) return undefined;
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

//     const [, prefix, digits, suffix] = match;
//     const target = parseFloat(digits.replace(/,/g, ""));
//     const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
//     const duration = 1600;
//     let frame = 0;

//     setText(`${prefix}${format(0, decimals)}${suffix}`);

//     const run = () => {
//       const start = performance.now();
//       const tick = (now) => {
//         const progress = Math.min((now - start) / duration, 1);
//         const eased = 1 - Math.pow(1 - progress, 4);
//         setText(`${prefix}${format(target * eased, decimals)}${suffix}`);
//         if (progress < 1) frame = requestAnimationFrame(tick);
//       };
//       frame = requestAnimationFrame(tick);
//     };

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           observer.disconnect();
//           run();
//         }
//       },
//       { threshold: 0.6 }
//     );
//     observer.observe(ref.current);

//     return () => {
//       observer.disconnect();
//       cancelAnimationFrame(frame);
//     };
//   }, [value]);

//   return (
//     <span ref={ref} className={className} aria-label={value}>
//       <span aria-hidden="true">{text}</span>
//     </span>
//   );
// };

// export default CountUp;



"use client";

import { useEffect, useRef, useState } from "react";

const NUMBER = /^(\D*)(\d[\d,]*(?:\.\d+)?)(\D*)$/;

// Hidden on screen, but still read by screen readers and AI agents.
const srOnly = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
};

const format = (n, decimals) =>
  n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

// Renders the final value on the server and first client render, then counts up
// from zero once the element scrolls into view. Non-numeric values stay as text.
const CountUp = ({ value, className }) => {
  const ref = useRef(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const match = NUMBER.exec(value);
    if (!match) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const [, prefix, digits, suffix] = match;
    const target = parseFloat(digits.replace(/,/g, ""));
    const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
    const duration = 1600;
    let frame = 0;

    setText(`${prefix}${format(0, decimals)}${suffix}`);

    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setText(`${prefix}${format(target * eased, decimals)}${suffix}`);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{text}</span>
      <span style={srOnly}>{value}</span>
    </span>
  );
};

export default CountUp;