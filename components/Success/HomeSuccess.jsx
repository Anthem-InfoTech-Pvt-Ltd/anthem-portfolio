
// 'use client';
// import { useState } from "react";
// import ProgressBar from "react-bootstrap/ProgressBar";
// import SectionTitleTwo from '../SectionTitles/SectionTitleTwo';
// import Tilt from 'react-parallax-tilt';

// const HomeSuccess = ({ classOption }) => {
//     const [scale] = useState(1.04);

//     // Skill data to make code cleaner
//     const skills = [
//         { label: "Software Development", now: 93, percent: 99, className: "gradient-1" },
//         { label: "Generative AI", now: 85, percent: 92, className: "gradient-2" },
//         { label: "Web Design", now: 93, percent: 99, className: "gradient-3" },
//         { label: "Database API Development", now: 93, percent: 99, className: "gradient-4" },
//         { label: "Mobile Applications", now: 80, percent: 90, className: "gradient-1" },
//         { label: "Data ETL & Dashboards", now: 90, percent: 97, className: "gradient-2" },
//     ];

//     return (
//        <div
//   className={`section ${classOption}`}
//   style={{
//     paddingTop: "30px",
//     paddingBottom: "10px",
//     marginBottom: "0",
//     minHeight: "auto",
//   }}
// >
//   <div className="container">
//     <div className="row">

//       {/* Left Side - Skill Images */}
//       <div className="col-lg-6" data-aos="fade-up">
//         <div
//           className="about-image-area right-0 skill-image-area"
//           style={{ position: "relative", overflow: "hidden", marginBottom: "0" }}
//         >
//           <div className="about-image">
//             <Tilt scale={scale} transitionSpeed={4000}>
//               <img
//                 src={`${process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL}/images/skill/skill-1.webp`}
//                 alt="skill-1"
//                 loading="lazy"
//               />
//             </Tilt>
//           </div>
//           <div className="about-image">
//             <Tilt scale={scale} transitionSpeed={4000}>
//               <img
//                 src={`${process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL}/images/skill/skill-2.webp`}
//                 alt="skill-2"
//                 loading="lazy"
//               />
//             </Tilt>
//           </div>
//         </div>
//       </div>

//       {/* Right Side - Content & Progress Bars */}
//       <div className="offset-lg-1 col-lg-5" data-aos="fade-up" data-aos-delay="300">
//         <div className="success-content mt-lg-0 mt-md-50 mt-sm-50 mt-5">
//           <SectionTitleTwo
//             title="Web Development, Generative AI, Data ETL, &amp; Presentation are our strengths"
//           />

//           <div className="progress-bar--one">
//             {skills.map((skill, idx) => (
//               <div className="progress-charts" key={idx}>
//                 <h6 className="heading">
//                   {skill.label} <span className="float-end">{skill.percent}%</span>
//                 </h6>
//                 <div className="single-progress">
//                   <ProgressBar
//                     data-aos="fade-right"
//                     aria-label={skill.label}
//                     data-aos-delay="100"
//                     data-aos-duration="450"
//                     className={skill.className}
//                     now={skill.now}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </div>

//     </div>
//   </div>
// </div>

//     );
// };

// export default HomeSuccess;




'use client';
import { useState, useEffect } from "react";
import AOS from "aos";
import ProgressBar from "react-bootstrap/ProgressBar";
import SectionTitleTwo from '../SectionTitles/SectionTitleTwo';
import Tilt from 'react-parallax-tilt';

const HomeSuccess = ({ classOption }) => {
    const [scale] = useState(1.04);

    // Skill data to make code cleaner
    const skills = [
        { label: "Software Development", now: 93, percent: 99, className: "gradient-1" },
        { label: "Generative AI", now: 85, percent: 92, className: "gradient-2" },
        { label: "Web Design", now: 93, percent: 99, className: "gradient-3" },
        { label: "Database API Development", now: 93, percent: 99, className: "gradient-4" },
        { label: "Mobile Applications", now: 80, percent: 90, className: "gradient-1" },
        { label: "Data ETL & Dashboards", now: 90, percent: 97, className: "gradient-2" },
    ];

    // ✅ Images load hone ke baad page ki height badalti hai, to AOS ko positions dobara calculate karwao
    useEffect(() => {
        const refresh = () => AOS.refreshHard();

        // Mount ke turant baad, aur thodi der baad (images/layout settle hone ke liye)
        const t1 = setTimeout(refresh, 100);
        const t2 = setTimeout(refresh, 800);

        // Poora page (images, fonts) load hone ke baad
        window.addEventListener("load", refresh);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            window.removeEventListener("load", refresh);
        };
    }, []);

    // ✅ Lazy images load hone par bhi refresh (layout shift ke liye)
    const handleImageLoad = () => AOS.refresh();

    return (
       <div
  className={`section ${classOption}`}
  style={{
    paddingTop: "30px",
    paddingBottom: "10px",
    marginBottom: "0",
    minHeight: "auto",
  }}
>
  <div className="container">
    <div className="row">

      {/* Left Side - Skill Images */}
      <div className="col-lg-6" data-aos="fade-up">
        <div
          className="about-image-area right-0 skill-image-area"
          style={{ position: "relative", overflow: "hidden", marginBottom: "0" }}
        >
          <div className="about-image">
            <Tilt scale={scale} transitionSpeed={4000}>
              <img
                src={`${process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL}/images/skill/skill-1.webp`}
                alt="skill-1"
                loading="lazy"
                onLoad={handleImageLoad}
              />
            </Tilt>
          </div>
          <div className="about-image">
            <Tilt scale={scale} transitionSpeed={4000}>
              <img
                src={`${process.env.NEXT_PUBLIC_CLOUDINARY_IMAGE_BASE_URL}/images/skill/skill-2.webp`}
                alt="skill-2"
                loading="lazy"
                onLoad={handleImageLoad}
              />
            </Tilt>
          </div>
        </div>
      </div>

      {/* Right Side - Content & Progress Bars */}
      <div className="offset-lg-1 col-lg-5" data-aos="fade-up" data-aos-delay="300">
        <div className="success-content mt-lg-0 mt-md-50 mt-sm-50 mt-5">
          <SectionTitleTwo
            title="Web Development, Generative AI, Data ETL, &amp; Presentation are our strengths"
          />

          <div className="progress-bar--one">
            {skills.map((skill, idx) => (
              <div className="progress-charts" key={idx}>
                <h6 className="heading">
                  {skill.label} <span className="float-end">{skill.percent}%</span>
                </h6>
                <div className="single-progress">
                  <ProgressBar
                    data-aos="fade-right"
                    aria-label={skill.label}
                    data-aos-delay="100"
                    data-aos-duration="450"
                    className={skill.className}
                    now={skill.now}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  </div>
</div>

    );
};

export default HomeSuccess;