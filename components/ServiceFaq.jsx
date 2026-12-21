import { serviceFaqs } from "@/data/services/faqs";
import { getServiceFaqSchema, services } from "@/lib/schema";
import styles from "./serviceFaq.module.css";

export default function ServiceFaq({ slug }) {
  const faqs = serviceFaqs[slug];
  const schema = getServiceFaqSchema(slug);
  if (!faqs || !schema) return null;

  const service = services.find((item) => item.slug === slug);
  const headingId = `faq-heading-${slug}`;

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>FAQ</p>
        <h2 id={headingId} className={styles.heading}>
          {service.name} questions answered
        </h2>
        <div className={styles.list}>
          {faqs.map(({ question, answer }) => (
            <details key={question} className={styles.item}>
              <summary className={styles.question}>{question}</summary>
              <p className={styles.answer}>{answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
