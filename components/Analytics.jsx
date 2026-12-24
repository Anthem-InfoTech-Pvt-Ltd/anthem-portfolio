"use client";

import { useEffect } from "react";

const GA_ID = "G-YGDQN3RN6W";
const METRICOOL_HASH = "ebd005992c92a3083d8882fcd675fdb6";
// Visitors who never interact are still counted once this much time has passed.
const FALLBACK_MS = 6000;
const INTERACTIONS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"];

let started = false;

function addScript(src, onload) {
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  if (onload) script.onload = onload;
  document.head.appendChild(script);
}

function start() {
  if (started) return;
  started = true;

  window.dataLayer = window.dataLayer || [];
  // gtag.js only accepts the arguments object, not an array
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

  addScript("https://tracker.metricool.com/resources/be.js", () =>
    window.beTracker?.t({ hash: METRICOOL_HASH })
  );
}

/**
 * Loads Google Analytics and Metricool on the first interaction, or after
 * FALLBACK_MS, so they do not compete with the page while it becomes usable.
 */
export default function Analytics() {
  useEffect(() => {
    if (started) return undefined;
    const cleanup = () => {
      window.clearTimeout(timer);
      INTERACTIONS.forEach((name) => window.removeEventListener(name, run));
    };
    const run = () => {
      cleanup();
      start();
    };
    const timer = window.setTimeout(run, FALLBACK_MS);
    INTERACTIONS.forEach((name) => window.addEventListener(name, run, { passive: true }));
    return cleanup;
  }, []);

  return null;
}
