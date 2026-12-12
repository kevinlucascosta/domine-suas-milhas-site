import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import "./globals.css";
import "./site.css";

// Static metadata defaults to pt-BR; the selected browser language is applied
// to the document title on the client after the saved preference is restored.
export const metadata: Metadata = {
  title: "Milhas Rotadas — Domine suas Milhas",
  description: "Milhas Rotadas — Domine suas Milhas: aulas, ferramentas e uma jornada de aprendizagem do básico ao avançado.",
  icons: {
    icon: "/milhas-rotadas-logo.png",
    apple: "/milhas-rotadas-logo.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Milhas Rotadas",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-csp-nonce") ?? undefined;
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html:
              "try { if (localStorage.getItem('domine-theme') === 'dark') document.documentElement.dataset.theme = 'dark'; } catch {}",
          }}
        />
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html:
              "try { const cookie = document.cookie.split(';').map(function(part) { return part.trim(); }).find(function(part) { return part.indexOf('domine-language=') === 0; }); const saved = localStorage.getItem('domine-language') || (cookie ? decodeURIComponent(cookie.split('=')[1]) : null) || sessionStorage.getItem('domine-language') || 'pt-BR'; if (saved) document.documentElement.lang = saved === 'zh' ? 'zh-CN' : saved; } catch {}",
          }}
        />
        <meta
          name="google-site-verification"
          content="RgqYbCKDkH_yMOB8h9sw4Pkm85u0Q-NdJ-bjTzJ6tJk"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
