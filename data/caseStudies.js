// Any field left as null renders as "To be added" and keeps the page out of
// search indexes until every case study is complete. Fill each one with
// facts you can stand behind: a real problem, a real number, a real quote.
export const caseStudies = [
  {
    slug: "kpmg",
    client: "KPMG",
    title: "KPMG",
    industry: "Professional services",
    problem: null,
    solution: null,
    stack: [],
    result: null,
    quote: null,
    quoteAuthor: null,
  },
  {
    slug: "weihler-consulting-group",
    client: "Weihler Consulting Group",
    title: "Healthcare data file processing",
    industry: "Healthcare data",
    problem:
      "Complex healthcare data files had to be processed reliably, with tricky requirements that surfaced during testing.",
    solution:
      "Built the processing services in Java and Node.js, and resolved edge cases quickly as they appeared in testing.",
    stack: ["Java", "Node.js"],
    result: null,
    quote:
      "Hemant and Team is very talented and quickly understands issues during testing and quickly finds solutions to complex requirements.",
    quoteAuthor: "Ryan Weihler, President, Weihler Consulting Group",
  },
  {
    slug: "grpsys",
    client: "Grpsys LLP",
    title: "Proof-of-concept apps that became products",
    industry: "Technology",
    problem: null,
    solution:
      "Built multiple proof-of-concept applications over four years, several of which grew into full products.",
    stack: [],
    result: null,
    quote:
      "We have built multiple POC applications that later became full-blown products. Their focus on quality is unmatched, and their reliability makes them a trusted partner.",
    quoteAuthor: "Farshad Farhand, Head of Technology, Grpsys LLP",
  },
  {
    slug: "dropcap",
    client: "DropCap Rights Agency & Marketplace",
    title: "DropCap Rights Agency and Marketplace",
    industry: "Publishing and rights",
    problem: null,
    solution:
      "Embedded engineering team working with the CTO for over two years, with daily updates and extra hours when deadlines demanded it.",
    stack: [],
    result: null,
    quote:
      "They are competent, proactive, and timely. They provide daily updates, ask great questions, and provide excellent solutions.",
    quoteAuthor: "Mark Traynor, CTO & Co-Founder, DropCap Rights Agency & Marketplace",
  },
];

export const isCaseStudyComplete = (study) =>
  Boolean(
    study.problem &&
      study.solution &&
      study.result &&
      study.quote &&
      study.stack.length > 0
  );
