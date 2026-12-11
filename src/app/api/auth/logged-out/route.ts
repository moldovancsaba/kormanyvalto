import { NextRequest, NextResponse } from "next/server";
import { normalizeReturnTo } from "../../../../lib/auth";
import { NO_CACHE_HEADERS } from "../../../../lib/http";

// Where SSO sends the browser after sign-out. SSO accepts only registered addresses, so the page
// to go back to arrives in `state`; normalizeReturnTo keeps it on this site.
export function GET(req: NextRequest) {
  const returnTo = normalizeReturnTo(new URL(req.url).searchParams.get("state"));
  return NextResponse.redirect(new URL(returnTo, req.url), { headers: NO_CACHE_HEADERS });
}
