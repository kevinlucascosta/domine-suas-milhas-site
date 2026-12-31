import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const protectedPrefixes = [
  "/curso", "/aula", "/ferramentas", "/comparador", "/missoes",
  "/quiz", "/projeto-final", "/progresso", "/perfil", "/certificado", "/material",
];

function createNonce() {
  return crypto.randomUUID().replaceAll("-", "");
}

function createSecurityResponse(request: NextRequest) {
  const nonce = createNonce();
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-csp-nonce", nonce);
  const contentSecurityPolicy = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self' https://pay.kiwify.com.br",
    `script-src 'self' 'nonce-${nonce}'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob: https://*.supabase.co https://images.unsplash.com https://*.googleusercontent.com",
    "media-src 'self' blob:",
    "font-src 'self' https://fonts.gstatic.com",
    "connect-src 'self' https://*.supabase.co",
    "frame-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
  // Next.js reads the nonce from the incoming CSP header when it renders
  // framework and React streaming scripts. Sending it only on the response
  // leaves those inline scripts without a nonce, so the browser blocks them
  // and can leave the streamed page stuck on its empty Suspense fallback.
  requestHeaders.set("Content-Security-Policy", contentSecurityPolicy);
  const createNextResponse = () => {
    const nextResponse = NextResponse.next({ request: { headers: requestHeaders } });
    nextResponse.headers.set("Content-Security-Policy", contentSecurityPolicy);
    return nextResponse;
  };
  return { contentSecurityPolicy, createNextResponse };
}

export async function updateSession(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const needsAccess = protectedPrefixes.some((prefix) => request.nextUrl.pathname.startsWith(prefix));
  const { contentSecurityPolicy, createNextResponse } = createSecurityResponse(request);

  if (!url || !key) {
    // Development can run without a configured Supabase project. Production
    // must never turn a configuration error into access to premium routes.
    if (needsAccess && process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "access_not_configured" }, { status: 503 });
    }
    return createNextResponse();
  }

  let response = createNextResponse();
  const redirectWithSessionCookies = (destination: URL) => {
    const redirect = NextResponse.redirect(destination);
    redirect.headers.set("Content-Security-Policy", contentSecurityPolicy);
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  };
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = createNextResponse();
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: claims } = await supabase.auth.getClaims();
  if (!needsAccess) return response;

  const userId = claims?.claims.sub;
  if (!userId) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/cadastro";
    destination.searchParams.set("next", request.nextUrl.pathname);
    return redirectWithSessionCookies(destination);
  }

  const { data: entitlement } = await supabase
    .from("entitlements")
    .select("status")
    .eq("user_id", userId)
    .eq("status", "active")
    .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
    .limit(1)
    .maybeSingle();

  if (!entitlement) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/boas-vindas";
    destination.searchParams.set("status", "pending");
    return redirectWithSessionCookies(destination);
  }

  return response;
}
