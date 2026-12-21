import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
} from "libphonenumber-js";

export const DEFAULT_COUNTRY = "IN";

const POPULAR = ["IN", "US", "GB", "AE", "CA", "AU", "SG", "DE", "SA", "NL"];

let cache = null;

export function getCountryList() {
  if (cache) return cache;
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  const all = getCountries()
    .map((iso) => ({
      iso,
      name: names.of(iso) || iso,
      dial: getCountryCallingCode(iso),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const popular = POPULAR.map((iso) => all.find((c) => c.iso === iso)).filter(Boolean);
  cache = { all, popular };
  return cache;
}

export function findCountry(iso) {
  return getCountryList().all.find((c) => c.iso === iso);
}

export function onlyDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

// E.164 allows 15 digits in total, including the country calling code
export function maxNationalDigits(iso) {
  const dial = findCountry(iso)?.dial || "";
  return Math.max(15 - dial.length, 4);
}

export function validatePhone(value, iso) {
  const digits = onlyDigits(value);
  if (!digits) return "Contact number is required.";
  if (/^(\d)\1+$/.test(digits)) return "Please enter a valid contact number.";
  const parsed = parsePhoneNumberFromString(digits, iso);
  if (!parsed || !parsed.isValid()) {
    const country = findCountry(iso);
    return `Please enter a valid phone number for ${country?.name || "this country"}.`;
  }
  return true;
}

// Backend expects the calling code followed by the national number, with no plus sign
export function toBackendNumber(value, iso) {
  const digits = onlyDigits(value);
  const parsed = parsePhoneNumberFromString(digits, iso);
  const dial = findCountry(iso)?.dial || "";
  return `${dial}${parsed?.nationalNumber || digits}`;
}

// A pasted international number such as "+44 7911 123456" selects the country as well
export function parsePastedNumber(text) {
  const raw = String(text || "").trim();
  if (!raw.startsWith("+")) return null;
  const parsed = parsePhoneNumberFromString(raw);
  if (!parsed || !parsed.country) return null;
  return { iso: parsed.country, digits: parsed.nationalNumber };
}
