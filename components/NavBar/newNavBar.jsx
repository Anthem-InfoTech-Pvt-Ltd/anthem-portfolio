"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Tilt from "react-parallax-tilt";

function NewNavBar() {
    const [scale] = useState(1.04);

    // Helper to build full image URL from env variable
    const imgUrl = (path) =>
        `${process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL}${path}`;
    const wrapRef = useRef(null);
    const indicatorRef = useRef(null);
    const pathname = usePathname();

    // Slides one underline between top-level items and rests on the current page.
    // Panels open with CSS hover/focus-within, so every link stays a normal anchor.
    useEffect(() => {
        const wrap = wrapRef.current;
        const indicator = indicatorRef.current;
        if (!wrap || !indicator) return;

        const links = Array.from(wrap.querySelectorAll(":scope > ul.ruby-menu > li > a"));
        const path = (pathname || "/").toLowerCase();

        let current = null;
        links.forEach((link) => {
            const href = (link.getAttribute("href") || "").toLowerCase();
            const isCurrent = href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
            if (isCurrent) {
                link.setAttribute("aria-current", "page");
                current = link;
            } else {
                link.removeAttribute("aria-current");
            }
        });

        const moveTo = (link) => {
            if (!link) {
                indicator.style.opacity = "0";
                return;
            }
            const label = link.querySelector(".menu-text") || link;
            const wrapBox = wrap.getBoundingClientRect();
            const box = label.getBoundingClientRect();
            indicator.style.setProperty("--ind-x", `${box.left - wrapBox.left}px`);
            indicator.style.setProperty("--ind-w", `${box.width}px`);
            indicator.style.opacity = "1";
        };

        const rest = () => moveTo(current);
        const onOver = (event) => {
            const link = event.target.closest?.("ul.ruby-menu > li > a, ul.ruby-menu > li");
            const topLink = link?.tagName === "LI" ? link.querySelector(":scope > a") : link;
            if (topLink && links.includes(topLink)) moveTo(topLink);
        };

        const list = wrap.querySelector("ul.ruby-menu");
        list.addEventListener("mouseover", onOver);
        list.addEventListener("focusin", onOver);
        list.addEventListener("mouseleave", rest);
        list.addEventListener("focusout", rest);

        const observer = new ResizeObserver(rest);
        observer.observe(wrap);
        window.addEventListener("load", rest);
        rest();

        return () => {
            list.removeEventListener("mouseover", onOver);
            list.removeEventListener("focusin", onOver);
            list.removeEventListener("mouseleave", rest);
            list.removeEventListener("focusout", rest);
            observer.disconnect();
            window.removeEventListener("load", rest);
        };
    }, [pathname]);

    // Keeps the active mega-menu category open during diagonal pointer moves to icons,
    // supports keyboard focus, and closes the panel cleanly after link navigation.
    useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap) return;

        const megaMenus = Array.from(
            wrap.querySelectorAll(":scope > ul.ruby-menu > li.ruby-menu-mega-blog")
        );

        const cleanups = megaMenus.map((megaLi) => {
            const navList = megaLi.querySelector(":scope > div > ul.ruby-menu-mega-blog-nav");
            if (!navList) return () => {};

            navList.setAttribute("data-mega-js", "true");
            const items = Array.from(navList.querySelectorAll(":scope > li"));
            if (!items.length) return () => {};

            let activeIdx = 0;
            let switchTimer = null;
            const mouseLocs = [];

            const clearTimer = () => {
                if (switchTimer) {
                    clearTimeout(switchTimer);
                    switchTimer = null;
                }
            };

            const setActive = (idx) => {
                clearTimer();
                activeIdx = idx;
                items.forEach((item, i) => item.classList.toggle("mega-cat-active", i === idx));
            };

            setActive(0);

            const getActivePanelRect = () => {
                const panel = items[activeIdx]?.querySelector(":scope > div");
                if (!panel) return null;
                const rect = panel.getBoundingClientRect();
                return rect.width > 0 && rect.height > 0 ? rect : null;
            };

            const isAimingAtPanel = (targetIdx) => {
                if (targetIdx === activeIdx || mouseLocs.length < 2) return false;
                const rect = getActivePanelRect();
                if (!rect) return false;

                const loc = mouseLocs[mouseLocs.length - 1];
                const cutoff = loc.t - 150;
                const prevLoc = mouseLocs.find((p) => p.t >= cutoff) || mouseLocs[0];
                const dx = loc.x - prevLoc.x;
                if (dx < 2) return false;

                // Check whether the cursor trajectory intersects the right-hand icon panel.
                const yAtPanel = prevLoc.y + ((loc.y - prevLoc.y) * (rect.left - prevLoc.x)) / dx;
                return yAtPanel >= rect.top - 24 && yAtPanel <= rect.bottom + 24;
            };

            const onMouseMove = (e) => {
                const now = performance.now();
                mouseLocs.push({ x: e.clientX, y: e.clientY, t: now });
                if (mouseLocs.length > 6) mouseLocs.shift();

                const rect = getActivePanelRect();
                if (rect && e.clientX >= rect.left) {
                    clearTimer();
                }
            };

            const onMouseLeave = () => {
                megaLi.classList.remove("mega-dismissed");
                mouseLocs.length = 0;
                setActive(0);
            };

            const onFocusIn = () => {
                megaLi.classList.remove("mega-dismissed");
            };

            const onClick = (e) => {
                if (!e.target.closest?.("a")) return;
                clearTimer();
                if (document.activeElement instanceof HTMLElement && megaLi.contains(document.activeElement)) {
                    document.activeElement.blur();
                }
                if (megaLi.matches(":hover")) {
                    megaLi.classList.add("mega-dismissed");
                }
            };

            megaLi.addEventListener("mousemove", onMouseMove);
            megaLi.addEventListener("mouseleave", onMouseLeave);
            megaLi.addEventListener("focusin", onFocusIn);
            megaLi.addEventListener("click", onClick);

            const itemCleanups = items.map((item, idx) => {
                const onEnter = () => {
                    if (idx === activeIdx) {
                        clearTimer();
                        return;
                    }
                    if (isAimingAtPanel(idx)) {
                        clearTimer();
                        switchTimer = setTimeout(() => setActive(idx), 220);
                    } else {
                        setActive(idx);
                    }
                };
                const onItemFocus = () => setActive(idx);

                item.addEventListener("mouseenter", onEnter);
                item.addEventListener("focusin", onItemFocus);
                return () => {
                    item.removeEventListener("mouseenter", onEnter);
                    item.removeEventListener("focusin", onItemFocus);
                };
            });

            return () => {
                clearTimer();
                megaLi.removeEventListener("mousemove", onMouseMove);
                megaLi.removeEventListener("mouseleave", onMouseLeave);
                megaLi.removeEventListener("focusin", onFocusIn);
                megaLi.removeEventListener("click", onClick);
                itemCleanups.forEach((fn) => fn());
            };
        });

        return () => cleanups.forEach((fn) => fn());
    }, []);

    return (
        <nav className="site-main-menu">
            <div className="ruby-menu-demo-header">
                <div className="ruby-wrapper" ref={wrapRef}>
                    <ul className="ruby-menu">
                        <li className="ruby-active-menu-item">
                            <Link href="/">
                                <span className="menu-text">Home</span>
                            </Link>
                        </li>
                        <li className="ruby-menu-mega-blog">
                            <Link href="/services">
                                <span className="menu-text">Services</span>
                            </Link>
                            <div className="mega-height">
                                <ul className="ruby-menu-mega-blog-nav">
                                    {/* Custom Software Section */}
                                    <li className="ruby-active-menu-item">
                                        <Link href="/services/Custom-Software">
                                            <span className="menu-text">Custom Software</span>
                                        </Link>

                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                               
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Custom-Software" className="mega-tile-link">
                                                            <img
                                                                src={imgUrl("/images/mega-menu/Custom-Software/Content.svg")}
                                                                className="custom-svg"
                                                                alt="Content Management System"
                                                            />
                                                            <span className="menu-text">Content Management System</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Custom-Software" className="mega-tile-link">
                                                            <img
                                                                src={imgUrl("/images/mega-menu/Custom-Software/business-briefcase-thin.svg")}
                                                                className="custom-svg"
                                                                alt="Business Process Management"
                                                            />
                                                            <span className="menu-text">Business Process Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Custom-Software" className="mega-tile-link">
                                                            <img
                                                                src={imgUrl("/images/mega-menu/Custom-Software/HumanResourceManagement.svg")}
                                                                className="custom-svg"
                                                                alt="Human Resource Management"
                                                            />
                                                            <span className="menu-text">Human Resource Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Custom-Software" className="mega-tile-link">
                                                            <img
                                                                src={imgUrl(
                                                                    "/images/mega-menu/Custom-Software/inventory.svg"
                                                                )}
                                                                className="custom-svg"
                                                                alt="Inventory Management"
                                                            />
                                                            <span className="menu-text">Inventory Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Custom-Software" className="mega-tile-link">
                                                            <img
                                                                src={imgUrl(
                                                                    "/images/mega-menu/Custom-Software/customer-service-agent-thin.svg"
                                                                )}
                                                                className="custom-svg"
                                                                alt="Customer Relationship Management"
                                                            />
                                                            <span className="menu-text">Customer Relationship Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>

                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Custom-Software" className="mega-tile-link">
                                                            <img
                                                                src={imgUrl(
                                                                    "/images/mega-menu/Custom-Software/financial-gain.svg"
                                                                )}
                                                                className="custom-svg"
                                                                alt="Financial Systems"
                                                            />
                                                            <span className="menu-text">Financial Systems</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Custom-Software" className="mega-tile-link">
                                                            <img
                                                                src={imgUrl(
                                                                    "/images/mega-menu/Custom-Software/truck.svg"
                                                                )}
                                                                className="custom-svg"
                                                                alt="Logistics Management"
                                                            />
                                                            <span className="menu-text">Logistics Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Custom-Software" className="mega-tile-link">
                                                            <img
                                                                src={imgUrl(
                                                                    "/images/mega-menu/Custom-Software/supply-chain-optimization-02.svg"
                                                                )}
                                                                className="custom-svg"
                                                                alt="Supply Chain Management (SCM)"
                                                            />
                                                            <span className="menu-text">Supply Chain Management (SCM)</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>



                                                
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>

                                    {/* Web & Mobile Apps Section */}
                                    <li className="hidden-md">
                                        <Link href="/services/Web-Mobile-Apps">
                                            <span className="menu-text">Web & Mobile Apps</span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Web-Mobile-Apps" className="mega-tile-link">
                                                            <img
                                                                src={

                                                                    imgUrl("/images/mega-menu/Web-Mobile-Apps/wordpress-thin.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="WordPress Websites"
                                                            />
                                                            <span className="menu-text">WordPress Websites</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Web-Mobile-Apps" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Web-Mobile-Apps/iOSAppDevelopment.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="iOS App Development"
                                                            />
                                                            <span className="menu-text">iOS App Development</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Web-Mobile-Apps" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Web-Mobile-Apps/android.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Android App Development"
                                                            />
                                                            <span className="menu-text">Android App Development</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Web-Mobile-Apps" className="mega-tile-link">
                                                            <img
                                                                src={

                                                                    imgUrl("/images/mega-menu/Web-Mobile-Apps/code.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Progressive Web Apps"
                                                            />
                                                            <span className="menu-text">Progressive Web Apps</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Web-Mobile-Apps" className="mega-tile-link">
                                                            <img
                                                                src={

                                                                    imgUrl("/images/mega-menu/Web-Mobile-Apps/app-developer.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Hybrid App Development"
                                                            />
                                                            <span className="menu-text">Hybrid App Development</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Web-Mobile-Apps" className="mega-tile-link">
                                                            <img
                                                                src={

                                                                    imgUrl("/images/mega-menu/Web-Mobile-Apps/performance.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Performance Optimisation"
                                                            />
                                                            <span className="menu-text">Performance Optimisation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Web-Mobile-Apps" className="mega-tile-link">
                                                            <img
                                                                src={

                                                                    imgUrl("/images/mega-menu/Web-Mobile-Apps/api.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Web API Development"
                                                            />
                                                            <span className="menu-text">Web API Development</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Web-Mobile-Apps" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Web-Mobile-Apps/windows.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="App Integration"
                                                            />
                                                            <span className="menu-text">App Integration</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>

                                    <li className="hidden-md">
                                        <Link
                                            href={
                                                "/services/AI-Powered-Solutions"
                                            }
                                        >
                                            <span className="menu-text">AI-Powered Solutions</span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/AI-Powered-Solutions" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/AI-Powered-Solutions/file-ai.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Predictive Analytics"
                                                            />
                                                            <span className="menu-text">Generative AI</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/AI-Powered-Solutions" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(

                                                                        "/images/mega-menu/AI-Powered-Solutions/discussion.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Natural Language Processing"
                                                            />
                                                            <span className="menu-text">AI Chat Integration</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/AI-Powered-Solutions" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/AI-Powered-Solutions/chart-multi-type.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Recommendation Systems"
                                                            />
                                                            <span className="menu-text">Predictive Analytics</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/AI-Powered-Solutions" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/AI-Powered-Solutions/technologist.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Deep Learning Models"
                                                            />
                                                            <span className="menu-text">AI Analytics</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/AI-Powered-Solutions" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/AI-Powered-Solutions/user-speaker.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Classification Algorithms"
                                                            />
                                                            <span className="menu-text">Natural Language Processing</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/AI-Powered-Solutions" className="mega-tile-link">
                                                            <img
                                                                src={

                                                                    imgUrl("/images/mega-menu/AI-Powered-Solutions/DataExtraction.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Clustering Techniques"
                                                            />
                                                            <span className="menu-text">Machine Learning</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/AI-Powered-Solutions" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/AI-Powered-Solutions/AI-1.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Optimisation Algorithms"
                                                            />
                                                            <span className="menu-text">Deep Learning Models</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={
                                                "/services/Marketing-Automation"
                                            }
                                        >
                                            <span className="menu-text">Marketing Automation</span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Marketing-Automation" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Marketing-Automation/envelope-paper-email-thin.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Email Campaigns"
                                                            />
                                                            <span className="menu-text">Email Campaigns</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Marketing-Automation" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Marketing-Automation/share.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Social Media Automation"
                                                            />
                                                            <span className="menu-text">Social Media Automation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Marketing-Automation" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Marketing-Automation/seo-marketing.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Search Engine Optimisation"
                                                            />
                                                            <span className="menu-text">Search Engine Optimisation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Marketing-Automation" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Marketing-Automation/one-finger-click.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Pay-Per-Click Management"
                                                            />
                                                            <span className="menu-text">Pay-Per-Click Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Marketing-Automation" className="mega-tile-link">
                                                            <img
                                                                src={


                                                                    imgUrl("/images/mega-menu/Marketing-Automation/Content.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Content Management"
                                                            />
                                                            <span className="menu-text">Content Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Marketing-Automation" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Marketing-Automation/user-analytics.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Analytics & Reporting"
                                                            />
                                                            <span className="menu-text">Analytics & Reporting</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Marketing-Automation" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Marketing-Automation/sms.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="SMS Marketing"
                                                            />
                                                            <span className="menu-text">SMS Marketing</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Marketing-Automation" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Marketing-Automation/customer-service.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="CRM Integration"
                                                            />
                                                            <span className="menu-text">CRM Integration</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={"/services/MVP-Development"}
                                        >
                                            <span className="menu-text">MVP Development</span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/MVP-Development" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/MVP-Development/circuit.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Prototyping"
                                                            />
                                                            <span className="menu-text">Prototyping</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/MVP-Development" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/MVP-Development/user-interface.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="UX/UI Design"
                                                            />
                                                            <span className="menu-text">UX/UI Design</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/MVP-Development" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/MVP-Development/feedback2.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="User Feedback Integration"
                                                            />
                                                            <span className="menu-text">User Feedback Integration</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/MVP-Development" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/MVP-Development/design-and-development-02.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Iterative Development"
                                                            />
                                                            <span className="menu-text">Iterative Development</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/MVP-Development" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/MVP-Development/agile.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Agile Development"
                                                            />
                                                            <span className="menu-text">Agile Development</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/MVP-Development" className="mega-tile-link">
                                                            <img
                                                                src={

                                                                    imgUrl(
                                                                        "/images/mega-menu/MVP-Development/jira.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Testing & QA"
                                                            />
                                                            <span className="menu-text">Testing & QA</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/MVP-Development" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/MVP-Development/launch.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Launch Strategy"
                                                            />
                                                            <span className="menu-text">Launch Strategy</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/MVP-Development" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/MVP-Development/performance.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Performance Analytics"
                                                            />
                                                            <span className="menu-text">Performance Analytics</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={
                                                "/services/Enterprise-Software"
                                            }
                                        >
                                            <span className="menu-text">Enterprise Software</span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Enterprise-Software" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Enterprise-Software/security.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Security Solutions"
                                                            />
                                                            <span className="menu-text">Security Solutions</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Enterprise-Software" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Enterprise-Software/network-server-database.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Database Management"
                                                            />
                                                            <span className="menu-text">Database Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Enterprise-Software" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Enterprise-Software/integration.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="System Integration"
                                                            />
                                                            <span className="menu-text">System Integration</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Enterprise-Software" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Enterprise-Software/chart-multi-line.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Analytics Platforms"
                                                            />
                                                            <span className="menu-text">Analytics Platforms</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Enterprise-Software" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Enterprise-Software/get-ahead-of-risk-and-compliance.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Compliance Management"
                                                            />
                                                            <span className="menu-text">Compliance Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Enterprise-Software" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Enterprise-Software/workflow-diagram.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Workflow Automation"
                                                            />
                                                            <span className="menu-text">Workflow Automation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={"/services/Data-Analysis-ETL"}
                                        >
                                            <span className="menu-text">Data Analysis & ETL</span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Data-Analysis-ETL" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Data-Analysis-ETL/DataExtraction.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Data Extraction"
                                                            />
                                                            <span className="menu-text">Data Extraction</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Data-Analysis-ETL" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Data-Analysis-ETL/DataTransforming.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Data Transformation"
                                                            />
                                                            <span className="menu-text">Data Transformation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Data-Analysis-ETL" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Data-Analysis-ETL/Dataloading.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Data Loading"
                                                            />
                                                            <span className="menu-text">Data Loading</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Data-Analysis-ETL" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Data-Analysis-ETL/CustomDashboards.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Custom Dashboards"
                                                            />
                                                            <span className="menu-text">Custom Dashboards</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Data-Analysis-ETL" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Data-Analysis-ETL/BussinessIntelligence.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Business Intelligence"
                                                            />
                                                            <span className="menu-text">Business Intelligence</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Data-Analysis-ETL" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Data-Analysis-ETL/database.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Big Data Solutions"
                                                            />
                                                            <span className="menu-text">Big Data Solutions</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/Data-Analysis-ETL" className="mega-tile-link">
                                                            <img
                                                                src={

                                                                    imgUrl(
                                                                        "/images/mega-menu/Data-Analysis-ETL/DataCleaning.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Data Cleaning"
                                                            />
                                                            <span className="menu-text">Data Cleaning</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link href={"/services/UI-UX-Design"}>
                                            <span className="menu-text">UI/UX Design </span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/UI-UX-Design" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/UI-UX-Design/WebsiteDesignDevelopment.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Web Design"
                                                            />
                                                            <span className="menu-text">Web Design</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/UI-UX-Design" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/UI-UX-Design/Mobile-UI-Design.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="obile UI Design"
                                                            />
                                                            <span className="menu-text">Mobile UI Design</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/UI-UX-Design" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/UI-UX-Design/Prototyping.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Prototyping"
                                                            />
                                                            <span className="menu-text">Prototyping</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/UI-UX-Design" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/UI-UX-Design/Brand-Design.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Brand Design"
                                                            />
                                                            <span className="menu-text">Brand Design</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/UI-UX-Design" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/UI-UX-Design/Responsive.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Responsive Design"
                                                            />
                                                            <span className="menu-text">Responsive Design</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/services/On-Demand-Dedicated-Talent"
                                            }
                                        >
                                            <span className="menu-text">
                                                On-Demand Dedicated Talent{" "}
                                            </span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/On-Demand-Dedicated-Talent" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/On-Demand-Dedicated-Talent/Dedicated-Developer.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Dedicated Professionals"
                                                            />
                                                            <span className="menu-text">Dedicated Professionals</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/On-Demand-Dedicated-Talent" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/On-Demand-Dedicated-Talent/man-technologist.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Remote Developers"
                                                            />
                                                            <span className="menu-text">Remote Developers</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/On-Demand-Dedicated-Talent" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/On-Demand-Dedicated-Talent/connection-thin.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Rapid Hiring"
                                                            />
                                                            <span className="menu-text">Rapid Hiring</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/On-Demand-Dedicated-Talent" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/On-Demand-Dedicated-Talent/woman-technologist.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Project-Specific Developers"
                                                            />
                                                            <span className="menu-text">Project-Specific Developers</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/On-Demand-Dedicated-Talent" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/On-Demand-Dedicated-Talent/share-knowledge.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Long-Term Partnerships"
                                                            />
                                                            <span className="menu-text">Long-Term Partnerships</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href="/services/On-Demand-Dedicated-Talent" className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/On-Demand-Dedicated-Talent/people-dialogue.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="End-to-End Support"
                                                            />
                                                            <span className="menu-text">End-to-End Support</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                </ul>
                            </div>
                        </li>

                        <li className="ruby-menu-mega-blog">
                            <Link href={"/Home/Industries"}>
                                <span className="menu-text">Industries</span>
                            </Link>
                            <div className="mega-height">
                                <ul className="ruby-menu-mega-blog-nav">
                                    <li className="ruby-active-menu-item">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Workforce Compliance Solutions".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">
                                                Workforce Compliance Solutions
                                            </span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" + "Workforce Compliance Solutions".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Workforce-Compliance-Solutions/Compliance-Tracking.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Compliance Tracking"
                                                            />
                                                            <span className="menu-text">Compliance Tracking</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" + "Workforce Compliance Solutions".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Workforce-Compliance-Solutions/Real-Time-Reporting.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Real-Time Reporting"
                                                            />
                                                            <span className="menu-text">Real-Time Reporting</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" + "Workforce Compliance Solutions".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Workforce-Compliance-Solutions/Wage-Verification.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Wage Verification"
                                                            />
                                                            <span className="menu-text">Wage Verification</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" + "Workforce Compliance Solutions".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Workforce-Compliance-Solutions/Training-Modules.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Training Modules"
                                                            />
                                                            <span className="menu-text">Training Modules</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" + "Workforce Compliance Solutions".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Workforce-Compliance-Solutions/Risk-Assessment.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Risk Assessment"
                                                            />
                                                            <span className="menu-text">Risk Assessment</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" + "Workforce Compliance Solutions".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Workforce-Compliance-Solutions/Financial-Audit.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Financial Audit"
                                                            />
                                                            <span className="menu-text">Financial Audit</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>

                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Publishing Rights Management".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">
                                                Publishing Rights Management
                                            </span>
                                        </Link>

                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" +
                                                                "Publishing Rights Management".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Publishing-Rights-Management/Digital-Rights-Management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Digital Rights Management"
                                                            />
                                                            <span className="menu-text">Digital Rights Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" +
                                                                "Publishing Rights Management".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Publishing-Rights-Management/Global-Search.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Global Search"
                                                            />
                                                            <span className="menu-text">Global Search</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" +
                                                                "Publishing Rights Management".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Publishing-Rights-Management/Content-Protection.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Content Protection"
                                                            />
                                                            <span className="menu-text">Content Protection</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" +
                                                                "Publishing Rights Management".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Publishing-Rights-Management/Content-Extraction.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Content Extraction"
                                                            />
                                                            <span className="menu-text">Content Extraction</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" +
                                                                "Publishing Rights Management".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Publishing-Rights-Management/Web-Scraping.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Web Scraping"
                                                            />
                                                            <span className="menu-text">Web Scraping</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" +
                                                                "Publishing Rights Management".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Publishing-Rights-Management/Real-Time-Reportingh.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Real-Time Reportingh"
                                                            />
                                                            <span className="menu-text">Real-Time Reporting</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Financial Audit Compliance".replace(/\s+/g, "-")
                                            }
                                        >
                                            {" "}
                                            <span className="menu-text">
                                                Financial Audit Compliance Solutions
                                            </span>
                                        </Link>{" "}
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Financial Audit Compliance".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Financial-Audit-Compliance/Real-Time-Analytics.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Real-Time Analytics"
                                                            />
                                                            <span className="menu-text">Real-Time Analytics</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Financial Audit Compliance".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Financial-Audit-Compliance/AI-Market-Predictions.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="AI Market Predictions"
                                                            />
                                                            <span className="menu-text">AI Market Predictions</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Financial Audit Compliance".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Financial-Audit-Compliance/Portfolio-Management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Portfolio Management"
                                                            />
                                                            <span className="menu-text">Portfolio Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Financial Audit Compliance".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Financial-Audit-Compliance/Risk-Assessment.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Risk Assessment"
                                                            />
                                                            <span className="menu-text">Risk Assessment</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Financial Audit Compliance".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Financial-Audit-Compliance/Regulatory-Compliance.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Regulatory Compliance"
                                                            />
                                                            <span className="menu-text">Regulatory Compliance</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Financial Audit Compliance".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Financial-Audit-Compliance/Controls-management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Controls management"
                                                            />
                                                            <span className="menu-text">Controls management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Food Ordering Solutions".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">Food Ordering Solutions</span>
                                        </Link>

                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Food Ordering Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Food-Ordering-Solutions/Google-Places-API.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Google Places API"
                                                            />
                                                            <span className="menu-text">Google Places API</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Food Ordering Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Food-Ordering-Solutions/Cart-Management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Cart Management"
                                                            />
                                                            <span className="menu-text">Cart Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Food Ordering Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Food-Ordering-Solutions/Payment-Gateway-Integration.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Payment Gateway Integration"
                                                            />
                                                            <span className="menu-text">Payment Gateway Integration</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Food Ordering Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Food-Ordering-Solutions/Assign-Driver.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Assign Driver"
                                                            />
                                                            <span className="menu-text">Assign Driver</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Food Ordering Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Food-Ordering-Solutions/Food-Delivery.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Food Delivery"
                                                            />
                                                            <span className="menu-text">Food Delivery</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Information Technology Solutions".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">
                                                Information Technology Solutions
                                            </span>
                                        </Link>

                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Information Technology Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Information-Technology-Solutions/Custom-Software.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Custom Software"
                                                            />
                                                            <span className="menu-text">Custom Software</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Information Technology Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Information-Technology-Solutions/Cloud-Management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Cloud Management"
                                                            />
                                                            <span className="menu-text">Cloud Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Information Technology Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Information-Technology-Solutions/Cybersecurity.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Cybersecurity"
                                                            />
                                                            <span className="menu-text">Cybersecurity</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Information Technology Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Information-Technology-Solutions/IT-Infrastructure.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="IT Infrastructure"
                                                            />
                                                            <span className="menu-text">IT Infrastructure</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Information Technology Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Information-Technology-Solutions/Digital-Transformation.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Digital Transformation"
                                                            />
                                                            <span className="menu-text">Digital Transformation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Business Promotion Solutions".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">
                                                Business Promotion Solutions
                                            </span>
                                        </Link>

                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Business Promotion Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Business-Promotion-Solutions/Explainer-Video.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Explainer Video"
                                                            />
                                                            <span className="menu-text">Explainer Video</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Business Promotion Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Business-Promotion-Solutions/Product-Demo-Content.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Product Demo Content"
                                                            />
                                                            <span className="menu-text">Product Demo Content</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Business Promotion Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Business-Promotion-Solutions/SMS-Campaigns.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="SMS Campaigns"
                                                            />
                                                            <span className="menu-text">SMS Campaigns</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Business Promotion Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Business-Promotion-Solutions/PDF-Generation.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="PDF Generation"
                                                            />
                                                            <span className="menu-text">PDF Generation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Business Promotion Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Business-Promotion-Solutions/Social-Wall.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Social Wall"
                                                            />
                                                            <span className="menu-text">Social Wall</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Business Promotion Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Business-Promotion-Solutions/WebSite-Content.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Web Site Content"
                                                            />
                                                            <span className="menu-text">Web Site Content</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Business Promotion Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Business-Promotion-Solutions/Reviews-Ratings.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Reviews & Ratings"
                                                            />
                                                            <span className="menu-text">Reviews & Ratings</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "HOA Automation Solutions".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">
                                                HOA Automation Solutions
                                            </span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "HOA Automation Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/HOA-Automation-Solutions/Bulk-Email.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Bulk Email"
                                                            />
                                                            <span className="menu-text">Bulk Email</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "HOA Automation Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/HOA-Automation-Solutions/E-Voting-System.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="E-Voting System"
                                                            />
                                                            <span className="menu-text">E-Voting System</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "HOA Automation Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/HOA-Automation-Solutions/Document-Scanning.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Document Scanning"
                                                            />
                                                            <span className="menu-text">Document Scanning</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "HOA Automation Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/HOA-Automation-Solutions/MICR-Reading.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="MICR Reading"
                                                            />
                                                            <span className="menu-text">MICR Reading</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "HOA Automation Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/HOA-Automation-Solutions/Automated-Notifications.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Automated Notifications"
                                                            />
                                                            <span className="menu-text">Automated Notifications</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>

                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Logistics and Supply Chain Management".replace(
                                                    /\s+/g,
                                                    "-"
                                                )
                                            }
                                        >
                                            <span className="menu-text">
                                                Logistics & Supply Chain Management
                                            </span>
                                        </Link>

                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Logistics and Supply Chain Management".replace(
                                                                    /\s+/g,
                                                                    "-"
                                                                )
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Logistics-and-Supply-Chain-Management/Fleet-Management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Fleet Management"
                                                            />
                                                            <span className="menu-text">Fleet Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Logistics and Supply Chain Management".replace(
                                                                    /\s+/g,
                                                                    "-"
                                                                )
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Logistics-and-Supply-Chain-Management/Route-Optimization.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Route Optimization"
                                                            />
                                                            <span className="menu-text">Route Optimization</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Logistics and Supply Chain Management".replace(
                                                                    /\s+/g,
                                                                    "-"
                                                                )
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Logistics-and-Supply-Chain-Management/Real-Time-Tracking.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Real-Time Tracking"
                                                            />
                                                            <span className="menu-text">Real-Time Tracking</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Logistics and Supply Chain Management".replace(
                                                                    /\s+/g,
                                                                    "-"
                                                                )
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Logistics-and-Supply-Chain-Management/Predictive-Analytics.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Predictive Analytics"
                                                            />
                                                            <span className="menu-text">Predictive Analytics</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Logistics and Supply Chain Management".replace(
                                                                    /\s+/g,
                                                                    "-"
                                                                )
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Logistics-and-Supply-Chain-Management/AI-Driven-Automation.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="AI-Driven Automation"
                                                            />
                                                            <span className="menu-text">AI-Driven Automation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Construction Industry Software".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">
                                                Construction Industry Software
                                            </span>
                                        </Link>
                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Construction Industry Software".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Construction-Industry-Software/Project-Management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Project Management"
                                                            />
                                                            <span className="menu-text">Project Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={"/Home/Industries?Industrytype=" + "Construction Industry Software".replace(/\s+/g, "-")} className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Construction-Industry-Software/Cost-Estimation.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Cost Estimation"
                                                            />
                                                            <span className="menu-text">Cost Estimation</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Construction Industry Software".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Construction-Industry-Software/Real-Time-Updates.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Real-Time Updates"
                                                            />
                                                            <span className="menu-text">Real-Time Updates</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Construction Industry Software".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Construction-Industry-Software/Risk-Management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Risk Management"
                                                            />
                                                            <span className="menu-text">Risk Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Construction Industry Software".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Construction-Industry-Software/AI-Powered-Insights.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="AI-Powered Insights"
                                                            />
                                                            <span className="menu-text">AI-Powered Insights</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Healthcare and Medical Solutions".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">
                                                Healthcare & Medical Solutions
                                            </span>
                                        </Link>

                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Healthcare and Medical Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Healthcare-and-Medical-Solutions/Telemedicine.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Telemedicine"
                                                            />
                                                            <span className="menu-text">Telemedicine</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Healthcare and Medical Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Healthcare-and-Medical-Solutions/Appointment-Scheduling.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Appointment Scheduling"
                                                            />
                                                            <span className="menu-text">Appointment Scheduling</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Healthcare and Medical Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Healthcare-and-Medical-Solutions/EHR-Integration.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="EHR Integration"
                                                            />
                                                            <span className="menu-text">EHR Integration</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Healthcare and Medical Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Healthcare-and-Medical-Solutions/AI-Diagnostics.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="AI Diagnostics"
                                                            />
                                                            <span className="menu-text">AI Diagnostics</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Healthcare and Medical Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Healthcare-and-Medical-Solutions/Remote-Patient-Monitoring.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Remote Patient Monitoring"
                                                            />
                                                            <span className="menu-text">Remote Patient Monitoring</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                    <li className="hidden-md">
                                        <Link
                                            href={

                                                "/Home/Industries?Industrytype=" +
                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                            }
                                        >
                                            <span className="menu-text">
                                                Tourism & Travel Solutions
                                            </span>
                                        </Link>

                                        <div className="ruby-grid ruby-grid-lined mega-height">
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Tourism-and-Travel-Solutions/Online-Bookings.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Online Bookings"
                                                            />
                                                            <span className="menu-text">Online Bookings</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Tourism-and-Travel-Solutions/Virtual-Tours.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Virtual Tours"
                                                            />
                                                            <span className="menu-text">Virtual Tours</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Tourism-and-Travel-Solutions/AI-Recommendations.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="AI Recommendations"
                                                            />
                                                            <span className="menu-text">AI Recommendations</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Tourism-and-Travel-Solutions/AI-Diagnostics.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="AI Diagnostics"
                                                            />
                                                            <span className="menu-text">AI Diagnostics</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                            <div className="ruby-row">
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Tourism-and-Travel-Solutions/Multilingual-Support.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Multilingual Support"
                                                            />
                                                            <span className="menu-text">Multilingual Support</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Tourism-and-Travel-Solutions/Real-Time-Updates.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Real-Time Updates"
                                                            />
                                                            <span className="menu-text">Real-Time Updates</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Tourism-and-Travel-Solutions/Reservation-Management.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="Reservation Management"
                                                            />
                                                            <span className="menu-text">Reservation Management</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                                <div className="ruby-col-3 text-center">
                                                    <Tilt scale={scale} transitionSpeed={4000}>
                                                        <Link href={

                                                                "/Home/Industries?Industrytype=" +
                                                                "Tourism and Travel Solutions".replace(/\s+/g, "-")
                                                            } className="mega-tile-link">
                                                            <img
                                                                src={
                                                                    imgUrl(
                                                                        "/images/mega-menu/Tourism-and-Travel-Solutions/API-Integration.svg")
                                                                }
                                                                className="custom-svg"
                                                                loading="lazy"
                                                                alt="API Integration"
                                                            />
                                                            <span className="menu-text">API Integration</span>
                                                        </Link>
                                                    </Tilt>
                                                </div>
                                            </div>
                                        </div>
                                        <span className="ruby-dropdown-toggle"></span>
                                    </li>
                                </ul>
                            </div>
                        </li>

                        <li>
                            <Link href="/careers">
                                <span className="menu-text">Career</span>
                            </Link>
                        </li>


                        <li>
                            <Link href="/OurWork">
                                <span className="menu-text">Portfolio</span>
                            </Link>
                            {/* <ul className="sub-menu">
                                <li>
                                    <Link href="/OurWork" target="_blank" rel="noopener noreferrer">
                                        <span className="menu-text">Our Work</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/technologies">
                                        <span className="menu-text">Technologies</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/gallery">
                                        <span className="menu-text">Gallery</span>
                                    </Link>
                                </li>
                            </ul> */}
                        </li>

                        <li className="has-children dropdown">
                            <Link href="/about-us">
                                <span className="menu-text">About Us</span>
                            </Link>
                            <ul className="sub-menu">
                                {/* <li>
                                    <Link href="/about-us">
                                        <span className="menu-text">About Us</span>
                                    </Link>
                                </li> */}
                                <li>
                                    <Link href="/faqs">
                                        <span className="menu-text">FAQs</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/our-clients">
                                        <span className="menu-text">Our Clients</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/testimonials">
                                        <span className="menu-text">Testimonials</span>
                                    </Link>
                                </li>
                                 <li>
                                    <Link href="/gallery">
                                        <span className="menu-text">Gallery</span>
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <Link href="/request-a-quote">
                                <span className="menu-text">Get a Quote</span>
                            </Link>
                        </li>

                        <li>
                            <Link href="/contact-us">
                                <span className="menu-text">Contact Us</span>
                            </Link>
                        </li>
                    </ul>
                    <span className="nav-indicator" ref={indicatorRef} aria-hidden="true" />
                </div>
            </div>
        </nav>
    );
}

export default NewNavBar;