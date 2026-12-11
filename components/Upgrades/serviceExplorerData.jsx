import React from "react";

const svgProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

export const ICONS = {
  "1": (
    <svg {...svgProps}>
      <path d="M16 16 6 24l10 8" />
      <path d="M32 16l10 8-10 8" />
      <path d="M27 10 21 38" />
    </svg>
  ),
  "2": (
    <svg {...svgProps}>
      <rect x="4" y="10" width="30" height="20" rx="2" />
      <path d="M2 36h34" />
      <rect x="34" y="18" width="10" height="20" rx="2" />
      <path d="M38 34h2" />
    </svg>
  ),
  "3": (
    <svg {...svgProps}>
      <rect x="9" y="6" width="22" height="36" rx="1.5" />
      <path d="M31 18h8v24h-8" />
      <path d="M15 13h10M15 21h10M15 29h10M15 37h10" />
    </svg>
  ),
  "4": (
    <svg {...svgProps}>
      <rect x="14" y="14" width="20" height="20" rx="3" />
      <rect x="20" y="20" width="8" height="8" />
      <path d="M19 6v8M24 6v8M29 6v8M19 34v8M24 34v8M29 34v8M6 19h8M6 24h8M6 29h8M34 19h8M34 24h8M34 29h8" />
    </svg>
  ),
  "6": (
    <svg {...svgProps}>
      <path d="M8 6v34h34" />
      <rect x="14" y="26" width="6" height="14" />
      <rect x="25" y="18" width="6" height="22" />
      <rect x="36" y="10" width="6" height="30" />
    </svg>
  ),
  "7": (
    <svg {...svgProps}>
      <path d="M8 20v10h8l16 10V10L16 20H8z" />
      <path d="M38 18c3 2 3 10 0 12" />
      <path d="m14 30 3 10h5l-2-8" />
    </svg>
  ),
  "8": (
    <svg {...svgProps}>
      <rect x="6" y="8" width="36" height="32" rx="3" />
      <path d="M6 16h36M16 16v24" />
      <path d="M22 24h14M22 30h10" />
    </svg>
  ),
  "10": (
    <svg {...svgProps}>
      <path d="M24 6c8 4 12 12 10 22l-6 6H20l-6-6C12 18 16 10 24 6z" />
      <circle cx="24" cy="19" r="3" />
      <path d="m14 30-6 6 8-2M34 30l6 6-8-2M21 38l3 5 3-5" />
    </svg>
  ),
};

export const EXTRAS = {
  "1": {
    outcomes: [
      "Workflows mapped to how your team really works",
      "Clean, documented code you own from day one",
      "Built to scale as your operations grow",
    ],
    tags: [".NET", "React", "Azure"],
  },
  "2": {
    outcomes: [
      "Responsive web apps and iOS & Android apps",
      "One consistent design language on every screen",
      "Fast load times and smooth interactions",
    ],
    tags: ["React", "Next.js", "iOS & Android"],
  },
  "3": {
    outcomes: [
      "Secure role-based access and audit trails",
      "Integrations with the systems you already run",
      "Reliable under large data and user volumes",
    ],
    tags: [".NET", "SQL Server", "Azure"],
  },
  "4": {
    outcomes: [
      "Automate repetitive document and support work",
      "Answers grounded in your own data with RAG",
      "Predictive analytics your team can act on",
    ],
    tags: ["AI & RAG", "Python", "Azure"],
  },
  "6": {
    outcomes: [
      "Pipelines that clean and unify scattered data",
      "Dashboards your leaders actually open",
      "Decisions backed by live numbers",
    ],
    tags: ["Power BI", "PostgreSQL", "SQL Server"],
  },
  "7": {
    outcomes: [
      "Lead capture routed straight to your team",
      "Campaigns that run on schedule without manual effort",
      "Clear reporting on what is working",
    ],
    tags: ["Automation", "Node.js", "Analytics"],
  },
  "8": {
    outcomes: [
      "User flows tested before any code is written",
      "Interfaces that are clear and accessible",
      "Design systems that keep products consistent",
    ],
    tags: ["Research", "Prototyping", "Design systems"],
  },
  "10": {
    outcomes: [
      "Fixed scope with weekly demos",
      "Validate with real users quickly",
      "A codebase you can keep building on",
    ],
    tags: ["Next.js", "Node.js", "PostgreSQL"],
  },
};
