"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { resolveLanguagePreference, supportedSiteLanguages } from "@/lib/language-preference";
import { createCookiePreferenceStore } from "@/lib/cookie-preference-store";

const storageKey = "milhas-cookie-preferences-v1";
const preferenceChangeEvent = "milhas:cookie-preferences-change";
type Lang = "pt-BR" | "en" | "pt-PT" | "es" | "ja" | "zh";
const cookieCopy: Record<Lang, { eyebrow: string; title: string; description: string; necessary: string; remember: string; necessaryOnly: string; save: string }> = {
  "pt-BR": { eyebrow: "SUA PRIVACIDADE", title: "Preferências de cookies", description: "Usamos cookies necessários para o funcionamento e, se você permitir, para lembrar preferências como idioma. Não ativamos publicidade ou analytics antes de uma escolha.", necessary: "Necessários para segurança e funcionamento", remember: "Lembrar preferências no dispositivo", necessaryOnly: "Apenas necessários", save: "Salvar escolhas" },
  en: { eyebrow: "YOUR PRIVACY", title: "Cookie preferences", description: "We use essential cookies to run the site and, with your permission, remember preferences such as language. We do not enable advertising or analytics before you choose.", necessary: "Required for security and operation", remember: "Remember preferences on this device", necessaryOnly: "Essential only", save: "Save choices" },
  "pt-PT": { eyebrow: "A SUA PRIVACIDADE", title: "Preferências de cookies", description: "Usamos cookies necessários para o funcionamento e, se permitir, para recordar preferências como o idioma. Não ativamos publicidade nem análise antes da sua escolha.", necessary: "Necessários para segurança e funcionamento", remember: "Recordar preferências neste dispositivo", necessaryOnly: "Apenas necessários", save: "Guardar escolhas" },
  es: { eyebrow: "TU PRIVACIDAD", title: "Preferencias de cookies", description: "Usamos cookies esenciales para el funcionamiento y, si lo permites, para recordar preferencias como el idioma. No activamos publicidad ni análisis antes de que elijas.", necessary: "Necesarias para la seguridad y el funcionamiento", remember: "Recordar preferencias en este dispositivo", necessaryOnly: "Solo necesarias", save: "Guardar elecciones" },
  ja: { eyebrow: "プライバシー", title: "Cookieの設定", description: "サイトの運営に必要なCookieを使用します。許可した場合は言語などの設定も保存します。選択前に広告やアクセス解析は有効にしません。", necessary: "安全性と運営に必要", remember: "この端末で設定を記憶する", necessaryOnly: "必要なもののみ", save: "選択を保存" },
  zh: { eyebrow: "您的隐私", title: "Cookie 偏好设置", description: "我们使用必要的 Cookie 以确保网站正常运行。经您允许后，还会记住语言等偏好。在您做出选择前，不会启用广告或分析功能。", necessary: "安全和运行所必需", remember: "在此设备上记住偏好", necessaryOnly: "仅使用必要项", save: "保存选择" },
};
function readLanguage(): Lang {
  if (typeof window === "undefined") return "pt-BR";
  return resolveLanguagePreference(
    [
      () => window.sessionStorage.getItem("domine-language"),
      () => window.localStorage.getItem("domine-language"),
      () => {
        const cookie = document.cookie
          .split(";")
          .map((part) => part.trim())
          .find((part) => part.startsWith("domine-language="));
        return cookie ? decodeURIComponent(cookie.slice("domine-language=".length)) : null;
      },
    ],
    supportedSiteLanguages,
    "pt-BR",
  );
}
function subscribeLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("domine-language-change", callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener("domine-language-change", callback); };
}
function serverLanguage(): Lang { return "pt-BR"; }
type Choice = { necessary: true; preferences: boolean; updatedAt: string };
const cookiePreferenceStore = createCookiePreferenceStore({
  storageKey,
  languageKey: "domine-language",
  getStorage: () => window.localStorage,
  clearLanguageCookie: () => {
    document.cookie = "domine-language=; Path=/; Max-Age=0; SameSite=Lax";
  },
});

function readChoice() {
  if (typeof window === "undefined") return null;
  return cookiePreferenceStore.read() as Choice | null;
}

function subscribeChoice(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(preferenceChangeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(preferenceChangeEvent, callback);
  };
}

function serverChoice() {
  return undefined;
}

export function canPersistPreferences() {
  return typeof window !== "undefined" && cookiePreferenceStore.canPersist();
}

export function CookiePreferences() {
  const language = useSyncExternalStore(subscribeLanguage, readLanguage, serverLanguage);
  const copy = cookieCopy[language];
  const choice = useSyncExternalStore(subscribeChoice, readChoice, serverChoice);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const visible = choice !== undefined && (open || !choice);
  useEffect(() => {
    const panel = panelRef.current;
    if (!visible || !panel) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const controls = () => Array.from(panel.querySelectorAll<HTMLElement>(
      'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
    )).filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0);
    const focusFirst = () => (controls()[0] ?? panel).focus({ preventScroll: true });
    const keepFocus = (event: FocusEvent) => {
      if (event.target instanceof Node && !panel.contains(event.target)) focusFirst();
    };
    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const elements = controls();
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (!first || !last) {
        event.preventDefault();
        panel.focus({ preventScroll: true });
      } else if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === panel)) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };
    focusFirst();
    document.addEventListener("focusin", keepFocus);
    document.addEventListener("keydown", handleTab, true);
    return () => {
      document.removeEventListener("focusin", keepFocus);
      document.removeEventListener("keydown", handleTab, true);
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [visible]);
  useEffect(() => { const reopen = () => setOpen(true); window.addEventListener("milhas:cookie-preferences", reopen); return () => window.removeEventListener("milhas:cookie-preferences", reopen); }, []);
  const save = (preferences: boolean) => {
    cookiePreferenceStore.save(preferences);
    window.dispatchEvent(new Event(preferenceChangeEvent));
    window.dispatchEvent(new Event("domine-language-change"));
    setOpen(false);
  };
  if (choice === undefined || (!open && choice)) return null;
  return <section ref={panelRef} tabIndex={-1} className="cookie-panel" role="dialog" aria-modal="true" aria-labelledby="cookie-preferences-title"><div><p className="small-label">{copy.eyebrow}</p><h2 id="cookie-preferences-title">{copy.title}</h2><p>{copy.description}</p><label className="cookie-option"><input type="checkbox" checked disabled /> {copy.necessary}</label><label className="cookie-option"><input type="checkbox" defaultChecked={choice?.preferences ?? false} id="cookie-preferences-toggle" /> {copy.remember}</label><div className="cookie-actions"><button type="button" className="button" onClick={() => save(false)}>{copy.necessaryOnly}</button><button type="button" className="button button-primary" onClick={() => save((document.getElementById("cookie-preferences-toggle") as HTMLInputElement | null)?.checked ?? false)}>{copy.save}</button></div></div></section>;
}

export function CookiePreferencesLink() {
  const language = useSyncExternalStore(subscribeLanguage, readLanguage, serverLanguage);
  return <button type="button" className="cookie-preferences-link" onClick={() => window.dispatchEvent(new Event("milhas:cookie-preferences"))}>{cookieCopy[language].title}</button>;
}
