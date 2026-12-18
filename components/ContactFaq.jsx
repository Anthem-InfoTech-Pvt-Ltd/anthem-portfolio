import { contactFaqs } from "@/data/contactFaqs";
import { getContactFaqSchema } from "@/lib/schema";
import styles from "./serviceFaq.module.css";

export default function ContactFaq() {
  const schema = getContactFaqSchema();
  if (!schema) return null;

  return (
    <section className={styles.section} aria-labelledby="contact-faq-heading">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>FAQ</p>
        <h2 id="contact-faq-heading" className={styles.heading}>
          Contacting Anthem Infotech: common questions
        </h2>
        <div className={styles.list}>
          {contactFaqs.map(({ question, answer }) => (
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
