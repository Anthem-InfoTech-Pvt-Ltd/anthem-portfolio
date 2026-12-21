export const metadata = {
  title: "Client Testimonials & Reviews",
  description: "Read what clients say about working with Anthem Infotech. Real reviews on custom software, AI automation, web and mobile app projects delivered since 2011.",
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: "Client Testimonials & Reviews",
    description: "Read what clients say about working with Anthem Infotech. Real reviews on custom software, AI automation, web and mobile app projects delivered since 2011.",
    url: "/testimonials",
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
    title: "Client Testimonials & Reviews",
    description: "Read what clients say about working with Anthem Infotech. Real reviews on custom software, AI automation, web and mobile app projects delivered since 2011.",
    images: ["/images/og-image.png"],
  },
};

export default function Layout({ children }) {
  return children;
}
