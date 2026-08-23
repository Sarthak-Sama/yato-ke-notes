import { NextResponse } from "next/server";
import { isE2eFixtureMode, resetE2ePostService } from "@/lib/posts";

export function POST() {
  if (!isE2eFixtureMode() || !resetE2ePostService()) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
