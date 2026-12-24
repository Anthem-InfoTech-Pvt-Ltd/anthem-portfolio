"use client";

import { useCallback, useEffect } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA;
let loading = null;

// Adds the ~350 KB reCAPTCHA Enterprise script once, and resolves when it is usable.
function loadRecaptcha() {
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://www.google.com/recaptcha/enterprise.js?render=${encodeURIComponent(SITE_KEY ?? "")}`;
      script.async = true;
      script.onload = () => window.grecaptcha.enterprise.ready(() => resolve(window.grecaptcha.enterprise));
      script.onerror = () => {
        script.remove();
        loading = null; // let the next attempt retry
        reject(new Error("reCAPTCHA failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return loading;
}

/**
 * Loads reCAPTCHA when the visitor first touches a form instead of on every page.
 * executeRecaptcha(action) waits for the script, so it is always safe to call.
 */
export function useRecaptcha() {
  useEffect(() => {
    const events = ["focusin", "pointerdown"];
    const stop = () => events.forEach((name) => document.removeEventListener(name, onUse));
    const onUse = (event) => {
      if (!(event.target instanceof Element) || !event.target.closest("form")) return;
      stop();
      loadRecaptcha().catch(() => {});
    };
    events.forEach((name) => document.addEventListener(name, onUse, { passive: true }));
    return stop;
  }, []);

  const executeRecaptcha = useCallback(
    async (action) => (await loadRecaptcha()).execute(SITE_KEY, { action }),
    []
  );

  return { executeRecaptcha };
}
