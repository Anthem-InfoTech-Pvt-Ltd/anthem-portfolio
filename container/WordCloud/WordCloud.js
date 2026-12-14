"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import cloud from "d3-cloud";
import { useRouter } from "next/navigation";
import { getToken } from "../../services/tokenservice";
import { getProjects } from "../../services/projectsservices";
import Loader from "../Loader/Loader";
import "./WordCloud.css";

const normaliseKey = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

const slugFor = (text) =>
  text
    .toLowerCase()
    .replace(/\.js\b/g, "-js")
    .replace(/[\/\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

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

const layoutSettings = (width) => {
  if (width < 520) return { height: 560, fonts: [13, 32], limit: 60 };
  if (width < 900) return { height: 540, fonts: [14, 44], limit: 100 };
  return { height: Math.min(640, Math.round(width * 0.5)), fonts: [15, 58], limit: 150 };
};

const WordCloud = ({ classOption = "" }) => {
  const router = useRouter();
  const stageRef = useRef(null);
  const [token, setToken] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [width, setWidth] = useState(0);
  const [placed, setPlaced] = useState([]);
  const [activeKey, setActiveKey] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const data = await getToken();
        if (data?.token) setToken(data.token);
      } catch (err) {
        console.error("Token fetch error:", err);
      }
    };
    fetchToken();
  }, []);

  useEffect(() => {
    if (!token) return;
    const fetchProjects = async () => {
      try {
        const data = await getProjects(token);
        setProjects(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Project fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [token]);

  const words = useMemo(() => buildWords(projects), [projects]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [loading, words.length]);

  const { height, fonts, limit } = layoutSettings(width);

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
      return fonts[0] + (fonts[1] - fonts[0]) * Math.sqrt(ratio);
    };

    cloud()
      .size([width, height])
      .words(visible.map((word) => ({ ...word, size: sizeFor(word.count) })))
      .padding(width < 520 ? 5 : 8)
      .rotate(0)
      .spiral("rectangular")
      .font(fontFamily)
      .fontWeight(700)
      .fontSize((word) => word.size)
      .on("end", (result) => {
        if (!cancelled) setPlaced(result);
      })
      .start();

    return () => {
      cancelled = true;
    };
  }, [words, width, height, fonts, limit]);

  const handlePointerMove = (event) => {
    const stage = stageRef.current;
    if (!stage) return;
    const bounds = stage.getBoundingClientRect();
    stage.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    stage.style.setProperty("--my", `${event.clientY - bounds.top}px`);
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
                    <g
                      className="wc-float"
                      style={{
                        "--fd": `${5 + (index % 7)}s`,
                        "--fdl": `${-(index % 9) * 0.7}s`,
                      }}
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
                          style={{ "--i": index }}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize={word.size}
                        >
                          {word.text}
                        </text>
                      </a>
                    </g>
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
