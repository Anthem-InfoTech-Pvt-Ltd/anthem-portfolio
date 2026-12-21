const SITE = "https://antheminfotech.com";
const LOGO =
  "https://res.cloudinary.com/dzmfvr3dm/image/upload/images/logo/logo.webp";

const services = [
  ["AI-Powered Solutions", "AI-Powered-Solutions", "AI, machine learning and RAG systems that automate document-heavy and decision-heavy work."],
  ["Custom Software Development", "Custom-Software", "Bespoke software built around your workflows."],
  ["MVP Development", "MVP-Development", "B2B SaaS and product MVPs shipped in 6 to 8 weeks."],
  ["Enterprise Software", "Enterprise-Software", ".NET and Azure based enterprise applications and modernization."],
  ["Web and Mobile Apps", "Web-Mobile-Apps", "Responsive web applications and cross-platform mobile apps."],
  ["UI/UX Design", "UI-UX-Design", "Product design, prototyping and design systems."],
  ["Data Analysis and ETL", "Data-Analysis-ETL", "Data pipelines, dashboards and analytics."],
  ["Marketing Automation", "Marketing-Automation", "Workflow and campaign automation."],
  ["On-Demand Dedicated Talent", "On-Demand-Dedicated-Talent", "Dedicated engineers and teams that scale with your roadmap."],
];

export const organizationGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE}/#organization`,
      name: "Anthem Infotech Pvt. Ltd.",
      alternateName: "Anthem Infotech",
      url: SITE,
      logo: { "@type": "ImageObject", url: LOGO },
      image: LOGO,
      description:
        "Software product development and maintenance company building custom software, AI solutions, MVPs and enterprise applications for global businesses since 2011.",
      foundingDate: "2011",
      email: "info@antheminfotech.com",
      telephone: "+91-9815-34-0123",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "#11, Floor 11, Sushma Infinium, Chandigarh - Ambala Highway, Near Best Price",
        addressLocality: "Zirakpur",
        addressRegion: "Punjab",
        postalCode: "140603",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 30.7333, longitude: 76.7794 },
      areaServed: "Worldwide",
      knowsAbout: [
        "Custom software development",
        "AI and machine learning",
        "Retrieval augmented generation",
        "MVP development",
        ".NET and Azure",
        "Web and mobile app development",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "info@antheminfotech.com",
          telephone: "+91-9815-34-0123",
          availableLanguage: ["English", "Hindi", "Punjabi"],
        },
      ],
      sameAs: [
        "https://www.linkedin.com/company/antheminfotech",
        "https://www.facebook.com/antheminfotech",
        "https://twitter.com/AnthemInfotech",
        "https://www.upwork.com/agencies/antheminfotech/",
        "https://github.com/Anthem-InfoTech-Pvt-Ltd",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software product development services",
        itemListElement: services.map(([name, slug, description]) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            description,
            url: `${SITE}/services/${slug}`,
            provider: { "@id": `${SITE}/#organization` },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Anthem Infotech Pvt. Ltd.",
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#organization` },
    },
  ],
};
