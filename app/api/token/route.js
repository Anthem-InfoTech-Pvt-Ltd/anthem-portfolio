import { NextResponse } from "next/server";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://anthemwebsiteapi.workanthem.com";

function unexpiredAccessToken(value) {
  try {
    const payload = JSON.parse(
      Buffer.from(value.split(".")[1], "base64url").toString("utf8")
    );
    const now = Math.floor(Date.now() / 1000);
    return payload.exp && payload.exp - 60 > now ? value : null;
  } catch {
    return null;
  }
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

  // Temporary exception: a short-lived access token stored in the env var is returned as-is until it expires.
  const passthrough = unexpiredAccessToken(secret);
  if (passthrough) {
    return NextResponse.json(
      { token: passthrough },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const upstream = await fetch(
      `${API_BASE}/api/Home/GetTokenForAllAPI?tokenn=${encodeURIComponent(secret)}`,
      { method: "POST", cache: "no-store", signal: AbortSignal.timeout(9000) }
    );

    if (!upstream.ok) {
      return NextResponse.json({ error: "Token request failed" }, { status: 502 });
    }

    const data = await upstream.json();
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Token request failed" }, { status: 502 });
  }
}
