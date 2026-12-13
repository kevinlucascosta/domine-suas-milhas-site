"use client";

import Link from "next/link";
import { canPersistPreferences } from "@/components/cookie-preferences";
import { localizedSiteDescription, localizedSiteTitle } from "@/lib/site-routes";
import { allCourseLessons, courseLessonUi, courseLessons, courseMaterialReaderCopy, courseModules, foundationLesson01, getCourseLessonDescription, getCourseLessonTitle, getCourseModuleTitle } from "@/lib/course-lessons";
import { getCourseLessonObjectives } from "@/lib/course-lesson-objectives";
import { useEffect, useState } from "react";
import type { CourseLessonReadingBlock, CourseLessonReadingPage } from "@/lib/server/course-lesson-reading-types";

type Lang = "pt-BR" | "en" | "pt-PT" | "es" | "ja" | "zh";
type DocumentKey = "o-que-sao-milhas" | "programas-de-fidelidade" | NonNullable<(typeof courseLessons)[number]["materialKey"]>;

function renderReadingBlock(block: CourseLessonReadingBlock, key: string) {
  if (block.type === "paragraph") return <p key={key}>{block.text}</p>;
  if (block.type === "list") {
    return (
      <section className="study-reader-reading-list" key={key}>
        {block.title && <h3>{block.title}</h3>}
        <ul>{block.items.map((item, index) => <li key={`${key}-${index}`}>{item}</li>)}</ul>
      </section>
    );
  }

  return (
    <div className="study-reader-table-scroll" key={key} role="region" tabIndex={0} aria-label={block.caption ?? "Table"}>
      <table>
        {block.caption && <caption>{block.caption}</caption>}
        <thead><tr>{block.headers.map((header, index) => <th scope="col" key={`${key}-head-${index}`}>{header}</th>)}</tr></thead>
        <tbody>{block.rows.map((row, rowIndex) => (
          <tr key={`${key}-row-${rowIndex}`}>
            {row.map((cell, cellIndex) => cellIndex === 0
              ? <th scope="row" key={`${key}-${rowIndex}-${cellIndex}`}>{cell}</th>
              : <td key={`${key}-${rowIndex}-${cellIndex}`}>{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

const languages: { code: Lang; label: string }[] = [
  { code: "pt-BR", label: "Português (Brasil)" },
  { code: "en", label: "English" },
  { code: "pt-PT", label: "Português (Portugal)" },
  { code: "es", label: "Español" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "中文" },
];

const translatedPdfLabels: Record<Lang, string> = {
  "pt-BR": "Abrir PDF traduzido",
  en: "Open translated PDF",
  "pt-PT": "Abrir PDF traduzido",
  es: "Abrir PDF traducido",
  ja: "翻訳版PDFを開く",
  zh: "打开翻译版PDF",
};

const money: Record<Lang, (value: number) => string> = {
  "pt-BR": (value) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value),
  en: (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value * 0.18),
  "pt-PT": (value) => new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(value * 0.16),
  es: (value) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value * 0.16),
  ja: (value) => new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(value * 27),
  zh: (value) => new Intl.NumberFormat("zh-CN", { style: "currency", currency: "CNY" }).format(value * 1.3),
};

const copy: Record<Lang, Record<string, string>> = {
  "pt-BR": { material: "MATERIAL DA AULA 01", reader: "Leitura no seu idioma", original: "Abrir PDF original", back: "Voltar para a aula", welcome: "Prazer, Laryany!", intro: "Sou apaixonada por viagens e por transformar sonhos em embarques com milhas, planejamento e estratégia.", miles: "O que são milhas?", milesBody: "Milhas são a moeda dos programas de fidelidade das companhias aéreas, como GOL, Azul e LATAM.", points: "E os pontos?", pointsBody: "Pontos são recompensas de bancos ou de sites parceiros. Eles podem ser transferidos para programas de fidelidade.", thousand: "O que é milheiro?", thousandBody: "Um milheiro equivale a 1.000 milhas. Exemplo: 15 mil milhas equivalem a 15 milheiros.", prices: "Referências de valor do milheiro", programs: "Programas de fidelidade", programsBody: "São programas criados pelas companhias aéreas para recompensar clientes.", register: "Faça seu cadastro agora", registerBody: "O cadastro é gratuito. Conheça os programas e mantenha seus dados atualizados.", companies: "Programas apresentados", source: "O PDF original permanece disponível em português." },
  en: { material: "LESSON 01 MATERIAL", reader: "Read in your language", original: "Open original PDF", back: "Back to lesson", welcome: "Nice to meet you, I am Laryany!", intro: "I love travel and turning dreams into takeoffs through miles, planning and strategy.", miles: "What are miles?", milesBody: "Miles are the currency of airline loyalty programs, such as GOL, Azul and LATAM.", points: "What about points?", pointsBody: "Points are rewards from banks or partner websites. They can be transferred to loyalty programs.", thousand: "What is a thousand-mile unit?", thousandBody: "One unit equals 1,000 miles. Example: 15,000 miles equal 15 units.", prices: "Thousand-mile value references", programs: "Loyalty programs", programsBody: "These programs are created by airlines to reward customers.", register: "Register now", registerBody: "Registration is free. Get to know the programs and keep your information updated.", companies: "Programs covered", source: "The original PDF remains available in Portuguese." },
  "pt-PT": { material: "MATERIAL DA AULA 01", reader: "Leitura no seu idioma", original: "Abrir PDF original", back: "Voltar à aula", welcome: "Prazer, sou a Laryany!", intro: "Sou apaixonada por viagens e por transformar sonhos em embarques com milhas, planeamento e estratégia.", miles: "O que são milhas?", milesBody: "As milhas são a moeda dos programas de fidelização das companhias aéreas, como GOL, Azul e LATAM.", points: "E os pontos?", pointsBody: "Os pontos são recompensas de bancos ou de sites parceiros. Podem ser transferidos para programas de fidelização.", thousand: "O que é um milheiro?", thousandBody: "Um milheiro equivale a 1.000 milhas. Exemplo: 15 mil milhas equivalem a 15 milheiros.", prices: "Referências de valor do milheiro", programs: "Programas de fidelização", programsBody: "São programas criados pelas companhias aéreas para recompensar clientes.", register: "Faça o seu registo agora", registerBody: "O registo é gratuito. Conheça os programas e mantenha os seus dados atualizados.", companies: "Programas apresentados", source: "O PDF original continua disponível em português." },
  es: { material: "MATERIAL DE LA LECCIÓN 01", reader: "Lee en tu idioma", original: "Abrir PDF original", back: "Volver a la lección", welcome: "¡Mucho gusto, soy Laryany!", intro: "Me apasionan los viajes y transformar sueños en despegues con millas, planificación y estrategia.", miles: "¿Qué son las millas?", milesBody: "Las millas son la moneda de los programas de fidelidad de las aerolíneas, como GOL, Azul y LATAM.", points: "¿Y los puntos?", pointsBody: "Los puntos son recompensas de bancos o sitios asociados. Pueden transferirse a programas de fidelidad.", thousand: "¿Qué es un millar?", thousandBody: "Un millar equivale a 1.000 millas. Ejemplo: 15.000 millas equivalen a 15 millares.", prices: "Referencias de valor por millar", programs: "Programas de fidelidad", programsBody: "Son programas creados por las aerolíneas para recompensar a sus clientes.", register: "Regístrate ahora", registerBody: "El registro es gratuito. Conoce los programas y mantén tus datos actualizados.", companies: "Programas presentados", source: "El PDF original sigue disponible en portugués." },
  ja: { material: "レッスン01の教材", reader: "選択した言語で読む", original: "原文PDFを開く", back: "レッスンに戻る", welcome: "はじめまして、ラリアニーです！", intro: "旅行が大好きで、マイル・計画・戦略によって夢を出発へ変えるお手伝いをしています。", miles: "マイルとは？", milesBody: "マイルは、GOL、Azul、LATAMなど航空会社のロイヤルティプログラムで使われる通貨です。", points: "ポイントとは？", pointsBody: "ポイントは銀行や提携サイトからの特典です。ロイヤルティプログラムへ移行できます。", thousand: "ミルヘイロとは？", thousandBody: "1ミルヘイロは1,000マイルです。例：15,000マイルは15ミルヘイロです。", prices: "1ミルヘイロの参考価格", programs: "ロイヤルティプログラム", programsBody: "航空会社が顧客に特典を提供するために作ったプログラムです。", register: "今すぐ登録", registerBody: "登録は無料です。プログラムを知り、情報を最新に保ちましょう。", companies: "紹介されているプログラム", source: "原文PDFはポルトガル語で利用できます。" },
  zh: { material: "第01课学习材料", reader: "以所选语言阅读", original: "打开原始PDF", back: "返回课程", welcome: "很高兴认识你，我是Laryany！", intro: "我热爱旅行，并通过里程、规划和策略把梦想变成启程。", miles: "什么是里程？", milesBody: "里程是航空公司忠诚度计划中的货币，例如GOL、Azul和LATAM。", points: "什么是积分？", pointsBody: "积分是银行或合作网站提供的奖励，可以转入忠诚度计划。", thousand: "什么是千里程单位？", thousandBody: "一个千里程单位等于1,000里程。例如：15,000里程等于15个千里程单位。", prices: "每千里程价值参考", programs: "忠诚度计划", programsBody: "这些计划由航空公司创建，用于奖励客户。", register: "立即注册", registerBody: "注册免费。了解这些计划并保持资料更新。", companies: "材料中的计划", source: "原始PDF仍提供葡萄牙语版本。" },
};

function readStoredLanguage(): Lang {
  try {
    const localValue = window.localStorage.getItem("domine-language");
    const sessionValue = window.sessionStorage.getItem("domine-language");
    const cookieValue = document.cookie
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith("domine-language="))
      ?.split("=")[1];
    // A selection made during the current session must win over stale
    // consent-gated local storage or cookie values.
    const saved = sessionValue ?? localValue ?? cookieValue;
    return languages.some((item) => item.code === saved)
      ? (saved as Lang)
      : "pt-BR";
  } catch {
    return "pt-BR";
  }
}

function persistLanguage(next: Lang) {
  try {
    window.sessionStorage.setItem("domine-language", next);
    if (!canPersistPreferences()) {
      window.dispatchEvent(new Event("domine-language-change"));
      return;
    }
    window.localStorage.setItem("domine-language", next);
    document.cookie = `domine-language=${encodeURIComponent(next)}; Path=/; Max-Age=31536000; SameSite=Lax`;
    window.dispatchEvent(new Event("domine-language-change"));
  } catch {
    // The reader remains usable when browser storage is unavailable.
  }
}

export default function StudyDocumentReader({ documentKey }: { documentKey: DocumentKey }) {
  const [language, setLanguage] = useState<Lang>("pt-BR");
  const [languageReady, setLanguageReady] = useState(false);
  const [readingPages, setReadingPages] = useState<readonly CourseLessonReadingPage[]>([]);
  const [readingStatus, setReadingStatus] = useState<"idle" | "loading" | "loaded" | "error" | "unauthorized" | "forbidden">("idle");
  const [readingRetry, setReadingRetry] = useState(0);
  useEffect(() => {
    const syncLanguage = () => {
      setLanguage(readStoredLanguage());
      setLanguageReady(true);
    };
    syncLanguage();
    window.addEventListener("storage", syncLanguage);
    window.addEventListener("domine-language-change", syncLanguage);
    return () => {
      window.removeEventListener("storage", syncLanguage);
      window.removeEventListener("domine-language-change", syncLanguage);
    };
  }, []);
  const t = copy[language];
  const lessonUi = courseLessonUi[language] ?? courseLessonUi["pt-BR"];
  const isMiles = documentKey === "o-que-sao-milhas";
  const isPrograms = documentKey === "programas-de-fidelidade";
  const catalogLesson = courseLessons.find((lesson) => lesson.materialKey === documentKey);
  const catalogLessonId = catalogLesson?.id;
  useEffect(() => {
    if (!catalogLessonId || !languageReady) return;
    const controller = new AbortController();
    setReadingStatus("loading");
    setReadingPages([]);
    void fetch(`/api/course-lessons/${encodeURIComponent(catalogLessonId)}/reading?language=${encodeURIComponent(language)}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 401) throw new Error("reading_unauthorized");
        if (response.status === 403) throw new Error("reading_forbidden");
        if (!response.ok) throw new Error("reading_unavailable");
        return response.json() as Promise<{ pages?: CourseLessonReadingPage[] }>;
      })
      .then((result) => {
        if (!Array.isArray(result.pages) || result.pages.length === 0) throw new Error("reading_unavailable");
        setReadingPages(result.pages);
        setReadingStatus("loaded");
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        if (error instanceof Error && error.message === "reading_unauthorized") {
          setReadingStatus("unauthorized");
        } else if (error instanceof Error && error.message === "reading_forbidden") {
          setReadingStatus("forbidden");
        } else {
          setReadingStatus("error");
        }
      });
    return () => controller.abort();
  }, [catalogLessonId, language, languageReady, readingRetry]);
  const currentCourseLessonId = catalogLesson?.id ?? foundationLesson01.id;
  const currentCourseLessonIndex = allCourseLessons.findIndex((lesson) => lesson.id === currentCourseLessonId);
  const nextCourseLesson = currentCourseLessonIndex >= 0 ? allCourseLessons[currentCourseLessonIndex + 1] : undefined;
  const pdfSequence = ["o-que-sao-milhas", "programas-de-fidelidade", ...courseLessons.map((lesson) => lesson.materialKey)].filter((key): key is string => Boolean(key));
  const currentPdfIndex = pdfSequence.indexOf(documentKey);
  const previousPdf = currentPdfIndex > 0 ? pdfSequence[currentPdfIndex - 1] : undefined;
  const nextPdf = currentPdfIndex >= 0 ? pdfSequence[currentPdfIndex + 1] : undefined;
  const originalPdf = `/api/material/${documentKey}`;
  const translatedPdf = catalogLesson && language !== "pt-BR"
    ? `${originalPdf}?language=${encodeURIComponent(language)}`
    : undefined;
  const title = isMiles ? t.miles : isPrograms ? t.programs : catalogLesson ? getCourseLessonTitle(catalogLesson.id, catalogLesson.title, language) : documentKey;
  const materialLabel = catalogLesson
    ? `${lessonUi.materialLabel} ${String(catalogLesson.number).padStart(2, "0")}`
    : t.material;
  useEffect(() => {
    if (!languageReady) return;
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.title = `${title} | ${localizedSiteTitle(language)}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", localizedSiteDescription(language));
  }, [language, languageReady, title]);
  const priceRows = [["GOL", 13, 15], ["Azul", 14, 18], ["LATAM", 22, 25], ["Iberia, British e Qatar", 0, 55], ["TAP", 0, 35]];

  if (!languageReady) {
    return <main className="study-reader study-reader-loading" aria-busy="true"><div className="study-reader-loading-panel" aria-hidden="true" /></main>;
  }

  return (
    <main className="study-reader">
      <header className="study-reader-header">
        <Link href={catalogLesson ? `/aula?module=${encodeURIComponent(catalogLesson.moduleId)}&lesson=${encodeURIComponent(catalogLesson.id)}` : "/aula"} className="study-reader-back">← {t.back}</Link>
        <label>{t.reader}<select value={language} onChange={(event) => { const next = event.target.value as Lang; setLanguage(next); persistLanguage(next); }} aria-label={t.reader}>{languages.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}</select></label>
      </header>
      <article className="study-reader-paper">
        {catalogLesson ? <>
          <header className="study-reader-cover">
            <span>{lessonUi.moduleLabel} {courseModules.find((module) => module.id === catalogLesson.moduleId)?.number} · {getCourseModuleTitle(catalogLesson.moduleId, language)} · {lessonUi.lessonLabel} {String(catalogLesson.number).padStart(2, "0")}</span>
            <h1>{title}</h1>
            <p>{getCourseLessonDescription(catalogLesson.id, language)}</p>
          </header>
          <section className="study-reader-objectives" aria-labelledby="study-reader-objectives-title">
            <h2 id="study-reader-objectives-title">{lessonUi.objectivesLabel}</h2>
            <ol>{getCourseLessonObjectives(catalogLesson.id, language).map((objective) => <li key={objective}>{objective}</li>)}</ol>
          </section>
          <section className="study-reader-translated-content" aria-labelledby="study-reader-translated-title">
            <h2 id="study-reader-translated-title">{courseMaterialReaderCopy[language].readingTitle}</h2>
            <aside className="study-reader-caution">{courseMaterialReaderCopy[language].verifyCurrentTerms}</aside>
            {readingStatus === "loading" && <p role="status">{courseMaterialReaderCopy[language].readingLoading}</p>}
            {(readingStatus === "error" || readingStatus === "unauthorized" || readingStatus === "forbidden") && <div role="alert">
              <p>{readingStatus === "unauthorized" ? courseMaterialReaderCopy[language].readingSessionExpired : readingStatus === "forbidden" ? courseMaterialReaderCopy[language].readingAccessRequired : courseMaterialReaderCopy[language].readingError}</p>
              {readingStatus === "unauthorized" && <Link href={`/cadastro?next=${encodeURIComponent(`/material/${documentKey}`)}`}>{courseMaterialReaderCopy[language].readingSignIn}</Link>}
              {readingStatus === "forbidden" && <Link href="/boas-vindas?status=pending">{courseMaterialReaderCopy[language].readingAccessLink}</Link>}
              <button type="button" onClick={() => setReadingRetry((attempt) => attempt + 1)}>{courseMaterialReaderCopy[language].readingRetry}</button>
            </div>}
            {readingStatus === "loaded" && readingPages.map((page) => (
              <section className="study-reader-translated-page" key={page.sourcePage}>
                <span className="study-reader-source-page">{courseMaterialReaderCopy[language].readingPage} {page.sourcePage}</span>
                <h3>{page.title}</h3>
                {page.blocks.map((block, index) => renderReadingBlock(block, `${page.sourcePage}-${index}`))}
              </section>
            ))}
          </section>
        </> : <><span>{materialLabel}</span><h1>{title}</h1></>}
        {isMiles ? <>
          <h2>{t.welcome}</h2><p>{t.intro}</p>
          <section><h2>{t.miles}</h2><p>{t.milesBody}</p></section>
          <section><h2>{t.points}</h2><p>{t.pointsBody}</p></section>
          <section><h2>{t.thousand}</h2><p>{t.thousandBody}</p></section>
          <section><h2>{t.prices}</h2><div className="study-price-grid">{priceRows.map(([name, min, max]) => <div key={String(name)}><b>{name}</b><span>{min ? `${money[language](Number(min))} – ` : ""}{money[language](Number(max))}</span></div>)}</div></section>
        </> : isPrograms ? <>
          <p>{t.programsBody}</p>
          <section><h2>{t.companies}</h2><div className="study-programs"><b>Smiles — GOL</b><b>TudoAzul — Azul</b><b>LATAM Pass — LATAM</b><b>Iberia Plus — Iberia</b><b>Qatar Airways — Qatar</b></div></section>
          <section><h2>{t.register}</h2><p>{t.registerBody}</p></section>
        </> : null}
        <footer>
          <p>{catalogLesson ? courseMaterialReaderCopy[language].originalNote : t.source}</p>
          <a href={originalPdf} target="_blank" rel="noreferrer">{t.original} ↗</a>
          {translatedPdf && <a href={translatedPdf} target="_blank" rel="noreferrer">{translatedPdfLabels[language]} ↗</a>}
          <nav className="study-reader-footer-nav" aria-label={t.reader}>
            {previousPdf && <Link href={`/material/${encodeURIComponent(previousPdf)}`}>{lessonUi.previousPdf}</Link>}
            {nextPdf && <Link href={`/material/${encodeURIComponent(nextPdf)}`}>{lessonUi.nextPdf}</Link>}
            {nextCourseLesson && <Link href={`/aula?module=${encodeURIComponent(nextCourseLesson.moduleId)}&lesson=${encodeURIComponent(nextCourseLesson.id)}`}>{lessonUi.nextLesson}: {getCourseLessonTitle(nextCourseLesson.id, nextCourseLesson.title, language)}</Link>}
          </nav>
        </footer>
      </article>
    </main>
  );
}
