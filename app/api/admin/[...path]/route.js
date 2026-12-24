import { NextResponse } from "next/server";
import { authorizeAdmin } from "@/lib/adminAuth";

const ALLOWED_RESOURCES = new Set(["unanswered", "knowledge"]);
const MAX_BODY_BYTES = 100_000;

async function proxy(req, { params }) {
  const auth = await authorizeAdmin(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const adminToken = process.env.ADMIN_SECRET_TOKEN;
  const backend = process.env.CHAT_API_URL || process.env.NEXT_PUBLIC_CHAT_API_URL;
  if (!adminToken || !backend) {
    return NextResponse.json({ error: "Admin API is not configured" }, { status: 503 });
  }

  const { path } = await params;
  if (path.length !== 1 || !ALLOWED_RESOURCES.has(path[0])) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  let body;
  if (req.method !== "GET") {
    body = await req.text();
    if (body.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }
  }

  try {
    const upstream = await fetch(`${backend}/api/admin/${path[0]}`, {
      method: req.method,
      headers: { "Content-Type": "application/json", "x-admin-token": adminToken },
      body: body || undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    return new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json({ error: "Upstream request failed" }, { status: 502 });
  }
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as DELETE };
