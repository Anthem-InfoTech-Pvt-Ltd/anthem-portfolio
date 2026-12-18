import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "Data Analysis & ETL Solutions Company in Chandigarh",
  description: "Unlock the power of your data with data analysis, ETL pipelines, and custom dashboards. Make smarter, data-driven decisions with our AI-enabled analytics solutions.",
  alternates: { canonical: "/services/Data-Analysis-ETL" },
  openGraph: {
    title: "Data Analysis & ETL Solutions Company in Chandigarh",
    description: "Unlock the power of your data with data analysis, ETL pipelines, and custom dashboards. Make smarter, data-driven decisions with our AI-enabled analytics solutions.",
    url: "/services/Data-Analysis-ETL",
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
    title: "Data Analysis & ETL Solutions Company in Chandigarh",
    description: "Unlock the power of your data with data analysis, ETL pipelines, and custom dashboards. Make smarter, data-driven decisions with our AI-enabled analytics solutions.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="Data-Analysis-ETL" />
      {children}
      <ServiceFaq slug="Data-Analysis-ETL" />
    </>
  );
}
