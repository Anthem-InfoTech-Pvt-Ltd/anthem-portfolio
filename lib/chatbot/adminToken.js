import { createHash, timingSafeEqual } from "node:crypto";

function digest(value) {
  return createHash("sha256").update(String(value)).digest();
}

// Fails closed when ADMIN_SECRET_TOKEN is unset and compares in constant time.
export function isValidAdminToken(provided) {
  const expected = process.env.ADMIN_SECRET_TOKEN;
  if (!expected || !provided) return false;
  return timingSafeEqual(digest(provided), digest(expected));
}

export function isAuthorizedRequest(req) {
  return isValidAdminToken(req.headers.get("x-admin-token"));
}

export function toPositiveInt(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= 2147483647 ? n : null;
}
