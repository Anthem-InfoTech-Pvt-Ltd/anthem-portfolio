<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> Anthem_staging
import Link from "next/link";
import Breadcrumb from "../../container/Breadcrumb/Breadcrumb";
import BreadcrumbSchema from "../../components/BreadCrumbSchema";
import ServiceHero from "../../components/ServiceHero";
import { caseStudies, isCaseStudyComplete } from "../../data/caseStudies";
import styles from "../../components/Upgrades/upgrades.module.css";
import { toTitleCase } from "@/lib/titleCase";

const allComplete = caseStudies.every(isCaseStudyComplete);

export const metadata = {
  title: "Case Studies | Anthem Infotech",
  description:
    "Real client problems, what Anthem Infotech built, the stack used, measurable results and what clients said.",
  alternates: { canonical: "https://antheminfotech.com/case-studies" },
  // Stay out of search indexes until every case study has its real result.
  robots: { index: allComplete, follow: true },
};

const Field = ({ label, value }) => (
  <div className={styles.field}>
    <h3>{toTitleCase(label)}</h3>
    {value ? <p>{value}</p> : <p className={styles.tbc}>To be added</p>}
  </div>
);

const CaseStudiesPage = () => (
  <>
    <BreadcrumbSchema
      items={[
        { name: "Home", url: "https://antheminfotech.com/" },
        { name: "Case Studies", url: "https://antheminfotech.com/case-studies" },
      ]}
    />
    <ServiceHero>
      <Breadcrumb
        image="/images/bg/breadcrumb-bg-three.webp"
        title="Case <span class='text-color-span'>Studies</span>"
        content="Home"
        contentTwo="Case Studies"
      />
    </ServiceHero>
    <div className={styles.pageSection}>
      <div className="container">
        <h1 className="visually-hidden">Anthem Infotech Case Studies</h1>
        {caseStudies.map((study) => (
          <article key={study.slug} className={styles.caseStudy} id={study.slug}>
            <div>
              <h2>{toTitleCase(study.title)}</h2>
              <p className={styles.caseMeta}>
                {study.client} &middot; {study.industry}
              </p>
            </div>
            <div className={styles.fieldGrid}>
              <Field label="The problem" value={study.problem} />
              <Field label="What we built" value={study.solution} />
              <Field label="Result" value={study.result} />
            </div>
            <div className={styles.field}>
              <h3>Stack</h3>
              {study.stack.length > 0 ? (
                <ul className={styles.stackRow}>
                  {study.stack.map((item) => (
                    <li key={item} className={styles.chip}>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.tbc}>To be added</p>
              )}
            </div>
            {study.quote ? (
              <blockquote className={styles.quote}>
                {study.quote}
                <cite>{study.quoteAuthor}</cite>
              </blockquote>
            ) : (
              <p className={styles.tbc}>Client quote to be added</p>
            )}
          </article>
        ))}
        <Link href="/request-a-quote" className={styles.cta}>
          Start your project
        </Link>
      </div>
    </div>
  </>
);

export default CaseStudiesPage;
<<<<<<< HEAD
=======
=======
import Link from "next/link";
import Breadcrumb from "../../container/Breadcrumb/Breadcrumb";
import BreadcrumbSchema from "../../components/BreadCrumbSchema";
import ServiceHero from "../../components/ServiceHero";
import { caseStudies, isCaseStudyComplete } from "../../data/caseStudies";
import styles from "../../components/Upgrades/upgrades.module.css";
import { toTitleCase } from "@/lib/titleCase";

const allComplete = caseStudies.every(isCaseStudyComplete);

export const metadata = {
  title: "Case Studies",
  description:
    "Real client problems, what Anthem Infotech built, the stack used, measurable results and what clients said.",
  alternates: { canonical: "https://antheminfotech.com/case-studies" },
  // Stay out of search indexes until every case study has its real result.
  robots: { index: allComplete, follow: true },
};

const Field = ({ label, value }) => (
  <div className={styles.field}>
    <h3>{toTitleCase(label)}</h3>
    {value ? <p>{value}</p> : <p className={styles.tbc}>To be added</p>}
  </div>
);

const CaseStudiesPage = () => (
  <>
    <BreadcrumbSchema
      items={[
        { name: "Home", url: "https://antheminfotech.com/" },
        { name: "Case Studies", url: "https://antheminfotech.com/case-studies" },
      ]}
    />
    <ServiceHero>
      <Breadcrumb titleTag="h2"
        image="/images/bg/breadcrumb-bg-three.webp"
        title="Case <span class='text-color-span'>Studies</span>"
        content="Home"
        contentTwo="Case Studies"
      />
    </ServiceHero>
    <div className={styles.pageSection}>
      <div className="container">
        <h1 className="visually-hidden">Anthem Infotech Case Studies</h1>
        {caseStudies.map((study) => (
          <article key={study.slug} className={styles.caseStudy} id={study.slug}>
            <div>
              <h2>{toTitleCase(study.title)}</h2>
              <p className={styles.caseMeta}>
                {study.client} &middot; {study.industry}
              </p>
            </div>
            <div className={styles.fieldGrid}>
              <Field label="The problem" value={study.problem} />
              <Field label="What we built" value={study.solution} />
              <Field label="Result" value={study.result} />
            </div>
            <div className={styles.field}>
              <h3>Stack</h3>
              {study.stack.length > 0 ? (
                <ul className={styles.stackRow}>
                  {study.stack.map((item) => (
                    <li key={item} className={styles.chip}>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.tbc}>To be added</p>
              )}
            </div>
            {study.quote ? (
              <blockquote className={styles.quote}>
                {study.quote}
                <cite>{study.quoteAuthor}</cite>
              </blockquote>
            ) : (
              <p className={styles.tbc}>Client quote to be added</p>
            )}
          </article>
        ))}
        <Link href="/request-a-quote" className={styles.cta}>
          Start your project
        </Link>
      </div>
    </div>
  </>
);

export default CaseStudiesPage;
>>>>>>> main
>>>>>>> Anthem_staging
