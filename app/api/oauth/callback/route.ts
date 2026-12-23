import { NextRequest, NextResponse } from "next/server";
import {
  getClientCredentials,
  oauthError,
  oauthResponse,
  PROVIDER,
  redirectUri,
  STATE_COOKIE,
} from "@/lib/oauth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const stateCookie = request.cookies.get(STATE_COOKIE)?.value;

  if (!code || !state) return oauthError("AUTH_CODE_REQUEST_FAILED");
  if (!stateCookie || stateCookie !== `${PROVIDER}_${state}`) {
    return oauthError("CSRF_DETECTED");
  }

  const credentials = getClientCredentials();
  if (!credentials) return oauthError("MISCONFIGURED_CLIENT");
  const { clientId, clientSecret } = credentials;

  let result: { access_token?: string; error?: string } | undefined;
  try {
    const tokenResponse = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code,
          redirect_uri: redirectUri(request.nextUrl.origin),
        }),
        cache: "no-store",
      },
    );
    result = await tokenResponse.json();
  } catch {
    return oauthError("TOKEN_REQUEST_FAILED");
  }

  const response = result?.access_token
    ? oauthResponse({ token: result.access_token })
    : result?.error
      ? oauthResponse({
          error: `GitHub rejected the sign-in request: ${result.error}`,
          errorCode: "TOKEN_REQUEST_FAILED",
        })
      : oauthError("MALFORMED_RESPONSE");

  response.cookies.set(STATE_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/",
    maxAge: 0,
  });
  return response;
}
