import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "Hire Dedicated AI & Web Developers in Chandigarh",
  description: "Access flexible, skilled on-demand developers for your projects. Our dedicated AI, web, and full-stack talent ensures fast delivery, high-quality solutions, and scalable support for your business.",
  alternates: { canonical: "/services/On-Demand-Dedicated-Talent" },
  openGraph: {
    title: "Hire Dedicated AI & Web Developers in Chandigarh",
    description: "Access flexible, skilled on-demand developers for your projects. Our dedicated AI, web, and full-stack talent ensures fast delivery, high-quality solutions, and scalable support for your business.",
    url: "/services/On-Demand-Dedicated-Talent",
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
    title: "Hire Dedicated AI & Web Developers in Chandigarh",
    description: "Access flexible, skilled on-demand developers for your projects. Our dedicated AI, web, and full-stack talent ensures fast delivery, high-quality solutions, and scalable support for your business.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="On-Demand-Dedicated-Talent" />
      {children}
      <ServiceFaq slug="On-Demand-Dedicated-Talent" />
    </>
  );
}
