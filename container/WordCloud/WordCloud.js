"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import cloud from "d3-cloud";
import { useRouter } from "next/navigation";
import { getToken } from "../../services/tokenservice";
import { getProjects } from "../../services/projectsservices";
import Loader from "../Loader/Loader";
import "./WordCloud.css";

const CACHE_MS = 5 * 60 * 1000;
let projectsCache = null;
let cacheTime = 0;

const isCacheFresh = () => projectsCache !== null && Date.now() - cacheTime < CACHE_MS;

const normaliseKey = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

const slugFor = (text) =>
  text
    .toLowerCase()
    .replace(/\.js\b/g, "-js")
    .replace(/[\/\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

// Deterministic PRNG so the layout stays stable across resizes and re-renders.
const createSeededRandom = (seed = 0x13579bdf) => {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
};

// Merges spelling variants ("Next Js", "Next.js", "Next js") and counts the projects using each technology.
const buildWords = (projects) => {
  const byKey = new Map();

  projects.forEach((project) => {
    if (!project.technolgies) return;
    const seenInProject = new Set();

    project.technolgies.split(",").forEach((raw) => {
      const text = raw.trim();
      const key = normaliseKey(text);
      if (!key || text.length > 40 || seenInProject.has(key)) return;
      seenInProject.add(key);

      const entry = byKey.get(key) || { key, count: 0, variants: new Map() };
      entry.count += 1;
      entry.variants.set(text, (entry.variants.get(text) || 0) + 1);
      byKey.set(key, entry);
    });
  });

  const sorted = [...byKey.values()]
    .map((entry) => ({
      key: entry.key,
      count: entry.count,
      text: [...entry.variants.entries()].sort((a, b) => b[1] - a[1])[0][0],
    }))
    .sort((a, b) => b.count - a.count || a.text.localeCompare(b.text));

  return sorted.map((word, rank) => {
    const share = rank / sorted.length;
    const tier = share < 0.08 ? 1 : share < 0.28 ? 2 : share < 0.6 ? 3 : 4;
    return { ...word, rank, tier };
  });
};

// Returns only primitive values so effect dependencies never trigger an infinite re-layout loop.
const layoutSettings = (width) => {
  if (width < 520) return { height: 560, minFont: 13, maxFont: 32, limit: 60 };
  if (width < 900) return { height: 540, minFont: 14, maxFont: 44, limit: 100 };
  return { height: Math.min(640, Math.round(width * 0.5)), minFont: 15, maxFont: 58, limit: 150 };
};

const WordCloud = ({ classOption = "" }) => {
  const router = useRouter();
  const stageRef = useRef(null);
  const pointerRafRef = useRef(0);
  const latestPointerRef = useRef({ x: 0, y: 0 });
  const [projects, setProjects] = useState(() => (isCacheFresh() ? projectsCache : []));
  const [loading, setLoading] = useState(() => !isCacheFresh());
  const [width, setWidth] = useState(0);
  const [placed, setPlaced] = useState([]);
  const [activeKey, setActiveKey] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (isCacheFresh()) {
      setProjects(projectsCache);
      setLoading(false);
      return undefined;
    }

    let cancelled = false;

    const loadProjects = async () => {
      try {
        if (!localStorage.getItem("token")) {
          await getToken();
        }
        const data = await getProjects();
        const rawList = Array.isArray(data) ? data : data?.data || data?.projects || [];
        const published = rawList.filter(
          (project) =>
            project.isPublished === undefined ||
            project.isPublished === true ||
            project.isPublished === 1
        );

        if (published.length > 0) {
          projectsCache = published;
          cacheTime = Date.now();
        }
        if (!cancelled) setProjects(published);
      } catch (err) {
        console.error("Technologies load error:", err);
        if (!cancelled) setProjects([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  const words = useMemo(() => buildWords(projects), [projects]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = Math.round(entry.contentRect.width);
      if (nextWidth > 0) {
        setWidth((prev) => (prev === nextWidth ? prev : nextWidth));
      }
    });

    observer.observe(stage);
    return () => observer.disconnect();
  }, [loading, words.length]);

  useEffect(() => {
    return () => {
      if (pointerRafRef.current) cancelAnimationFrame(pointerRafRef.current);
    };
  }, []);

  const { height, minFont, maxFont, limit } = layoutSettings(width);

  useEffect(() => {
    if (!width || words.length === 0) return undefined;

    const visible = words.slice(0, limit);
    const maxCount = visible[0].count;
    const minCount = visible[visible.length - 1].count;
    const fontFamily = stageRef.current
      ? getComputedStyle(stageRef.current).fontFamily
      : "sans-serif";
    let cancelled = false;

    const sizeFor = (count) => {
      const ratio = maxCount === minCount ? 0 : (count - minCount) / (maxCount - minCount);
      return minFont + (maxFont - minFont) * Math.sqrt(ratio);
    };

    const layout = cloud()
      .size([width, height])
      .words(visible.map((word) => ({ ...word, size: sizeFor(word.count) })))
      .padding(width < 520 ? 5 : 8)
      .rotate(0)
      .spiral("rectangular")
      .random(createSeededRandom())
      .timeInterval(25)
      .font(fontFamily)
      .fontWeight(700)
      .fontSize((word) => word.size)
      .on("end", (result) => {
        if (!cancelled) setPlaced(result);
      });

    layout.start();

    return () => {
      cancelled = true;
      layout.stop();
    };
  }, [words, width, height, minFont, maxFont, limit]);

  const handlePointerMove = (event) => {
    latestPointerRef.current = { x: event.clientX, y: event.clientY };
    if (pointerRafRef.current) return;

    pointerRafRef.current = requestAnimationFrame(() => {
      pointerRafRef.current = 0;
      const stage = stageRef.current;
      if (!stage) return;
      const bounds = stage.getBoundingClientRect();
      const { x, y } = latestPointerRef.current;
      stage.style.setProperty("--mx", `${Math.round(x - bounds.left)}px`);
      stage.style.setProperty("--my", `${Math.round(y - bounds.top)}px`);
    });
  };

  const openWord = (event, word) => {
    event.preventDefault();
    router.push(`/OurWork/${slugFor(word.text)}`);
  };

  const queryKey = normaliseKey(query);
  const isHit = (word) =>
    word.key === activeKey || (queryKey !== "" && word.key.includes(queryKey));
  const hasFocus = activeKey !== null || queryKey !== "";
  const matchCount = queryKey ? placed.filter((word) => word.key.includes(queryKey)).length : 0;
  const activeWord = placed.find((word) => word.key === activeKey);

  let readout;
  if (activeWord) {
    readout = (
      <>
        <strong>{activeWord.text}</strong>
        <span>
          used in {activeWord.count} {activeWord.count === 1 ? "project" : "projects"}
        </span>
        <em>Select to view the work</em>
      </>
    );
  } else if (queryKey) {
    readout = (
      <>
        <strong>{matchCount}</strong>
        <span>{matchCount === 1 ? "match" : "matches"} for &ldquo;{query}&rdquo;</span>
      </>
    );
  } else {
    readout = (
      <>
        <strong>{words.length}</strong>
        <span>technologies across</span>
        <strong>{projects.length}</strong>
        <span>projects</span>
      </>
    );
  }

  return (
    <div className={`wc-wrap ${classOption}`}>
      <div className="container">
        {loading ? (
          <Loader />
        ) : words.length > 0 ? (
          <div className="wc-panel">
            <div className="wc-toolbar">
              <p className="wc-readout" aria-live="polite">
                {readout}
              </p>
              <label className="wc-search">
                <span className="wc-visually-hidden">Filter technologies</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter Technologies"
                  autoComplete="off"
                />
              </label>
            </div>

            <div
              ref={stageRef}
              className="wc-stage"
              style={{ height }}
              onPointerMove={handlePointerMove}
            >
              <svg
                className={`wc-svg${hasFocus ? " has-focus" : ""}`}
                width={width || "100%"}
                height={height}
                viewBox={`0 0 ${width || 1} ${height}`}
                role="group"
                aria-label="Technologies we use, sized by the number of projects"
              >
                {placed.map((word, index) => (
                  <g
                    key={word.key}
                    transform={`translate(${width / 2 + word.x},${height / 2 + word.y})`}
                  >
                    <a
                      href={`/OurWork/${slugFor(word.text)}`}
                      onClick={(event) => openWord(event, word)}
                      onMouseEnter={() => setActiveKey(word.key)}
                      onMouseLeave={() => setActiveKey(null)}
                      onFocus={() => setActiveKey(word.key)}
                      onBlur={() => setActiveKey(null)}
                      aria-label={`${word.text}, ${word.count} ${
                        word.count === 1 ? "project" : "projects"
                      }`}
                    >
                      <text
                        className={`wc-word${isHit(word) ? " is-hit" : ""}`}
                        data-tier={word.tier}
                        style={{ "--i": Math.min(index, 40) }}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={word.size}
                      >
                        {word.text}
                      </text>
                    </a>
                  </g>
                ))}
              </svg>
            </div>

            <p className="wc-hint">
              Larger words appear in more projects. Hover to focus one, or filter the list above.
            </p>
          </div>
        ) : (
          <p className="text-center">No technologies available.</p>
        )}
      </div>
    </div>
  );
};

export default WordCloud;
