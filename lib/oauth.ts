import { NextResponse } from "next/server";

export const PROVIDER = "github";
export const STATE_COOKIE = "oauth_state";

const GITHUB_SCOPES = {
  default: "repo,user",
  allowed: ["repo", "public_repo", "user", "read:user", "user:email"],
};

// Domain situs sendiri selalu diizinkan. OAUTH_ALLOWED_HOSTS hanya untuk
// domain tambahan.
export function getAllowedHosts(): string[] {
  return (process.env.OAUTH_ALLOWED_HOSTS ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

export function isAllowedHost(host: string, ownHost: string): boolean {
  return host === ownHost || getAllowedHosts().includes(host);
}

export function resolveScope(requested: string | null): string {
  const scopes = (requested ?? "").split(/[\s,]+/).filter(Boolean);
  if (!scopes.length) return GITHUB_SCOPES.default;
  if (scopes.every((scope) => GITHUB_SCOPES.allowed.includes(scope))) {
    return scopes.join(",");
  }
  return GITHUB_SCOPES.default;
}

export function redirectUri(origin: string): string {
  return new URL("/api/oauth/callback", origin).toString();
}

export function getClientCredentials():
  | { clientId: string; clientSecret: string }
  | undefined {
  const clientId = process.env.GITHUB_CLIENT_ID;
  // GITHUB_CLIENT_SCRET is accepted as a fallback for a misspelled key that
  // exists in the Vercel project environment variables.
  const clientSecret =
    process.env.GITHUB_CLIENT_SECRET ?? process.env.GITHUB_CLIENT_SCRET;
  if (!clientId || !clientSecret) return undefined;
  return { clientId, clientSecret };
}

function serialize(value: unknown): string {
  return JSON.stringify(value ?? null).replaceAll("<", "\\u003c");
}

export function oauthResponse({
  token,
  error,
  errorCode,
}: {
  token?: string;
  error?: string;
  errorCode?: string;
}): NextResponse {
  const state = error ? "error" : "success";
  const content = error
    ? { provider: PROVIDER, error, errorCode }
    : { provider: PROVIDER, token };
  const handshake = `authorizing:${PROVIDER}`;
  const message = `authorization:${PROVIDER}:${state}:${JSON.stringify(content)}`;
  const allowedHosts = getAllowedHosts();

  const html = `<!doctype html><html><body><script>
    (() => {
      const allowedHosts = ${serialize(allowedHosts)};
      const hasToken = ${serialize(Boolean(token))};
      const handshake = ${serialize(handshake)};
      const message = ${serialize(message)};

      const isTrusted = (origin) => {
        try {
          const hostname = new URL(origin).hostname;
          return (
            hostname === window.location.hostname ||
            allowedHosts.includes(hostname)
          );
        } catch {
          return false;
        }
      };

      window.addEventListener("message", ({ data, origin }) => {
        if (data !== handshake) return;
        if (hasToken && !isTrusted(origin)) return;
        window.opener?.postMessage(message, origin);
      });
      window.opener?.postMessage(handshake, "*");
    })();
  </script></body></html>`;

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html;charset=UTF-8",
      "Cache-Control": "no-store",
    },
  });
}

const ERROR_MESSAGES = {
  UNSUPPORTED_BACKEND: "Your Git backend is not supported by the authenticator.",
  UNSUPPORTED_DOMAIN: "Your domain is not allowed to use the authenticator.",
  MISCONFIGURED_CLIENT: "GitHub OAuth client ID or secret is not configured.",
  AUTH_CODE_REQUEST_FAILED:
    "Failed to receive an authorization code. Please try again later.",
  CSRF_DETECTED: "Potential CSRF attack detected. Authentication flow aborted.",
  TOKEN_REQUEST_FAILED:
    "Failed to request an access token. Please try again later.",
  MALFORMED_RESPONSE:
    "Server responded with malformed data. Please try again later.",
};

export function oauthError(code: keyof typeof ERROR_MESSAGES): NextResponse {
  return oauthResponse({ error: ERROR_MESSAGES[code], errorCode: code });
}
