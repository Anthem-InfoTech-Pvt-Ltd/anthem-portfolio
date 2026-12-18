import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "UI/UX Design Company in Chandigarh",
  description: "Design intuitive and engaging user interfaces for web and mobile apps. Our user-centred UI/UX design services enhance usability, increase engagement, and deliver a seamless digital experience.",
  alternates: { canonical: "/services/UI-UX-Design" },
  openGraph: {
    title: "UI/UX Design Company in Chandigarh",
    description: "Design intuitive and engaging user interfaces for web and mobile apps. Our user-centred UI/UX design services enhance usability, increase engagement, and deliver a seamless digital experience.",
    url: "/services/UI-UX-Design",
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
    title: "UI/UX Design Company in Chandigarh",
    description: "Design intuitive and engaging user interfaces for web and mobile apps. Our user-centred UI/UX design services enhance usability, increase engagement, and deliver a seamless digital experience.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="UI-UX-Design" />
      {children}
      <ServiceFaq slug="UI-UX-Design" />
    </>
  );
}
