import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "AI Development & AI App Solutions Company in Chandigarh",
  description: "Transform your business with AI-powered solutions, AI app development, and intelligent software. Our AI experts provide predictive analytics, content automation, and machine learning solutions for enterprises.",
  alternates: { canonical: "/services/AI-Powered-Solutions" },
  openGraph: {
    title: "AI Development & AI App Solutions Company in Chandigarh",
    description: "Transform your business with AI-powered solutions, AI app development, and intelligent software. Our AI experts provide predictive analytics, content automation, and machine learning solutions for enterprises.",
    url: "/services/AI-Powered-Solutions",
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
    title: "AI Development & AI App Solutions Company in Chandigarh",
    description: "Transform your business with AI-powered solutions, AI app development, and intelligent software. Our AI experts provide predictive analytics, content automation, and machine learning solutions for enterprises.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="AI-Powered-Solutions" />
      {children}
      <ServiceFaq slug="AI-Powered-Solutions" />
    </>
  );
}
