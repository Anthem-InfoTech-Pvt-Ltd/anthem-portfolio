<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> Anthem_staging
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "swiper/css";
import "swiper/css/pagination";
import "aos/dist/aos.css";
import "react-modal-video/scss/modal-video.scss";
import "./assets/scss/style.scss";
import "./assets/css/custom.css";
import "./assets/css/plugins/animate.css";
import "./globals.css";
import "./motion.css";
import "./theme.css";
import { Mulish, Rubik } from "next/font/google";
import Script from "next/script";
import LayoutWrapper from "@/components/LayoutWrapper";
import RecaptchaProvider from "@/components/RecaptchaProvider";
import AosInit from "@/components/AosInit";
import MotionLayer from "@/components/Motion/MotionLayer";
import { organizationGraph } from "@/lib/schema";

const mulish = Mulish({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-mulish",
});

const rubik = Rubik({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-rubik",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030f27",
};

export const metadata = {
  metadataBase: new URL("https://antheminfotech.com"),
  title: {
    default: "Anthem Infotech - SOFTWARE PRODUCT DEVELOPMENT AND MAINTENANCE COMPANY",
    template: "%s | Anthem Infotech",
  },
  description:
    "Anthem Infotech specializes in end-to-end software product development, IT consulting, and digital solutions for businesses worldwide. Leading Web Development Company in Chandigarh, India since 2011.",
  alternates: {
    canonical: "https://antheminfotech.com",
    languages: {
      "en-in": "https://antheminfotech.com/",
      "x-default": "https://antheminfotech.com/",
    },
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo/logo.webp",
    shortcut: "/images/favicon.png",
  },
  openGraph: {
    type: "website",
    url: "https://antheminfotech.com",
    siteName: "Anthem Infotech",
    title: "Anthem Infotech - Software Product Development & IT Solutions",
    images: [
      {
        url: "https://res.cloudinary.com/dzmfvr3dm/image/upload/images/logo/logo.webp",
        width: 1200,
        height: 630,
        alt: "Anthem Infotech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@AnthemInfotech",
  },
  other: {
    "geo.region": "IN-PB",
    "geo.placename": "Chandigarh",
    "geo.position": "30.7333;76.7794",
    ICBM: "30.7333, 76.7794",
  },
  verification: {
    google: "r4ta9ktAXRU_E8ih-j4M2QuAbdsU1Y3ku3rkJoY62rs",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-bs-theme="dark"
      className={`${mulish.variable} ${rubik.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable site summary" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationGraph) }}
        />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <noscript>You need to enable JavaScript to run this app.</noscript>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YGDQN3RN6W"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YGDQN3RN6W');
          `}
        </Script>

        <AosInit />
        <MotionLayer />
        <RecaptchaProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
        </RecaptchaProvider>
      </body>
    </html>
  );
}
<<<<<<< HEAD
=======
=======
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "swiper/css";
import "swiper/css/pagination";
import "aos/dist/aos.css";
import "react-modal-video/scss/modal-video.scss";
import "./assets/scss/style.scss";
import "./assets/css/custom.css";
import "./assets/css/plugins/animate.css";
import "./globals.css";
import "./motion.css";
import "./theme.css";
import { Mulish, Rubik } from "next/font/google";
import Script from "next/script";
import LayoutWrapper from "@/components/LayoutWrapper";
import RecaptchaProvider from "@/components/RecaptchaProvider";
import AosInit from "@/components/AosInit";
import MotionLayer from "@/components/Motion/MotionLayer";
import { organizationGraph } from "@/lib/schema";

const mulish = Mulish({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-mulish",
});

const rubik = Rubik({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-rubik",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030f27",
};

export const metadata = {
  metadataBase: new URL("https://antheminfotech.com"),
  title: {
    default: "Anthem Infotech - SOFTWARE PRODUCT DEVELOPMENT AND MAINTENANCE COMPANY",
    template: "%s | Anthem Infotech",
  },
  description:
    "Anthem Infotech specializes in end-to-end software product development, IT consulting, and digital solutions for businesses worldwide. Leading Web Development Company in Chandigarh, India since 2011.",
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo/logo.webp",
    shortcut: "/images/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Anthem Infotech",
    title: "Anthem Infotech - Software Product Development & IT Solutions",
    images: [
      {
        url: "https://res.cloudinary.com/dzmfvr3dm/image/upload/images/logo/logo.webp",
        width: 1200,
        height: 630,
        alt: "Anthem Infotech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@AnthemInfotech",
  },
  other: {
    "geo.region": "IN-PB",
    "geo.placename": "Chandigarh",
    "geo.position": "30.7333;76.7794",
    ICBM: "30.7333, 76.7794",
  },
  verification: {
    google: "r4ta9ktAXRU_E8ih-j4M2QuAbdsU1Y3ku3rkJoY62rs",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-bs-theme="dark"
      className={`${mulish.variable} ${rubik.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable site summary" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationGraph) }}
        />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <noscript>You need to enable JavaScript to run this app.</noscript>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YGDQN3RN6W"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YGDQN3RN6W');
          `}
        </Script>

        <AosInit />
        <MotionLayer />
        <RecaptchaProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
        </RecaptchaProvider>
      </body>
    </html>
  );
}
>>>>>>> main
>>>>>>> Anthem_staging
