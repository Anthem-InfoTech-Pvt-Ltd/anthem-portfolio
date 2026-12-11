"use client";

import PropTypes from "prop-types";
import { memo, useMemo, useState } from "react";
import Link from "next/link";
import Tilt from "react-parallax-tilt";

// DOMParser description ke andar ki images load nahi karta
const stripHtml = (html) =>
  new DOMParser().parseFromString(html || "", "text/html").body.textContent || "";

const sliceAfterWordComplete = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  const lastSpaceIndex = text.lastIndexOf(" ", maxLength);
  if (lastSpaceIndex === -1) return text.slice(0, maxLength) + "...";
  return text.slice(0, lastSpaceIndex) + "...";
};

const toTitleCase = (str) =>
  str
    .split(" ")
    .map((word) =>
      word.charAt(0) === word.charAt(0).toUpperCase()
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

const WorkItemTwo = ({ data }) => {
  const [scale] = useState(1.04);

  // AOS.init yahan se hataya: WorkContainer already karta hai

  const fullDescription = useMemo(() => stripHtml(data.description), [data.description]);
  const plainTextDescription = sliceAfterWordComplete(fullDescription, 168);

  // useEffect(() => {
  //   const equalizeHeights = () => {
  //     const divs = document.querySelectorAll(".ViewProjectclass");
  //     if (window.innerWidth < 768) {
  //       divs.forEach((div) => (div.style.height = "auto"));
  //       return;
  //     }

  //     let maxHeight = 0;
  //     divs.forEach((div) => {
  //       div.style.height = "auto";
  //       const height = div.offsetHeight;
  //       if (height > maxHeight) maxHeight = height;
  //     });

  //     divs.forEach((div) => {
  //       div.style.height = `${maxHeight}px`;
  //     });
  //   };

  //   equalizeHeights();
  //   window.addEventListener("resize", equalizeHeights);
  //   return () => window.removeEventListener("resize", equalizeHeights);
  // }, []);

  return (
    <>
      <Tilt tiltEnable={false} scale={1} className="w-100 d-flex">
        <div className="card mb-4 custom-background-2 equal-card h-100 w-100 ">
          {/* Project Image & Title */}
          <Link
            href={`/ViewProject/${data.projectID}`}
            target="_blank"
            prefetch={false}
            style={{ color: "unset", textDecoration: "none" }}
          >
            <div className="card-img-top px-2 py-0 m-0">
              <div
                id="protfolio-project-title"
                className="image d-flex justify-content-center align-items-center text-align-center background-4 mt-2 px-3"
                style={{ height: "100px" }}
              >
                <h5
                  style={{
                    WebkitTextFillColor: "white",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
                    display: "inline-block",
                    textAlign: "center",
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {data.projectName}
                </h5>
              </div>
            </div>
          </Link>

          {/* Project Description */}
          <div className="card-body px-2 py-0 m-0">
            <Link
              href={`/ViewProject/${data.projectID}`}
              target="_blank"
              prefetch={false}
              style={{ color: "#222", textDecoration: "none" }}
            >
              <p
                className="card-text justify-content text-sm leading-snug"
                title={fullDescription}
              >
                {plainTextDescription}
              </p>
            </Link>

            {/* Technologies Tags */}
            <div className="tagcloud mt-1line-clamp">
              {(data?.technolgies || "")
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
                .filter((t) => {
                  const wordCount = t.split(" ").length;
                  return (
                    !t.includes(",") && // 🚫 sentence
                    wordCount <= 4 && // 🚫 too many words
                    t.length <= 30 // 🚫 very long text
                  );
                })
                .sort((a, b) => a.length - b.length)
                .slice(0, 4)
                .map((highlight, index) => (
                  <Link
                    key={index}
                    href={`/OurWork/${highlight
                      .replace(/\.js\b/gi, "-js")
                      .replace(/[\/\s_]+/g, "-")
                      .toLowerCase()}`}
                    prefetch={false}
                    style={{ textDecoration: "none" }}
                  >
                    <span className="line-clamp">{toTitleCase(highlight)}</span>
                  </Link>
                ))}
            </div>
          </div>

          {/* View More Button */}
          <div className="card-footer d-flex justify-content-end">
            <Link
              href={`/ViewProject/${data.projectID}`}
              target="_blank"
              prefetch={false}
              style={{ textDecoration: "none" }}
            >
              <button className="text-primary btn-View-More">
                View More<span className="pf-arrow" aria-hidden="true">&rarr;</span>
              </button>
            </Link>
          </div>
        </div>
        {/* <p>removed->  min-height: 380px;  from equal card</p> */}
        <style jsx>{`
          .equal-card {
            display: flex;
            flex-direction: column;
          }

          .equal-card .card-body {
            flex: 1;
          }

          .equal-card .card-footer {
            margin-top: auto;
          }
        `}</style>
      </Tilt>
    </>
  );
};

WorkItemTwo.propTypes = {
  data: PropTypes.object.isRequired,
};

export default memo(WorkItemTwo);
