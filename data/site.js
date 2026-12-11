// Single place for the values that still need real input from the owner.
// Empty strings are treated as "not set": the UI hides the link instead of
// rendering a broken one.
export const siteConfig = {
  // Hemant's Upwork profile URL, e.g. https://www.upwork.com/freelancers/~xxxxxxxx
  upworkUrl: "",
  // Booking page / scheduling widget URL, e.g. a Calendly or Cal.com link
  bookingUrl: "",
};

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
  },
  {
    title: "B2B SaaS MVPs in 6\u20138 Weeks",
    description:
      "From idea to a working, billable product. A fixed scope, weekly demos and a codebase you own from day one.",
    href: "/services/MVP-Development",
    cta: "See MVP development",
  },
  {
    title: ".NET & Azure Modernization",
    description:
      "Move legacy ASP.NET and on-premise systems to current .NET and Azure without stopping the business that depends on them.",
    href: "/services/Enterprise-Software",
    cta: "See enterprise software",
  },
];
