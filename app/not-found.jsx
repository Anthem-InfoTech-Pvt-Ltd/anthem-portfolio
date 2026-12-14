import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import styles from "./not-found.module.css";

export const metadata = {
  title: "404 - Page Not Found",
  description:
    "The page you requested could not be found. Explore Anthem Infotech's software development services, portfolio, and company information.",
  robots: {
    index: false,
    follow: true,
  },
};

const QUICK_LINKS = [
  {
    title: "Software & AI Services",
    description:
      "Custom software, AI & RAG systems, B2B SaaS MVPs, Web & Mobile apps, and .NET/Azure modernization.",
    href: "/services",
    cta: "Explore services",
    icon: "fa-solid fa-laptop-code",
  },
  {
    title: "Portfolio & Case Studies",
    description:
      "Browse real web, mobile, and enterprise software solutions we have delivered for clients worldwide.",
    href: "/OurWork",
    cta: "View our work",
    icon: "fa-solid fa-briefcase",
  },
  {
    title: "About Anthem Infotech",
    description:
      "Learn about our engineering team, values of trust and delivery, and journey since 2011.",
    href: "/about-us",
    cta: "Meet our company",
    icon: "fa-solid fa-building",
  },
  {
    title: "Industries We Serve",
    description:
      "Tailored software for Healthcare, FinTech, Logistics, Construction, HOA, and Food Ordering.",
    href: "/Home/Industries",
    cta: "See industries",
    icon: "fa-solid fa-layer-group",
  },
  {
    title: "Our Technology Stack",
    description:
      "Next.js, React, Node.js, .NET, Python, Azure, PostgreSQL, Power BI, and modern AI tooling.",
    href: "/technologies",
    cta: "View technologies",
    icon: "fa-solid fa-microchip",
  },
  {
    title: "How We Work",
    description:
      "Compare fixed-price, dedicated team, and hourly engagement models from discovery to launch.",
    href: "/how-we-work",
    cta: "See our process",
    icon: "fa-solid fa-diagram-project",
  },
];

const COMPANY_HIGHLIGHTS = [
  { value: "Since 2011", label: "Software Delivery" },
  { value: "100%", label: "Upwork Job Success" },
  { value: "Top Rated Plus", label: "Verified Agency" },
];

export default function NotFound() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="not-found-heading">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.logoCard}>
              <Link
                href="/"
                className={styles.logoLink}
                aria-label="Anthem Infotech Home"
              >
                <Image
                  src="/images/logo/logo.webp"
                  alt="Anthem Infotech — Trust Commitment and Delivery"
                  width={311}
                  height={46}
                  priority
                  className={styles.logoImg}
                />
              </Link>
            </div>

            <div className={styles.statusRow}>
              <span className={styles.statusPill}>
                <span className={styles.statusDot} aria-hidden="true" />
                Error 404 &middot; Page Not Found
              </span>
            </div>

            <p className={styles.code} aria-hidden="true">
              404
            </p>
            <h1 id="not-found-heading" className={styles.title}>
              We couldn&rsquo;t find that page &mdash; let&rsquo;s get you back on track.
            </h1>
            <p className={styles.subtitle}>
              The link may be outdated, moved, or mistyped. You&rsquo;re still in the right place
              with <strong>Anthem Infotech Pvt. Ltd.</strong> &mdash; jump back home, explore our
              services, or connect directly with our team.
            </p>

            <div className={styles.ctaGroup}>
              <Link href="/" className={styles.primaryBtn}>
                <i className="fa-solid fa-house" aria-hidden="true" />
                Back to Homepage
              </Link>
              <Link href="/services" className={styles.secondaryBtn}>
                <i className="fa-solid fa-compass" aria-hidden="true" />
                Explore Services
              </Link>
              <Link href="/request-a-quote" className={styles.secondaryBtn}>
                <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.companySection} aria-labelledby="explore-company-heading">
        <div className="container">
          <div className={styles.companyBanner}>
            <div className={styles.companyIdentity}>
              <span className={styles.companyTag}>
                <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                Anthem Infotech Pvt. Ltd.
              </span>
              <p className={styles.companyAbout}>
                <strong>Trust, Commitment &amp; Delivery</strong> &mdash; Custom software product
                development, AI solutions, and IT consulting for global businesses.
              </p>
            </div>

            <div className={styles.companyStats} aria-label="Company highlights">
              {COMPANY_HIGHLIGHTS.map((item) => (
                <div key={item.label} className={styles.statItem}>
                  <span className={styles.statValue}>{item.value}</span>
                  <span className={styles.statLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.sectionHead}>
            <h2 id="explore-company-heading">Popular Pages at Anthem Infotech</h2>
            <p>
              Looking for something specific? Pick a section below to continue exploring our
              company and capabilities.
            </p>
          </div>

          <ul className={styles.cardGrid}>
            {QUICK_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.navCard}>
                  <span className={styles.cardIcon} aria-hidden="true">
                    <i className={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className={styles.cardCta}>
                    {item.cta}
                    <span className={styles.cardArrow} aria-hidden="true">
                      &rarr;
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.helpBox}>
            <div className={styles.helpText}>
              <h3>Still looking for something or planning a project?</h3>
              <p>
                Reach our Chandigarh / Zirakpur team directly &mdash; we respond quickly on email,
                phone, or a scheduled call.
              </p>
            </div>

            <div className={styles.helpActions}>
              <a href="tel:+919815340123" className={styles.helpLink}>
                <i className="fa-solid fa-phone" aria-hidden="true" />
                +91 9815-34-0123
              </a>
              <a href="mailto:info@antheminfotech.com" className={styles.helpLink}>
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                info@antheminfotech.com
              </a>
              {siteConfig.bookingUrl ? (
                <a
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.helpLinkPrimary}
                >
                  <i className="fa-solid fa-calendar-check" aria-hidden="true" />
                  Book a Call
                </a>
              ) : (
                <Link href="/contact-us" className={styles.helpLinkPrimary}>
                  <i className="fa-solid fa-comments" aria-hidden="true" />
                  Contact Us
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
