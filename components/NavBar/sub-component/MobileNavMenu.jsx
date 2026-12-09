import React from "react";
import Link from "next/link";
import { getClosest, getSiblings, slideToggle, slideUp } from "../../../utils";

const industry = (type) => `/Home/Industries?Industrytype=${type}`;

const MENU = [
  ["Home", "/"],
  ["Services", "/services", [
    ["Custom Software", "/services/Custom-Software"],
    ["Web & Mobile Apps", "/services/Web-Mobile-Apps"],
    ["AI-Powered Solutions", "/services/AI-Powered-Solutions"],
    ["Marketing Automation", "/services/Marketing-Automation"],
    ["MVP Development", "/services/MVP-Development"],
    ["Enterprise Software", "/services/Enterprise-Software"],
    ["Data Analysis & ETL", "/services/Data-Analysis-ETL"],
    ["UI/UX Design", "/services/UI-UX-Design"],
    ["On-Demand Dedicated Talent", "/services/On-Demand-Dedicated-Talent"],
  ]],
  ["Industries", "/Home/Industries", [
    ["Workforce Compliance Solutions", industry("Workforce-Compliance-Solutions")],
    ["Publishing Rights Management", industry("Publishing-Rights-Management")],
    ["Financial Audit Compliance", industry("Financial-Audit-Compliance")],
    ["Food Ordering Solutions", industry("Food-Ordering-Solutions")],
    ["Information Technology Solutions", industry("Information-Technology-Solutions")],
    ["Business Promotion Solutions", industry("Business-Promotion-Solutions")],
    ["HOA Automation Solutions", industry("HOA-Automation-Solutions")],
    ["Logistics & Supply Chain Management", industry("Logistics-and-Supply-Chain-Management")],
    ["Construction Industry Software", industry("Construction-Industry-Software")],
    ["Healthcare & Medical Solutions", industry("Healthcare-and-Medical-Solutions")],
    ["Tourism & Travel Solutions", industry("Tourism-and-Travel-Solutions")],
  ]],
  ["Career", "/careers"],
  ["Portfolio", "/OurWork"],
  ["About Us", "/about-us", [
    ["FAQs", "/faqs"],
    ["Our Clients", "/our-clients"],
    ["Testimonials", "/testimonials"],
    ["Gallery", "/gallery"],
  ]],
  ["Get a Quote", "/request-a-quote"],
  ["Contact Us", "/contact-us"],
];

const MobileNavMenu = ({ onClose }) => {
  const onClickHandler = (e) => {
    const parent = getClosest(e.currentTarget, "li");
    if (!parent) return;

    // Close only the submenus that are open
    getSiblings(parent).forEach((sibling) => {
      const submenu = sibling.querySelector(":scope > ul");
      if (submenu && window.getComputedStyle(submenu).display !== "none") {
        slideUp(submenu);
      }
    });

    const submenu = parent.querySelector(":scope > ul");
    if (submenu) slideToggle(submenu);
  };

  const renderLink = (label, href) => (
    <Link href={href} onClick={onClose} prefetch={false}>
      <span className="menu-text">{label}</span>
    </Link>
  );

  return (
    <nav className="site-mobile-menu">
      <ul>
        {MENU.map(([label, href, children]) => (
          <li key={href} className={children ? "has-children" : undefined}>
            {renderLink(label, href)}
            {children && (
              <>
                <span className="menu-toggle" onClick={onClickHandler}>
                  <i className="icon fa fa-angle-down"></i>
                </span>
                <ul className="sub-menu">
                  {children.map(([childLabel, childHref]) => (
                    <li key={childHref}>{renderLink(childLabel, childHref)}</li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MobileNavMenu;