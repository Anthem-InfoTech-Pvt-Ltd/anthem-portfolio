"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Top route-progress line:
 * - Shows a slim gradient progress line at the top of the viewport during route transitions
 * - Smoothly fades & rises in `#main-content` when the new route commits
 */
export default function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname || ""}?${searchParams?.toString() || ""}`;

  const [phase, setPhase] = useState("idle"); // "idle" | "loading" | "finishing"
  const activeRef = useRef(false);
  const finishTimerRef = useRef(null);
  const safetyTimerRef = useRef(null);
  const enterTimerRef = useRef(null);
  const prevRouteRef = useRef(routeKey);

  const clearTimers = () => {
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    finishTimerRef.current = null;
    safetyTimerRef.current = null;
  };

  const setMainState = (state) => {
    const main = document.getElementById("main-content");
    if (!main) return;
    if (state) {
      main.setAttribute("data-nav-state", state);
    } else {
      main.removeAttribute("data-nav-state");
    }
  };

  const completeNavigation = (animateEnter) => {
    clearTimers();
    if (activeRef.current) {
      activeRef.current = false;
      setPhase("finishing");
      finishTimerRef.current = setTimeout(() => {
        setPhase("idle");
      }, 280);
    }

    if (animateEnter) {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      setMainState("entering");
      enterTimerRef.current = setTimeout(() => {
        setMainState(null);
      }, 420);
    }
  };

  const startNavigation = () => {
    clearTimers();
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }

    activeRef.current = true;
    setPhase("loading");

    // Failsafe so the top bar never stays stuck if navigation is aborted
    safetyTimerRef.current = setTimeout(() => {
      if (activeRef.current) {
        completeNavigation(false);
      }
    }, 8000);
  };

  useEffect(() => {
    const onDocumentClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        anchor.hasAttribute("download") ||
        (anchor.getAttribute("target") || "").toLowerCase() === "_blank" ||
        anchor.getAttribute("role") === "tab" ||
        anchor.hasAttribute("data-bs-toggle") ||
        anchor.dataset.noLoader === "true"
      ) {
        return;
      }

      let targetUrl;
      try {
        targetUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (targetUrl.origin !== window.location.origin) return;
      if (targetUrl.protocol !== "http:" && targetUrl.protocol !== "https:") return;

      const nextKey = `${targetUrl.pathname}${targetUrl.search}`;
      const currKey = `${window.location.pathname}${window.location.search}`;
      if (nextKey === currKey) return;

      startNavigation();
    };

    const onPopState = () => {
      const currKey = `${window.location.pathname}${window.location.search}`;
      if (currKey !== prevRouteRef.current) {
        startNavigation();
      }
    };

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("popstate", onPopState);

    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (prevRouteRef.current !== routeKey) {
      prevRouteRef.current = routeKey;
      completeNavigation(true);
    } else if (activeRef.current) {
      completeNavigation(false);
    }
  }, [routeKey]);

  return (
    <div
      className={`nav-progress-bar ${phase !== "idle" ? `is-${phase}` : ""}`}
      aria-hidden="true"
    />
  );
}
