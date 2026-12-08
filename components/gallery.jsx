import React, { memo, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import "./Gallery.css";

const API_BASE = "http://anthemwebsiteapi.antheminfotech.com/api/Portfolio";
const ALL_PROJECTS_URL =
  "http://localhost:5000/api/website/get-all-publish-projects";

const CATEGORIES = [
  { label: "All", url: ALL_PROJECTS_URL },
  { label: "Responsive Website", url: `${API_BASE}/GetResponsive` },
  { label: "ASP.Net & Core", url: `${API_BASE}/GetASPNetDevelopment` },
  { label: "MVC.Net", url: `${API_BASE}/GetMVCProjects` },
  { label: "WordPress & PHP", url: `${API_BASE}/GetWordPressProjects` },
  { label: "HTML5", url: `${API_BASE}/GetHTML5Projects` },
  { label: "Mobile Apps", url: `${API_BASE}/GetMobileProjects` },
  { label: "HTML5/CSS3", url: `${API_BASE}/GetCSSProjects` },
  { label: "JQuery", url: `${API_BASE}/GetJQueryProjects` },
];

const INITIAL_VISIBLE = 6;
const IMAGE_BASE = "https://antheminfotech.com/PortfolioImages/";

// Module-level cache: category dobara click ya page revisit karne par instant load
const projectsCache = new Map();

const ProjectCard = memo(function ProjectCard({ project }) {
  return (
    <Link
      className="col-sm-4"
      to={`/projectDetails/${project.projectName}/${project.projectSubCategory}`}
    >
      <div className="card gallery-card">
        <div className="card-body">
          <h3 className="card-title gallery-card-title">{project.projectName}</h3>
          <p className="card-text gallery-card-text">{project.smallDesciption}</p>
        </div>
        <div className="card-footer">
          <img
            className="gallery-card-img"
            src={`${IMAGE_BASE}${project.projectImage}`}
            alt={project.projectName || "Project"}
            loading="lazy"
            decoding="async"
            width="300"
            height="150"
          />
        </div>
      </div>
    </Link>
  );
});

const SkeletonCards = () =>
  Array.from({ length: INITIAL_VISIBLE }).map((_, i) => (
    <div key={i} className="col-sm-4">
      <div className="card gallery-card gallery-skeleton" />
    </div>
  ));

export const Gallery = () => {
  const [selectedOption, setSelectedOption] = useState("All");
  const [projects, setProjects] = useState(
    () => projectsCache.get("All") || []
  );
  const [status, setStatus] = useState(
    projectsCache.has("All") ? "success" : "loading"
  );
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setShowAll(false);

    if (projectsCache.has(selectedOption)) {
      setProjects(projectsCache.get(selectedOption));
      setStatus("success");
      return;
    }

    const controller = new AbortController();
    const { url } = CATEGORIES.find((c) => c.label === selectedOption);
    const token = localStorage.getItem("Token");

    setStatus("loading");

    fetch(url, {
      signal: controller.signal,
      // Agar endpoints public hain to ye header hata do -> CORS preflight bhi nahi lagega
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        projectsCache.set(selectedOption, data);
        setProjects(data);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // fast category switch -> stale response ignore
        console.error("Error fetching projects:", err);
        setStatus("error");
      });

    return () => controller.abort();
  }, [selectedOption]);

  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_VISIBLE);

  return (
    <div id="portfolio" className="text-center">
      <div className="container">
        <div className="section-title">
          <div className="container">
            <div className="col-md-12 section-title">
              <h2>Portfolio</h2>
            </div>
          </div>
          <nav className="navbar navbar-expand-lg navbar-light gradient-bg">
            <div className="container col-md-12">
              <ul className="nav navbar-nav">
                {CATEGORIES.map(({ label }) => (
                  <li key={label}>
                    <a
                      className={`gallery-link page-scroll ${
                        selectedOption === label ? "active" : ""
                      }`}
                      onClick={() => setSelectedOption(label)}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="row">
          {status === "loading" && <SkeletonCards />}

          {status === "error" && (
            <p className="col-xs-12">
              Projects load nahi ho paaye. Please try again.
            </p>
          )}

          {status === "success" &&
            visibleProjects.map((project) => (
              <ProjectCard
                key={project.id ?? `${project.projectName}-${project.projectSubCategory}`}
                project={project}
              />
            ))}

          {status === "success" && projects.length > INITIAL_VISIBLE && (
            <div className="col-xs-12 text-center">
              <a
                className="btn btn-custom btn-lg page-scroll gallery-toggle"
                onClick={() => setShowAll((prev) => !prev)}
              >
                <FontAwesomeIcon icon={showAll ? faChevronUp : faChevronDown} />
                <span style={{ marginLeft: "5px" }}>
                  {showAll ? "Hide" : "See More"}
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};