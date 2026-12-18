import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "Marketing Automation Services in Chandigarh",
  description: "Automate and optimise your marketing campaigns with AI-driven tools. Enhance engagement, increase ROI, and streamline marketing strategies with Anthem Infotech\u2019s digital marketing and automation expertise.",
  alternates: { canonical: "/services/Marketing-Automation" },
  openGraph: {
    title: "Marketing Automation Services in Chandigarh",
    description: "Automate and optimise your marketing campaigns with AI-driven tools. Enhance engagement, increase ROI, and streamline marketing strategies with Anthem Infotech\u2019s digital marketing and automation expertise.",
    url: "/services/Marketing-Automation",
    siteName: "Anthem Infotech",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anthem Infotech - Web & AI Development Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketing Automation Services in Chandigarh",
    description: "Automate and optimise your marketing campaigns with AI-driven tools. Enhance engagement, increase ROI, and streamline marketing strategies with Anthem Infotech\u2019s digital marketing and automation expertise.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="Marketing-Automation" />
      {children}
      <ServiceFaq slug="Marketing-Automation" />
    </>
  );
}
