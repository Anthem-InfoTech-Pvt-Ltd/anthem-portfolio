export const metadata = {
  title: "Custom Software Development Services",
  description: "Anthem Infotech provides custom software development services, including AI, web, and enterprise solutions for scalable business growth.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Custom Software Development Services",
    description: "Anthem Infotech provides custom software development services, including AI, web, and enterprise solutions for scalable business growth.",
    url: "/services",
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
    title: "Custom Software Development Services",
    description: "Anthem Infotech provides custom software development services, including AI, web, and enterprise solutions for scalable business growth.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return children;
}
