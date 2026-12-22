// Periodic sweep for Meo Pro grants.
//
// Applies grants whose owner has since created an account, and expires
// grants that have run their six months. Called by cron on the host; the
// shared secret keeps it off the open internet, since it can change user
// entitlements.

import { NextRequest, NextResponse } from "next/server";
import { sweepGrants } from "@/lib/proGrants";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error("[cron/pro-grants] CRON_SECRET is not set — refusing to run.");
    return NextResponse.json({ error: "not configured" }, { status: 500 });
  }
  if (req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const result = await sweepGrants();
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error("[cron/pro-grants] sweep failed:", err);
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
