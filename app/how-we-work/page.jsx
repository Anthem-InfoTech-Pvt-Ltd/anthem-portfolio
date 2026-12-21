<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> Anthem_staging
import Link from "next/link";
import Breadcrumb from "../../container/Breadcrumb/Breadcrumb";
import BreadcrumbSchema from "../../components/BreadCrumbSchema";
import ServiceHero from "../../components/ServiceHero";
import { siteConfig } from "../../data/site";
import styles from "../../components/Upgrades/upgrades.module.css";

export const metadata = {
  title: "How We Work & Engagement Models | Anthem Infotech",
  description:
    "Fixed price, dedicated team or hourly: how Anthem Infotech scopes, builds and ships software, and which engagement model fits your project.",
  alternates: { canonical: "https://antheminfotech.com/how-we-work" },
  robots: { index: true, follow: true },
};

const process = [
  {
    title: "1. Discover",
    text: "We learn your goals, users and constraints, then agree on scope, risks and what success looks like.",
  },
  {
    title: "2. Plan",
    text: "You get a clear plan with milestones, an estimate and the team we propose, before any build work starts.",
  },
  {
    title: "3. Build",
    text: "Short iterations with regular demos, so you see working software and can change direction early.",
  },
  {
    title: "4. Launch & Support",
    text: "We deploy, hand over documentation and stay available for fixes, monitoring and the next release.",
  },
];

const models = [
  {
    title: "Fixed Price",
    text: "Best for a well-defined scope such as an MVP or a single module. You agree the deliverables, timeline and price up front.",
  },
  {
    title: "Dedicated Team",
    text: "Best for a product that keeps evolving. Engineers work as an extension of your team for a monthly commitment.",
  },
  {
    title: "Hourly",
    text: "Best for small tasks, audits and uncertain scope. You pay for the time used, with regular reporting.",
  },
];

const HowWeWorkPage = () => (
  <>
    <BreadcrumbSchema
      items={[
        { name: "Home", url: "https://antheminfotech.com/" },
        { name: "How We Work", url: "https://antheminfotech.com/how-we-work" },
      ]}
    />
    <ServiceHero>
      <Breadcrumb
        image="/images/bg/breadcrumb-bg-three.webp"
        title="How <span class='text-color-span'>We Work</span>"
        content="Home"
        contentTwo="How We Work"
      />
    </ServiceHero>
    <div className={styles.pageSection}>
      <div className="container">
        <h1 className="visually-hidden">How Anthem Infotech Works with Clients</h1>

        <div className={styles.sectionHeading}>
          <h2>Our Process</h2>
          <p>A simple, predictable path from first call to a product in production.</p>
        </div>
        <ol className={styles.stepList}>
          {process.map((step) => (
            <li key={step.title} className={styles.step}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className={styles.sectionHeading} style={{ marginTop: 60 }}>
          <h2>Engagement Models</h2>
          <p>Pick the model that matches how well your scope is defined.</p>
        </div>
        <ul className={styles.cardGrid}>
          {models.map((model) => (
            <li key={model.title} className={styles.card}>
              <h3>{model.title}</h3>
              <p>{model.text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.ctaRow} style={{ marginTop: 40, marginBottom: 30 }}>
          <Link href="/request-a-quote" className={styles.cta}>
            Request a quote
          </Link>
          {siteConfig.bookingUrl ? (
            <a
              href={siteConfig.bookingUrl}
              className={styles.ctaSecondary}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
          ) : null}
        </div>
      </div>
    </div>
  </>
);

export default HowWeWorkPage;
<<<<<<< HEAD
=======
=======
import Link from "next/link";
import Breadcrumb from "../../container/Breadcrumb/Breadcrumb";
import BreadcrumbSchema from "../../components/BreadCrumbSchema";
import ServiceHero from "../../components/ServiceHero";
import { siteConfig } from "../../data/site";
import styles from "../../components/Upgrades/upgrades.module.css";

export const metadata = {
  title: "How We Work & Engagement Models",
  description:
    "Fixed price, dedicated team or hourly: how Anthem Infotech scopes, builds and ships software, and which engagement model fits your project.",
  alternates: { canonical: "https://antheminfotech.com/how-we-work" },
  robots: { index: true, follow: true },
};

const process = [
  {
    title: "1. Discover",
    text: "We learn your goals, users and constraints, then agree on scope, risks and what success looks like.",
  },
  {
    title: "2. Plan",
    text: "You get a clear plan with milestones, an estimate and the team we propose, before any build work starts.",
  },
  {
    title: "3. Build",
    text: "Short iterations with regular demos, so you see working software and can change direction early.",
  },
  {
    title: "4. Launch & Support",
    text: "We deploy, hand over documentation and stay available for fixes, monitoring and the next release.",
  },
];

const models = [
  {
    title: "Fixed Price",
    text: "Best for a well-defined scope such as an MVP or a single module. You agree the deliverables, timeline and price up front.",
  },
  {
    title: "Dedicated Team",
    text: "Best for a product that keeps evolving. Engineers work as an extension of your team for a monthly commitment.",
  },
  {
    title: "Hourly",
    text: "Best for small tasks, audits and uncertain scope. You pay for the time used, with regular reporting.",
  },
];

const HowWeWorkPage = () => (
  <>
    <BreadcrumbSchema
      items={[
        { name: "Home", url: "https://antheminfotech.com/" },
        { name: "How We Work", url: "https://antheminfotech.com/how-we-work" },
      ]}
    />
    <ServiceHero>
      <Breadcrumb titleTag="h2"
        image="/images/bg/breadcrumb-bg-three.webp"
        title="How <span class='text-color-span'>We Work</span>"
        content="Home"
        contentTwo="How We Work"
      />
    </ServiceHero>
    <div className={styles.pageSection}>
      <div className="container">
        <h1 className="visually-hidden">How Anthem Infotech Works with Clients</h1>

        <div className={styles.sectionHeading}>
          <h2>Our Process</h2>
          <p>A simple, predictable path from first call to a product in production.</p>
        </div>
        <ol className={styles.stepList}>
          {process.map((step) => (
            <li key={step.title} className={styles.step}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className={styles.sectionHeading} style={{ marginTop: 60 }}>
          <h2>Engagement Models</h2>
          <p>Pick the model that matches how well your scope is defined.</p>
        </div>
        <ul className={styles.cardGrid}>
          {models.map((model) => (
            <li key={model.title} className={styles.card}>
              <h3>{model.title}</h3>
              <p>{model.text}</p>
            </li>
          ))}
        </ul>

        <div className={styles.ctaRow} style={{ marginTop: 40, marginBottom: 30 }}>
          <Link href="/request-a-quote" className={styles.cta}>
            Request a quote
          </Link>
          {siteConfig.bookingUrl ? (
            <a
              href={siteConfig.bookingUrl}
              className={styles.ctaSecondary}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
          ) : null}
        </div>
      </div>
    </div>
  </>
);

export default HowWeWorkPage;
>>>>>>> main
>>>>>>> Anthem_staging
