"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Header from "@/partials/header/Header";
import Footer from "@/components/FooterComponent/Footer";
import ScrollToTop from "@/components/ScrollToTop";

// Loaded client-only to avoid SSR/hydration mismatches with route state
const NavigationProgress = dynamic(() => import("@/components/NavigationProgress"), {
  ssr: false,
});

// The chatbot is not needed for first paint, so it ships in its own chunk.
const Chatbot = dynamic(() => import("@/components/Chatbot"), { ssr: false });

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      <NavigationProgress />

      {!isAdmin && <Header />}

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      {!isAdmin && <ScrollToTop />}
      {/* {!isAdmin && <Chatbot />} */}
      {!isAdmin && <Footer />}
    </>
  );
}
