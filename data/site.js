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

export const techCategories = ["All", "Web & Mobile", "Backend", "Cloud", "Data", "AI"];

export const techShowcase = [
  { name: "AI & RAG", category: "AI", ring: "inner", icon: "fa-solid fa-wand-magic-sparkles", blurb: "Document intelligence, copilots and agents that answer from your own data." },
  { name: ".NET", category: "Backend", ring: "inner", icon: "fa-brands fa-microsoft", blurb: "Enterprise systems and modernization of legacy ASP.NET." },
  { name: "Azure", category: "Cloud", ring: "inner", icon: "fa-solid fa-cloud", blurb: "Cloud hosting, identity and zero-downtime migrations." },
  { name: "PostgreSQL", category: "Data", ring: "inner", icon: "fa-solid fa-database", blurb: "Open-source relational data for modern SaaS products." },
  { name: "React", category: "Web & Mobile", ring: "inner", icon: "fa-brands fa-react", blurb: "Interactive product interfaces and dashboards." },
  { name: "Next.js", category: "Web & Mobile", ring: "outer", icon: "fa-solid fa-layer-group", blurb: "Fast, SEO-ready web apps and marketing sites." },
  { name: "Node.js", category: "Backend", ring: "outer", icon: "fa-brands fa-node-js", blurb: "APIs and real-time back ends for SaaS products." },
  { name: "Python", category: "Backend", ring: "outer", icon: "fa-brands fa-python", blurb: "Data pipelines, automation and AI services." },
  { name: "SQL Server", category: "Data", ring: "outer", icon: "fa-solid fa-server", blurb: "Reliable relational data for enterprise applications." },
  { name: "iOS & Android", category: "Web & Mobile", ring: "outer", icon: "fa-solid fa-mobile-screen-button", blurb: "Mobile apps for both app stores from one team." },
  { name: "DevOps", category: "Cloud", ring: "outer", icon: "fa-solid fa-infinity", blurb: "CI/CD pipelines, monitoring and calm releases." },
  { name: "Power BI", category: "Data", ring: "outer", icon: "fa-solid fa-chart-column", blurb: "Dashboards that turn raw data into decisions." },
];
