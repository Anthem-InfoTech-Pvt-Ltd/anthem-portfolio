"use client"; // Ensure this component is client-side only

import { useEffect, useRef } from "react";
import SectionTitle from "../../components/SectionTitles/SectionTitle";
import Link from "next/link";

const CTA_WORDS = [
  "Custom Software",
  "AI & RAG",
  "Web & Mobile",
  "Enterprise",
  "Data & ETL",
  "MVP in 6–8 weeks",
  ".NET & Azure",
  "UI/UX",
];

const CallToAction = ({ classOption }) => {
  const sceneEl = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined" && sceneEl.current) {
      const Parallax = require("parallax-js");
      const parallaxInstance = new Parallax(sceneEl.current, { relativeInput: true });
      parallaxInstance.enable();
      return () => parallaxInstance.disable();
    }
  }, []);

  return (
    <div
      className={`section section-bg-image section-padding-t90-b90 newsletter-section overlay-two ${classOption}`}
      style={{
        backgroundImage: `url(${process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL}/images/bg/newsletter.webp)`,paddingTop:"10px",paddingBottom:"10px"
      }}
    >
      <div className="cta-drift" aria-hidden="true">
        {[0, 1].map((row) => (
          <div key={row} className={`cta-drift-row cta-drift-row-${row}`}>
            {[...CTA_WORDS, ...CTA_WORDS].map((word, i) => (
              <span key={`${row}-${i}`}>{word}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="container position-relative">
        <div className="row align-items-center">
          <div className="col-lg-12 m-auto">
            <div className="cta-content text-center">
              <SectionTitle
                titleOption="color-light text-center mb-0"
                title="Let’s find out how to work together"
                subTitle="<span class='text-white'>Ready to start your project? The contact information collected through this form will only be used to send a response to your inquiry.</span>"
              />
              <Link href="/request-a-quote" passHref className="btn btn-bottom mt-6 cta-pulse"
                  data-aos="fade-up"
                  data-aos-delay="300"
                  data-hover="Get Started"
                
                            style={{ background: "#0e6497" }}
                  
                  >
               
                  Get Started
                
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="shape shape-1" id="scene" ref={sceneEl}>
        <span data-depth="1">
          <img
            src={`${process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL}/images/shape-animation/newsletter-shape.png`}
            alt=""
          />
        </span>
      </div> */}
    </div>
  );
};
export default CallToAction;
