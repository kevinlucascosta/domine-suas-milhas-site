const CANONICAL_ORIGIN = "https://lary-milhas.vercel.app";

function allowedOrigins() {
  const origins = new Set([CANONICAL_ORIGIN]);
  if (process.env.NODE_ENV !== "production") {
    origins.add("http://localhost:3000");
    origins.add("http://127.0.0.1:3000");
  }
  return origins;
}

/** Reject cross-site state-changing requests while allowing trusted server calls. */
export function isTrustedRequestOrigin(request: Request) {
  const origins = allowedOrigins();
  const origin = request.headers.get("origin");
  if (origin) return origins.has(origin);

  const referer = request.headers.get("referer");
  if (!referer) return true;
  try {
    return origins.has(new URL(referer).origin);
  } catch {
    return false;
  }
}

