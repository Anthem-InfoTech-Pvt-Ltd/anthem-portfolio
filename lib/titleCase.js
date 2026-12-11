const SMALL_WORDS = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "but",
  "by",
  "for",
  "from",
  "in",
  "nor",
  "of",
  "on",
  "or",
  "per",
  "the",
  "to",
  "vs",
  "via",
  "with",
]);

// Splits a string into HTML tags, HTML entities and plain text so only text is changed.
const TOKEN_PATTERN = /(<[^>]+>|&#?[a-zA-Z0-9]+;)/g;
const WORD_PATTERN =
  /[A-Za-z0-9][A-Za-z0-9'’]*(?:[./&-][A-Za-z0-9][A-Za-z0-9'’]*)*/g;
// A word that follows one of these starts a new clause and is always capitalised.
const CLAUSE_BREAK = /[:–—!?]\s*$/;

const capitalise = (part) => part.charAt(0).toUpperCase() + part.slice(1);

// Mixed or all-caps words (AI, UI/UX, iOS, ASP.NET) are brand or acronym spellings, so keep them.
const hasInnerUppercase = (part) => /[A-Z]/.test(part.slice(1));

const formatWord = (word, forceCapital) => {
  if (!/[A-Za-z]/.test(word)) return word;
  if (hasInnerUppercase(word)) return word;

  const lower = word.toLowerCase();
  if (!forceCapital && SMALL_WORDS.has(lower)) return lower;

  return word
    .split("-")
    .map((part, index) => {
      if (hasInnerUppercase(part)) return part;
      if (index > 0 && SMALL_WORDS.has(part.toLowerCase())) return part.toLowerCase();
      return capitalise(part);
    })
    .join("-");
};

/**
 * Converts a heading to title case. Accepts plain text or an HTML string and
 * leaves tags and entities untouched.
 */
export function toTitleCase(input) {
  if (typeof input !== "string" || input.length === 0) return input;

  let atStart = true;
  let precedingText = "";

  return input
    .split(TOKEN_PATTERN)
    .map((segment) => {
      if (!segment) return segment;
      if (segment.startsWith("<") || /^&#?[a-zA-Z0-9]+;$/.test(segment)) {
        if (/^<br\s*\/?>$/i.test(segment)) precedingText = "";
        if (/^&#?[a-zA-Z0-9]+;$/.test(segment)) precedingText += segment;
        return segment;
      }

      return segment.replace(WORD_PATTERN, (word, offset, whole) => {
        const before = precedingText + whole.slice(0, offset);
        const forceCapital = atStart || CLAUSE_BREAK.test(before);
        atStart = false;
        return formatWord(word, forceCapital);
      });
    })
    .join("");
}

export default toTitleCase;
