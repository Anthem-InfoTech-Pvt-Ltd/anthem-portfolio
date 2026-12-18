import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "Web & Mobile App Development Company in Chandigarh",
  description: "Build high-performance web and mobile applications with Anthem Infotech. Our team specializes in cross-platform app development, AI-powered apps, and user-focused interfaces to enhance business growth.",
  alternates: { canonical: "/services/Web-Mobile-Apps" },
  openGraph: {
    title: "Web & Mobile App Development Company in Chandigarh",
    description: "Build high-performance web and mobile applications with Anthem Infotech. Our team specializes in cross-platform app development, AI-powered apps, and user-focused interfaces to enhance business growth.",
    url: "/services/Web-Mobile-Apps",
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
    title: "Web & Mobile App Development Company in Chandigarh",
    description: "Build high-performance web and mobile applications with Anthem Infotech. Our team specializes in cross-platform app development, AI-powered apps, and user-focused interfaces to enhance business growth.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="Web-Mobile-Apps" />
      {children}
      <ServiceFaq slug="Web-Mobile-Apps" />
    </>
  );
}
