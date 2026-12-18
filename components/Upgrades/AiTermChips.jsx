import { AI_TERMS } from "./automationData";

export default function AiTermChips() {
  return (
    <ul className="ah-chips" aria-label="AI and automation expertise">
      {AI_TERMS.map((term, i) => (
        <li key={term} className="ah-chip" style={{ "--i": i }}>
          {term}
        </li>
      ))}
    </ul>
  );
}
