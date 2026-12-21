"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import "./footer.css";

const ROTATING_WORDS = ["AI agent", "workflow", "MVP", "platform", "mobile app"];

const COMPANY_LINKS = [
  { text: "About Us", url: "/about-us" },
  { text: "How We Work", url: "/how-we-work" },
  { text: "Industries", url: "/Home/Industries" },
  { text: "Portfolio", url: "/OurWork" },
  { text: "Case Studies", url: "/case-studies" },
  { text: "Testimonials", url: "/testimonials" },
  { text: "Careers", url: "/careers" },
  { text: "FAQs", url: "/faqs" },
];

const SERVICE_LINKS = [
  { text: "AI-Powered Solutions", url: "/services/AI-Powered-Solutions", badge: "AI" },
  { text: "Marketing Automation", url: "/services/Marketing-Automation", badge: "Auto" },
  { text: "Custom Software", url: "/services/Custom-Software" },
  { text: "MVP Development", url: "/services/MVP-Development" },
  { text: "Web and Mobile Apps", url: "/services/Web-Mobile-Apps" },
  { text: "Enterprise Software", url: "/services/Enterprise-Software" },
  { text: "Data Analysis and ETL", url: "/services/Data-Analysis-ETL" },
  { text: "UI/UX Design", url: "/services/UI-UX-Design" },
  { text: "Dedicated Talent", url: "/services/On-Demand-Dedicated-Talent" },
];

const EXPERTISE = [
  "AI Workflow Automation",
  "n8n",
  "Make.com",
  "Agentic AI",
  "RAG",
  "LLM Integration",
  "MCP",
  "Azure",
];

const SOCIALS = [
  { label: "X", icon: "fa-brands fa-x-twitter", url: "https://x.com/antheminfotech" },
  { label: "Facebook", icon: "fa-brands fa-facebook-f", url: "https://www.facebook.com/AnthemInfotech" },
  { label: "Instagram", icon: "fa-brands fa-instagram", url: "https://www.instagram.com/antheminfotech" },
  {
    label: "LinkedIn",
    icon: "fa-brands fa-linkedin-in",
    url: "https://in.linkedin.com/company/anthem-infotech-pvt-ltd-",
  },
  { label: "WhatsApp", icon: "fa-brands fa-whatsapp", url: "https://wa.me/919815340123" },
  {
    label: "Google Maps",
    icon: "fa-solid fa-location-dot",
    url: "https://www.google.com/maps/place/Anthem+Infotech+Pvt.+Ltd./@30.638553,76.821708,17z/data=!3m1!4b1!4m6!3m5!1s0x390feb34165bc719:0xeef887919eec714c!8m2!3d30.6385484!4d76.8242829!16s%2Fg%2F1tf9ln69",
  },
];

function formatIstTime() {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  })
    .format(new Date())
    .toUpperCase();
}

const Footer = () => {
  const rootRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setIstTime(formatIstTime());
    const clock = window.setInterval(() => setIstTime(formatIstTime()), 30000);
    const words = reduce
      ? null
      : window.setInterval(() => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length), 2400);

    return () => {
      window.clearInterval(clock);
      if (words) window.clearInterval(words);
    };
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    if (!("IntersectionObserver" in window)) {
      node.classList.add("is-in");
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-in");
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <footer className="aft" ref={rootRef} aria-label="Site footer">
        <div className="aft-glow" aria-hidden="true" />

        <div className="container aft-inner">
          <section className="aft-cta" aria-labelledby="aft-cta-title">
            <div className="aft-cta-copy">
              <span className="aft-eyebrow">
                <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                Ready when you are
              </span>
              <h2 id="aft-cta-title" className="aft-cta-title">
                Let&apos;s build your next{" "}
                <span className="aft-rotator" aria-live="polite">
                  <span key={wordIndex} className="aft-rotator-word">
                    {ROTATING_WORDS[wordIndex]}
                  </span>
                </span>
              </h2>
              <p className="aft-cta-text">
                Tell us what slows your team down. We&apos;ll come back with a clear plan, a fixed scope and a
                working demo, usually within one business day.
              </p>
            </div>
            <div className="aft-cta-actions">
              <Link href="/request-a-quote" className="aft-btn aft-btn-primary">
                Start a project
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/919815340123"
                target="_blank"
                rel="noopener noreferrer"
                className="aft-btn aft-btn-ghost"
              >
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </section>

          <div className="aft-grid">
            <div className="aft-col aft-brand" style={{ "--d": "0ms" }}>
              <Link href="/" className="aft-logo" aria-label="Anthem Infotech home">
                <img src="/images/logo/logo.webp" alt="Anthem InfoTech: Trust, Commitment and Delivery" width="220" height="40" />
              </Link>
              <p className="aft-about">
                A software product development company building custom software, MVPs and AI automation for
                businesses worldwide since 2011.
              </p>
              <ul className="aft-socials" aria-label="Anthem Infotech on social media">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} data-tip={s.label}>
                      <i className={s.icon} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav className="aft-col" aria-label="Company" style={{ "--d": "80ms" }}>
              <h3 className="aft-heading">Company</h3>
              <ul className="aft-links">
                {COMPANY_LINKS.map((l) => (
                  <li key={l.url}>
                    <Link href={l.url}>{l.text}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="aft-col" aria-label="Services" style={{ "--d": "160ms" }}>
              <h3 className="aft-heading">What we build</h3>
              <ul className="aft-links">
                {SERVICE_LINKS.map((l) => (
                  <li key={l.url}>
                    <Link href={l.url}>
                      {l.text}
                      {l.badge && <span className="aft-badge">{l.badge}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="aft-col aft-contact" style={{ "--d": "240ms" }}>
              <h3 className="aft-heading">Talk to us</h3>
              <ul className="aft-contact-list">
                <li>
                  <a href="tel:+919815340123">
                    <span className="aft-ci" aria-hidden="true">
                      <i className="fa-solid fa-phone" />
                    </span>
                    <span>
                      <small>Call</small>
                      +91 9815-34-0123
                    </span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@antheminfotech.com">
                    <span className="aft-ci" aria-hidden="true">
                      <i className="fa-solid fa-envelope" />
                    </span>
                    <span>
                      <small>Email</small>
                      info@antheminfotech.com
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIALS[SOCIALS.length - 1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="aft-ci" aria-hidden="true">
                      <i className="fa-solid fa-location-dot" />
                    </span>
                    <span>
                      <small>Visit</small>
                      #11, Floor 11, Sushma Infinium, Chandigarh - Ambala Highway, Near Best Price, Zirakpur,
                      Punjab 140603, India
                    </span>
                  </a>
                </li>
              </ul>
              <p className="aft-clock" aria-live="off">
                <span className="aft-pulse" aria-hidden="true" />
                Our local time
                <strong>{istTime ? `${istTime} IST` : "IST"}</strong>
              </p>
            </div>
          </div>

          <div className="aft-expertise" style={{ "--d": "300ms" }}>
            <span className="aft-expertise-label">Our AI and automation stack</span>
            <ul>
              {EXPERTISE.map((item) => (
                <li key={item}>
                  <Link href="/services/AI-Powered-Solutions">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="aft-bottom">
            <p>
              &copy; 2011&ndash;{new Date().getFullYear()} <strong>Anthem Infotech Private Limited.</strong> All
              rights reserved.
            </p>
            <p className="aft-motto">Trust &middot; Commitment &middot; Delivery</p>
            <button
              type="button"
              className="aft-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
            >
              Back to top
              <i className="fa-solid fa-arrow-up" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      <Script id="metricool-tracker" strategy="afterInteractive">
        {`
          function loadScript(a){
            var b=document.getElementsByTagName("head")[0],
                c=document.createElement("script");
            c.type="text/javascript";
            c.src="https://tracker.metricool.com/resources/be.js";
            c.onreadystatechange=a;
            c.onload=a;
            b.appendChild(c);
          }
          loadScript(function(){
            beTracker.t({hash:"ebd005992c92a3083d8882fcd675fdb6"});
          });
        `}
      </Script>
    </>
  );
};

export default Footer;
