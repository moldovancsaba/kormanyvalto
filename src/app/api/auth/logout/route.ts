import { NextRequest, NextResponse } from "next/server";
import { APP_SESSION_COOKIE, ANON_VOTER_COOKIE, OAUTH_STATE_COOKIE, isSsoConfigured, normalizeReturnTo, shouldUseSecureCookies } from "../../../../lib/auth";
import { isTrustedOrigin, NO_CACHE_HEADERS } from "../../../../lib/http";
import { checkRateLimit } from "../../../../lib/rateLimit";

export async function GET(req: NextRequest) {
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const host = req.headers.get("host");
  if (!isTrustedOrigin(origin, referer, host)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403, headers: NO_CACHE_HEADERS });
  }

  const rate = await checkRateLimit(req, "api-auth-logout", 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { ...NO_CACHE_HEADERS, "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const returnTo = normalizeReturnTo(new URL(req.url).searchParams.get("returnTo"));
  // SSO returns only to a registered address, so it is always the same one and the page travels in `state`.
  const response = isSsoConfigured() && process.env.SSO_ISSUER?.trim()
    ? NextResponse.redirect(
        `${process.env.SSO_ISSUER}/api/oauth/logout?${new URLSearchParams({
          client_id: process.env.SSO_CLIENT_ID!.trim(),
          post_logout_redirect_uri: new URL("/api/auth/logged-out", req.url).toString(),
          state: returnTo,
        })}`,
        { headers: NO_CACHE_HEADERS }
      )
    : NextResponse.redirect(new URL(returnTo, req.url), { headers: NO_CACHE_HEADERS });

  response.cookies.set(APP_SESSION_COOKIE, "", { httpOnly: true, sameSite: "strict", secure: shouldUseSecureCookies(), path: "/", maxAge: 0 });
  response.cookies.set(OAUTH_STATE_COOKIE, "", { httpOnly: true, sameSite: "lax", secure: shouldUseSecureCookies(), path: "/", maxAge: 0 });
  response.cookies.set(ANON_VOTER_COOKIE, "", { httpOnly: true, sameSite: "strict", secure: shouldUseSecureCookies(), path: "/", maxAge: 0 });
  return response;
}
