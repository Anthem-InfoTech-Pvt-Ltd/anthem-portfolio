import { TICKER_TERMS } from "./automationData";

// Two identical lists are rendered so the track can loop at -50% without a visible seam.
const LIST = [...TICKER_TERMS, ...TICKER_TERMS];

export default function AiTicker() {
  return (
    <section className="ai-ticker" aria-label="Our AI capabilities">
      <span className="ai-ticker-badge">
        <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
        AI-First
      </span>
      <div className="ai-ticker-viewport">
        <div className="ai-ticker-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="ai-ticker-list" aria-hidden={copy === 1}>
              {LIST.map((term, i) => (
                <li key={`${copy}-${i}`}>{term}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
