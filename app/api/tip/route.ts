import { BACKEND_URL } from "@/lib/env";
import { NextResponse } from "next/server";

export async function GET() {
  const r = await fetch(`${BACKEND_URL}/chain/tip`, { cache: "no-store" });
  const body = await r.text();
  return new NextResponse(body, {
    status: r.status,
    headers: { "content-type": r.headers.get("content-type") ?? "application/json" },
  });
}
