import { NextRequest, NextResponse } from "next/server";
import {
  getClientCredentials,
  isAllowedHost,
  oauthError,
  PROVIDER,
  redirectUri,
  resolveScope,
  STATE_COOKIE,
} from "@/lib/oauth";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const provider = searchParams.get("provider") ?? "";
  const siteId = searchParams.get("site_id") ?? "";

  if (provider !== PROVIDER) return oauthError("UNSUPPORTED_BACKEND");
  const ownHost = (request.headers.get("host") ?? "").split(":")[0];
  if (!isAllowedHost(siteId, ownHost)) return oauthError("UNSUPPORTED_DOMAIN");

  const credentials = getClientCredentials();
  if (!credentials) return oauthError("MISCONFIGURED_CLIENT");
  const { clientId } = credentials;

  const state = crypto.randomUUID().replaceAll("-", "");
  const authorize = new URL("https://github.com/login/oauth/authorize");
  authorize.searchParams.set("client_id", clientId);
  authorize.searchParams.set("redirect_uri", redirectUri(request.nextUrl.origin));
  authorize.searchParams.set("scope", resolveScope(searchParams.get("scope")));
  authorize.searchParams.set("state", state);

  const response = NextResponse.redirect(authorize, 302);
  response.cookies.set(STATE_COOKIE, `${PROVIDER}_${state}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/",
    maxAge: 600,
  });
  return response;
}

export function POST() {
  return NextResponse.json({ error: "invalid_request" }, { status: 400 });
}
