import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "Custom Software Development Company in Chandigarh",
  description: "Delivering custom software solutions to meet your business needs. Our experts in AI development, full-stack, and web development create scalable and efficient software for enterprises and startups.",
  alternates: { canonical: "/services/Custom-Software" },
  openGraph: {
    title: "Custom Software Development Company in Chandigarh",
    description: "Delivering custom software solutions to meet your business needs. Our experts in AI development, full-stack, and web development create scalable and efficient software for enterprises and startups.",
    url: "/services/Custom-Software",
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
    title: "Custom Software Development Company in Chandigarh",
    description: "Delivering custom software solutions to meet your business needs. Our experts in AI development, full-stack, and web development create scalable and efficient software for enterprises and startups.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="Custom-Software" />
      {children}
      <ServiceFaq slug="Custom-Software" />
    </>
  );
}
