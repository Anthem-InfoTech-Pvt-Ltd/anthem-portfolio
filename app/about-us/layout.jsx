export const metadata = {
  title: "About Us - Web & AI Software Company",
  description: "Learn about Anthem Infotech, a Chandigarh-based web development and AI software company delivering custom software, MVPs and enterprise solutions to global clients since 2011.",
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: "About Us - Web & AI Software Company",
    description: "Learn about Anthem Infotech, a Chandigarh-based web development and AI software company delivering custom software, MVPs and enterprise solutions to global clients since 2011.",
    url: "/about-us",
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
    title: "About Us - Web & AI Software Company",
    description: "Learn about Anthem Infotech, a Chandigarh-based web development and AI software company delivering custom software, MVPs and enterprise solutions to global clients since 2011.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return children;
}
