import { getToken } from "next-auth/jwt";

export function parseAdminEmails(raw = process.env.ADMIN_EMAILS) {
  return (raw ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

// Fails closed: a missing secret, missing session, or an email outside the allowlist is rejected.
export async function authorizeAdmin(req) {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) return { ok: false, status: 500, error: "Server misconfigured" };

  const token = await getToken({ req, secret });
  if (!token) return { ok: false, status: 401, error: "Unauthorized" };

  const email = (token.email ?? "").toLowerCase();
  if (!email || !parseAdminEmails().includes(email)) {
    return { ok: false, status: 403, error: "Forbidden" };
  }

  return { ok: true, email };
}
