import ServiceSchema from "@/components/ServiceSchema";
import ServiceFaq from "@/components/ServiceFaq";

export const metadata = {
  title: "MVP Development Company in Chandigarh",
  description: "Rapidly develop a Minimum Viable Product (MVP) to test, validate, and launch your idea. Our AI and web development experts help startups and businesses achieve fast time-to-market and product-market fit.",
  alternates: { canonical: "/services/MVP-Development" },
  openGraph: {
    title: "MVP Development Company in Chandigarh",
    description: "Rapidly develop a Minimum Viable Product (MVP) to test, validate, and launch your idea. Our AI and web development experts help startups and businesses achieve fast time-to-market and product-market fit.",
    url: "/services/MVP-Development",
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
    title: "MVP Development Company in Chandigarh",
    description: "Rapidly develop a Minimum Viable Product (MVP) to test, validate, and launch your idea. Our AI and web development experts help startups and businesses achieve fast time-to-market and product-market fit.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <ServiceSchema slug="MVP-Development" />
      {children}
      <ServiceFaq slug="MVP-Development" />
    </>
  );
}
