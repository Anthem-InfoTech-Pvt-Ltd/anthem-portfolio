import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "Enterprise Software Development Company in Chandigarh",
  description: "Build scalable, secure enterprise software to improve data management, workflow efficiency, and operational performance. Anthem Infotech delivers custom enterprise solutions for long-term growth.",
  alternates: { canonical: "/services/Enterprise-Software" },
  openGraph: {
    title: "Enterprise Software Development Company in Chandigarh",
    description: "Build scalable, secure enterprise software to improve data management, workflow efficiency, and operational performance. Anthem Infotech delivers custom enterprise solutions for long-term growth.",
    url: "/services/Enterprise-Software",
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
    title: "Enterprise Software Development Company in Chandigarh",
    description: "Build scalable, secure enterprise software to improve data management, workflow efficiency, and operational performance. Anthem Infotech delivers custom enterprise solutions for long-term growth.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="Enterprise-Software" />
      {children}
      <ServiceFaq slug="Enterprise-Software" />
    </>
  );
}
