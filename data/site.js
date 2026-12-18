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
    image: "/images/home/offer-ai-rag-light.webp",
    imageAlt: "An AI assistant answering a question from business documents with highlighted source citations",
  },
  {
    title: "B2B SaaS MVPs in 6\u20138 Weeks",
    description:
      "From idea to a working, billable product. A fixed scope, weekly demos and a codebase you own from day one.",
    href: "/services/MVP-Development",
    cta: "See MVP development",
    image: "/images/home/offer-saas-mvp-light.webp",
    imageAlt: "A SaaS dashboard on laptop and phone beside a six-week launch roadmap",
  },
  {
    title: ".NET & Azure Modernization",
    description:
      "Move legacy ASP.NET and on-premise systems to current .NET and Azure without stopping the business that depends on them.",
    href: "/services/Enterprise-Software",
    cta: "See enterprise software",
    image: "/images/home/offer-azure-modernization-light.webp",
    imageAlt: "Data moving from an on-premise server into a secure, connected cloud platform with no downtime",
  },
];
