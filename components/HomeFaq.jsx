import { homeFaqs } from "@/data/homeFaqs";
import { getHomeFaqSchema } from "@/lib/schema";
import styles from "./serviceFaq.module.css";

export default function HomeFaq() {
  const schema = getHomeFaqSchema();
  if (!schema) return null;

  return (
    <section className={styles.section} aria-labelledby="home-faq-heading">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>FAQ</p>
        <h2 id="home-faq-heading" className={styles.heading}>
          Common questions about working with Anthem Infotech
        </h2>
        <div className={styles.list}>
          {homeFaqs.map(({ question, answer }) => (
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
