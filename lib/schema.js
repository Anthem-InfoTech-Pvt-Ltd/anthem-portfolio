<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> Anthem_staging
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
<<<<<<< HEAD
=======
=======
const SITE = "https://antheminfotech.com";
const LOGO =
  "https://res.cloudinary.com/dzmfvr3dm/image/upload/images/logo/logo.webp";

import servicesData from "@/data/services/services.json";
import { serviceFaqs } from "@/data/services/faqs";
import { homeFaqs } from "@/data/homeFaqs";
import { contactFaqs } from "@/data/contactFaqs";
import { upworkRating } from "@/data/site";

// dataTitle must match the "title" field of the entry in data/services/services.json
export const services = [
  {
    name: "AI-Powered Solutions",
    slug: "AI-Powered-Solutions",
    dataTitle: "AI-Powered Solutions",
    serviceType: "AI and machine learning development",
    description:
      "AI, machine learning and RAG systems that automate document-heavy and decision-heavy work.",
  },
  {
    name: "Custom Software Development",
    slug: "Custom-Software",
    dataTitle: "Custom Software Development",
    serviceType: "Custom software development",
    description: "Bespoke software built around your workflows.",
  },
  {
    name: "MVP Development",
    slug: "MVP-Development",
    dataTitle: "MVP Development",
    serviceType: "MVP and SaaS product development",
    description: "B2B SaaS and product MVPs shipped in 6 to 8 weeks.",
  },
  {
    name: "Enterprise Software",
    slug: "Enterprise-Software",
    dataTitle: "Enterprise Software",
    serviceType: "Enterprise software development",
    description: ".NET and Azure based enterprise applications and modernization.",
  },
  {
    name: "Web and Mobile Apps",
    slug: "Web-Mobile-Apps",
    dataTitle: "Web & Mobile Apps",
    serviceType: "Web and mobile app development",
    description: "Responsive web applications and cross-platform mobile apps.",
  },
  {
    name: "UI/UX Design",
    slug: "UI-UX-Design",
    dataTitle: "UI/UX Design",
    serviceType: "UI and UX design",
    description: "Product design, prototyping and design systems.",
  },
  {
    name: "Data Analysis and ETL",
    slug: "Data-Analysis-ETL",
    dataTitle: "Data Analysis & ETL",
    serviceType: "Data analysis and ETL",
    description: "Data pipelines, dashboards and analytics.",
  },
  {
    name: "Marketing Automation",
    slug: "Marketing-Automation",
    dataTitle: "Marketing Automation",
    serviceType: "Marketing automation",
    description: "Workflow and campaign automation.",
  },
  {
    name: "On-Demand Dedicated Talent",
    slug: "On-Demand-Dedicated-Talent",
    dataTitle: "On-Demand Dedicated Talent",
    serviceType: "Dedicated developer staffing",
    description: "Dedicated engineers and teams that scale with your roadmap.",
  },
];

const organizationRef = { "@id": `${SITE}/#organization` };
const serviceUrl = (slug) => `${SITE}/services/${slug}`;
const serviceId = (slug) => `${serviceUrl(slug)}#service`;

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
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: upworkRating.ratingValue,
        bestRating: upworkRating.bestRating,
        worstRating: upworkRating.worstRating,
        ratingCount: upworkRating.reviewCount,
        reviewCount: upworkRating.reviewCount,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software product development services",
        itemListElement: services.map(({ name, slug, description }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": serviceId(slug),
            name,
            description,
            url: serviceUrl(slug),
            provider: organizationRef,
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

export function getServiceSchema(slug) {
  const service = services.find((item) => item.slug === slug);
  if (!service) return null;

  const content = Array.isArray(servicesData)
    ? servicesData.find((item) => item.title === service.dataTitle)
    : null;
  const keyServices = content?.key_services ?? [];

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(slug),
    name: service.name,
    serviceType: service.serviceType,
    description: content?.introduction || service.description,
    url: serviceUrl(slug),
    mainEntityOfPage: serviceUrl(slug),
    provider: organizationRef,
    areaServed: "Worldwide",
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Startups, SMEs and enterprises",
    },
    ...(keyServices.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.name} offerings`,
        itemListElement: keyServices.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.name,
            description: item.description,
          },
        })),
      },
    }),
  };
}

export function getServiceFaqSchema(slug) {
  const faqs = serviceFaqs[slug];
  if (!faqs || faqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${serviceUrl(slug)}#faq`,
    url: serviceUrl(slug),
    about: { "@id": serviceId(slug) },
    inLanguage: "en",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function getHomeFaqSchema() {
  if (homeFaqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE}/#faq`,
    url: SITE,
    about: organizationRef,
    isPartOf: { "@id": `${SITE}/#website` },
    inLanguage: "en",
    mainEntity: homeFaqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function getContactFaqSchema() {
  if (contactFaqs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE}/contact-us#faq`,
    url: `${SITE}/contact-us`,
    about: organizationRef,
    isPartOf: { "@id": `${SITE}/#website` },
    inLanguage: "en",
    mainEntity: contactFaqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export const servicesIndexSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE}/services#webpage`,
  url: `${SITE}/services`,
  name: "Software Development Services",
  isPartOf: { "@id": `${SITE}/#website` },
  about: organizationRef,
  mainEntity: {
    "@type": "ItemList",
    name: "Anthem Infotech services",
    numberOfItems: services.length,
    itemListElement: services.map(({ name, slug, description }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: serviceUrl(slug),
      name,
      item: {
        "@type": "Service",
        "@id": serviceId(slug),
        name,
        description,
        url: serviceUrl(slug),
        provider: organizationRef,
      },
    })),
  },
};
>>>>>>> main
>>>>>>> Anthem_staging
