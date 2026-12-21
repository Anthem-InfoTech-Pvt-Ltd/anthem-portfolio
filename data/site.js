<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> Anthem_staging
// Single place for the values that still need real input from the owner.
// Empty strings are treated as "not set": the UI hides the link instead of
// rendering a broken one.
export const siteConfig = {
  // Hemant's Upwork profile (the stats in the badge row come from this profile)
  upworkUrl: "https://www.upwork.com/freelancers/hemantg",
  upworkAgencyUrl: "https://www.upwork.com/agencies/antheminfotech/",
  githubOrgUrl: "https://github.com/Anthem-InfoTech-Pvt-Ltd",
  // Booking page / scheduling widget URL, e.g. a Calendly or Cal.com link
  bookingUrl: "https://calendar.app.google/DMxZmXeheNf6pDPM8",
};

export const teamProfiles = [
  {
    label: "Anthem Infotech agency",
    upwork: "https://www.upwork.com/agencies/antheminfotech/",
    github: "https://github.com/Anthem-InfoTech-Pvt-Ltd",
  },
  {
    label: "Hemant, Top Rated Plus",
    upwork: "https://www.upwork.com/freelancers/hemantg",
    github: "https://github.com/anthemi",
  },
  {
    label: "Senior developer",
    upwork: "https://www.upwork.com/freelancers/~01407d753989a0e8d3",
    github: "https://github.com/diljeetrana",
  },
];

export const techStack = [
  "Next.js",
  "React",
  "Node.js",
  ".NET",
  "Python",
  "Azure",
  "SQL Server",
  "PostgreSQL",
  "AI & RAG",
  "iOS & Android",
  "DevOps",
  "Power BI",
];

export const upworkStats = [
  { value: "Top Rated Plus", label: "Upwork status" },
  { value: "100%", label: "Job Success" },
  { value: "17,955", label: "Hours worked" },
  { value: "72", label: "Completed jobs" },
  { value: "29", label: "Client reviews" },
];

export const featuredOffers = [
  {
    title: "AI Document Intelligence & RAG Systems",
    description:
      "Search, extract and answer questions across contracts, reports and records with retrieval-augmented AI your team can trust.",
    href: "/services/AI-Powered-Solutions",
    cta: "See AI solutions",
    image: "/images/home/offer-ai-rag.webp",
    imageAlt: "Documents flowing through an AI network into verified answers",
  },
  {
    title: "B2B SaaS MVPs in 6\u20138 Weeks",
    description:
      "From idea to a working, billable product. A fixed scope, weekly demos and a codebase you own from day one.",
    href: "/services/MVP-Development",
    cta: "See MVP development",
    image: "/images/home/offer-saas-mvp.webp",
    imageAlt: "App interface panels launching from a laptop",
  },
  {
    title: ".NET & Azure Modernization",
    description:
      "Move legacy ASP.NET and on-premise systems to current .NET and Azure without stopping the business that depends on them.",
    href: "/services/Enterprise-Software",
    cta: "See enterprise software",
    image: "/images/home/offer-azure-modernization.webp",
    imageAlt: "Legacy servers transforming into a connected cloud platform",
  },
];
<<<<<<< HEAD
=======
=======
// Single place for the values that still need real input from the owner.
// Empty strings are treated as "not set": the UI hides the link instead of
// rendering a broken one.
export const siteConfig = {
  // Hemant's Upwork profile (the stats in the badge row come from this profile)
  upworkUrl: "https://www.upwork.com/freelancers/hemantg",
  upworkAgencyUrl: "https://www.upwork.com/agencies/antheminfotech/",
  githubOrgUrl: "https://github.com/Anthem-InfoTech-Pvt-Ltd",
  // Booking page / scheduling widget URL, e.g. a Calendly or Cal.com link
  bookingUrl: "https://calendar.app.google/DMxZmXeheNf6pDPM8",
};

export const teamProfiles = [
  {
    label: "Anthem Infotech agency",
    upwork: "https://www.upwork.com/agencies/antheminfotech/",
    github: "https://github.com/Anthem-InfoTech-Pvt-Ltd",
  },
  {
    label: "Hemant, Top Rated Plus",
    upwork: "https://www.upwork.com/freelancers/hemantg",
    github: "https://github.com/anthemi",
  },
  {
    label: "Senior developer",
    upwork: "https://www.upwork.com/freelancers/~01407d753989a0e8d3",
    github: "https://github.com/diljeetrana",
  },
];

export const techStack = [
  "Next.js",
  "React",
  "Node.js",
  ".NET",
  "Python",
  "Azure",
  "SQL Server",
  "PostgreSQL",
  "AI & RAG",
  "iOS & Android",
  "DevOps",
  "Power BI",
];

export const upworkStats = [
  { value: "Top Rated Plus", label: "Upwork status", logo: true },
  { value: "100%", label: "Job Success" },
  { value: "17,955", label: "Hours worked" },
  { value: "72", label: "Completed jobs" },
  { value: "29", label: "Client reviews", rating: true },
];

// Feeds the aggregateRating structured data. Upwork shows Job Success, not a
// star average, so ratingValue is the owner-confirmed 5.0 and reviewCount
// must match the "Client reviews" stat above.
export const upworkRating = {
  ratingValue: 5,
  bestRating: 5,
  worstRating: 1,
  reviewCount: Number(
    upworkStats.find((stat) => stat.label === "Client reviews")?.value
  ),
};

export const featuredOffers = [
  {
    title: "AI Document Intelligence & RAG Systems",
    description:
      "Search, extract and answer questions across contracts, reports and records with retrieval-augmented AI your team can trust.",
    href: "/services/AI-Powered-Solutions",
    cta: "See AI solutions",
    kicker: "AI & automation",
    tags: ["RAG", "LLM Integration", "Intelligent Document Processing", "AI Agents"],
    aiTags: true,
    image: "/images/home/offer-ai-rag-light.webp",
    imageAlt: "An AI assistant answering a question from business documents with highlighted source citations",
  },
  {
    title: "B2B SaaS MVPs in 6\u20138 Weeks",
    description:
      "From idea to a working, billable product. A fixed scope, weekly demos and a codebase you own from day one.",
    href: "/services/MVP-Development",
    cta: "See MVP development",
    kicker: "Product engineering",
    tags: ["Next.js", "React", "Node.js", "PostgreSQL"],
    aiTags: false,
    image: "/images/home/offer-saas-mvp-light.webp",
    imageAlt: "A SaaS dashboard on laptop and phone beside a six-week launch roadmap",
  },
  {
    title: ".NET & Azure Modernization",
    description:
      "Move legacy ASP.NET and on-premise systems to current .NET and Azure without stopping the business that depends on them.",
    href: "/services/Enterprise-Software",
    cta: "See enterprise software",
    kicker: "Enterprise modernization",
    tags: [".NET", "Azure", "SQL Server", "DevOps"],
    aiTags: false,
    image: "/images/home/offer-azure-modernization-light.webp",
    imageAlt: "Data moving from an on-premise server into a secure, connected cloud platform with no downtime",
  },
];

export const techCategories = ["All", "AI", "Web & Mobile", "Backend", "Automation", "Cloud", "Data"];

export const techShowcase = [
  { name: "AI Agents", category: "AI", ring: "inner", icon: "fa-solid fa-robot", blurb: "Conversational agents and copilots that take action on your behalf." },
  { name: "RAG & LLMs", category: "AI", ring: "inner", icon: "fa-solid fa-brain", blurb: "Retrieval-augmented answers grounded in your own documents." },
  { name: "Vector Search", category: "AI", ring: "inner", icon: "fa-solid fa-magnifying-glass", blurb: "Semantic search and document Q&A across large record sets." },
  { name: "OCR & Document AI", category: "AI", ring: "inner", icon: "fa-solid fa-file-lines", blurb: "Google Document AI and OCR to turn scans into structured data." },
  { name: "React", category: "Web & Mobile", ring: "middle", icon: "fa-brands fa-react", blurb: "Interactive product interfaces and real-time dashboards." },
  { name: "Next.js", category: "Web & Mobile", ring: "middle", icon: "fa-solid fa-layer-group", blurb: "Fast, SEO-ready web apps and multi-tenant SaaS front ends." },
  { name: "Node.js", category: "Backend", ring: "middle", icon: "fa-brands fa-node-js", blurb: "APIs and real-time back ends built on clean architecture." },
  { name: "ASP.NET Core", category: "Backend", ring: "middle", icon: "fa-brands fa-microsoft", blurb: "Enterprise systems and modernization of legacy ASP.NET." },
  { name: "C#", category: "Backend", ring: "middle", icon: "fa-solid fa-code", blurb: "Scalable business logic for enterprise and SaaS platforms." },
  { name: "n8n", category: "Automation", ring: "middle", icon: "fa-solid fa-diagram-project", blurb: "End-to-end workflows that connect your CRM, payments and APIs." },
  { name: "Zapier", category: "Automation", ring: "middle", icon: "fa-solid fa-bolt", blurb: "Quick no-code automations wired into the tools your team uses." },
  { name: "GoHighLevel", category: "Automation", ring: "outer", icon: "fa-solid fa-gears", blurb: "CRM, pipelines and marketing automation set up end to end." },
  { name: "DocuSign", category: "Automation", ring: "outer", icon: "fa-solid fa-file-signature", blurb: "Signature and document flows tied into your business process." },
  { name: "Stripe", category: "Backend", ring: "outer", icon: "fa-brands fa-stripe", blurb: "Payments, subscriptions and loyalty programs that just work." },
  { name: "Supabase", category: "Data", ring: "outer", icon: "fa-solid fa-bolt-lightning", blurb: "Auth, storage and Postgres for fast-moving products." },
  { name: "PostgreSQL", category: "Data", ring: "outer", icon: "fa-solid fa-database", blurb: "Open-source relational data and analytics engines." },
  { name: "Azure", category: "Cloud", ring: "outer", icon: "fa-solid fa-cloud", blurb: "Cloud hosting, identity and zero-downtime migrations." },
  { name: "AWS", category: "Cloud", ring: "outer", icon: "fa-brands fa-aws", blurb: "Scalable infrastructure and production deployment." },
  { name: "Vercel", category: "Cloud", ring: "outer", icon: "fa-solid fa-cloud-arrow-up", blurb: "Production deployment for Next.js and v0 or Lovable codebases." },
  { name: "GitHub & CI/CD", category: "Cloud", ring: "outer", icon: "fa-brands fa-github", blurb: "Repository setup and automated build and release pipelines." },
];
>>>>>>> main
>>>>>>> Anthem_staging
