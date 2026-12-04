"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { LegalPage as LegalPageType } from "@/lib/legal-content";
import { getLegalPage } from "@/lib/legal-content";
import { legalTranslations, type LegalLanguage } from "@/lib/legal-translations";
import {
  localizedRouteTitle,
  localizedSiteDescription,
  localizedSiteTitle,
} from "@/lib/site-routes";

const supported: LegalLanguage[] = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"];

function readLanguage(): LegalLanguage {
  try {
    const stored = localStorage.getItem("domine-language");
    const session = sessionStorage.getItem("domine-language");
    const cookie = document.cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("domine-language="))?.split("=")[1];
    const value = stored ?? (cookie ? decodeURIComponent(cookie) : null) ?? session;
    return supported.find((language) => language === value) ?? "pt-BR";
  } catch {
    return "pt-BR";
  }
}

export function LegalPage({ slug }: { slug: LegalPageType["slug"] }) {
  const [language, setLanguage] = useState<LegalLanguage>("pt-BR");
  useEffect(() => {
    const sync = () => setLanguage(readLanguage());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("domine-language-change", sync);
    return () => { window.removeEventListener("storage", sync); window.removeEventListener("domine-language-change", sync); };
  }, []);
  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.title = `${localizedRouteTitle(`/${slug}`, language)} | ${localizedSiteTitle(language)}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", localizedSiteDescription(language));
  }, [language, slug]);
  const original = getLegalPage(slug);
  if (!original) return null;
  const content = legalTranslations[language];
  const page = language === "pt-BR" ? original : content.pages[slug];
  return <main className="legal-page"><header className="legal-header"><Link href="/" className="legal-brand">Milhas Rotadas</Link><nav aria-label={content.navigationLabel}><Link href="/privacidade">{content.links.privacidade}</Link><Link href="/cookies">{content.links.cookies}</Link><Link href="/termos">{content.links.termos}</Link><Link href="/reembolso">{content.links.reembolso}</Link><Link href="/direitos">{content.links.direitos}</Link></nav></header><article className="legal-document"><p className="legal-eyebrow">{content.eyebrow}</p><h1>{page.title}</h1><p className="legal-updated">{content.updated}: {page.updatedAt}</p>{page.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</article><footer className="legal-footer"><span>© 2026 Milhas Rotadas</span><Link href="/">{content.back}</Link></footer></main>;
}
