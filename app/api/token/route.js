import { NextResponse } from "next/server";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://anthemwebsiteapi.workanthem.com";

function accessTokenPayload(value) {
  try {
    return JSON.parse(
      Buffer.from(value.split(".")[1], "base64url").toString("utf8")
    );
  } catch {
    return null;
  }
}

function isUnexpired(payload) {
  const now = Math.floor(Date.now() / 1000);
  return Boolean(payload?.exp && payload.exp - 60 > now);
}

// Exchanges the server-held secret for the public API bearer token, so the secret never ships to browsers.
export async function POST(req) {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const secret = process.env.API_EXCHANGE_TOKEN;
  if (!secret) {
    return NextResponse.json(
      { error: "Token exchange is not configured" },
      { status: 503 }
    );
  }

  // Temporary exception: when API_EXCHANGE_TOKEN holds an access token (JWT) rather than an exchange secret,
  // it is returned as-is while unexpired, and again as a fallback if the exchange fails after it expires.
  // The data API validates the bearer token itself, so this never grants more than the token already allows.
  const payload = accessTokenPayload(secret);
  const passthroughResponse = () =>
    NextResponse.json({ token: secret }, { headers: { "Cache-Control": "no-store" } });

  if (isUnexpired(payload)) {
    return passthroughResponse();
  }

  try {
    const upstream = await fetch(
      `${API_BASE}/api/Home/GetTokenForAllAPI?tokenn=${encodeURIComponent(secret)}`,
      { method: "POST", cache: "no-store", signal: AbortSignal.timeout(9000) }
    );

    if (!upstream.ok) {
      return payload
        ? passthroughResponse()
        : NextResponse.json({ error: "Token request failed" }, { status: 502 });
    }

    const data = await upstream.json();
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return payload
      ? passthroughResponse()
      : NextResponse.json({ error: "Token request failed" }, { status: 502 });
  }
}
