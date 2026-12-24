
import { toTitleCase } from "@/lib/titleCase";
import PropTypes from "prop-types";
import Image from "next/image";
import Link from "next/link";

// Wraps each word of the title markup so CSS can stagger a rise-in per word.
// Done at render time so the server HTML already carries the animation hooks.
const splitWords = (html = "") => {
  let index = 0;
  return html
    .split(/(<[^>]+>)/g)
    .map((part) => {
      if (part.startsWith("<")) return part;
      return part
        .split(/(\s+)/)
        .map((token) =>
          /^\s*$/.test(token)
            ? token
            : `<span class="hw"><span style="--i:${index++}">${token}</span></span>`
        )
        .join("");
    })
    .join("");
};

const Intro = ({ data, headingTag = "h2", priority = false }) => {
  const HeadingTag = headingTag;
  // Extract the image name from the path
  const imageName = data.backgroundImage;
  const backgroundImage = `${process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL}${imageName.startsWith('/') ? imageName : '/' + imageName}`;


  return (
    <div className="intro-section overlay section">
      <style>
        {`
          .intro-section {
            position: relative;
            z-index: 9;
            display: flex;
            align-items: center;
            height: 100vh;
            padding: 50px 0;
          }
          .intro-section .container {
            z-index: 9;
          }
          .overlay::before {
            content: "";
            position: absolute;
            top: 0; left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(
              to right,
              rgba(3, 15, 39, 0.7),
              rgba(3, 15, 39, 0)
            );
            z-index: 0;
          }
          .hero-bg-img {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            z-index: -1;
          }
          .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
          }

           /* Mobile only */
  @media (max-width: 768px) {
    .intro-section {
    padding: 60px 0 20px;  /* reduce top & bottom padding */
      height: auto;      /* optional: reduces extra space */
      min-height: 70vh;  /* keeps hero visible */
    }
  }
        `}
      </style>

      <Image
        src={backgroundImage}
        alt="Hero Section"
        className="hero-bg-img"
        fill
        style={{ objectFit: "cover", zIndex: -1 }}
        sizes="100vw"
        priority={priority}
        fetchPriority={priority ? "high" : "low"}
      />

      <div className="hero-fx" aria-hidden="true" />
      <span className="hero-scroll" aria-hidden="true" />

      <div className="container">
        <div className="row row-cols-lg-1 row-cols-1">
          <div className="col align-self-center">
            <div className="intro-content mt-xl-8 mt-lg-8 mt-md-8 mt-sm-8 mt-xs-8">
              <HeadingTag
                className="title"
                dangerouslySetInnerHTML={{ __html: splitWords(toTitleCase(data.title)) }}
              />
              <div className="desc">
                <p>{data.desc}</p>
              </div>
              <Link href="/request-a-quote" className="btn btn-bottom">
                Get Started
                <span className="sr-only"> and request a free project quote</span>
              </Link>

              <Link href="/services" className="btn btn-bottom">
                Learn More
                <span className="sr-only"> about our software services</span>
              </Link>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Intro.propTypes = {
  data: PropTypes.object,
  headingTag: PropTypes.oneOf(["h1", "h2"]),
  priority: PropTypes.bool,
};

export default Intro;
