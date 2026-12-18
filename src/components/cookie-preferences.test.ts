import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync("src/components/cookie-preferences.tsx", "utf8");
const preferenceStore = readFileSync("src/lib/cookie-preference-store.ts", "utf8");
const layout = readFileSync("src/app/layout.tsx", "utf8");
const learningSite = readFileSync("src/components/learning-site.tsx", "utf8");
const studyReader = readFileSync("src/components/study-document-reader.tsx", "utf8");
const languagePreference = readFileSync("src/lib/language-preference.ts", "utf8");

function getInlineLanguageScript() {
  const scripts = [...layout.matchAll(/__html:\s*("(?:\\.|[^"\\])*")/g)]
    .map((match) => JSON.parse(match[1]) as string);
  return scripts.find((script) => script.includes("readLanguageStorage"));
}

test("mantém a primeira renderização igual antes de ler cookies salvos", () => {
  assert.match(source, /useSyncExternalStore/);
  assert.match(source, /function serverChoice\(\)\s*\{\s*return undefined;/);
  assert.match(source, /choice === undefined/);
  assert.doesNotMatch(source, /useState<Choice \| null>\(\(\) => readChoice\(\)\)/);
});

test("mantém uma referência estável da preferência lida", () => {
  assert.match(preferenceStore, /let cachedStoredChoice/);
  assert.match(preferenceStore, /if \(storedChoice === cachedStoredChoice\) return cachedChoice;/);
  assert.match(preferenceStore, /catch \{\s*return cachedChoice;/);
});

test("expõe uma regra única para bloquear preferências opcionais recusadas", () => {
  assert.match(source, /export function canPersistPreferences\(\)/);
  assert.match(source, /cookiePreferenceStore\.canPersist\(\)/);
  assert.match(preferenceStore, /canPersist:[\s\S]*const choice = read\(\)[\s\S]*choicePersisted && choice\?\.preferences === true/);
});

test("revogar preferências opcionais apaga o idioma persistido no dispositivo", () => {
  assert.match(source, /cookiePreferenceStore\.save\(preferences\)/);
  assert.match(preferenceStore, /if \(!preferences\)[\s\S]*removeItem\(options\.languageKey\)/);
  assert.match(preferenceStore, /clearLanguageCookie\(\)/);
  assert.doesNotMatch(preferenceStore, /sessionStorage/);
  assert.match(source, /domine-language=; Path=\/; Max-Age=0; SameSite=Lax/);
  assert.match(source, /dispatchEvent\(new Event\("domine-language-change"\)\)/);
});

test("usa a mesma precedência validada de idioma antes e depois da hidratação", () => {
  assert.match(source, /resolveLanguagePreference\([\s\S]*window\.sessionStorage[\s\S]*window\.localStorage[\s\S]*document\.cookie/);
  assert.match(learningSite, /resolveLanguagePreference\([\s\S]*sessionStorage[\s\S]*localStorage[\s\S]*document\.cookie/);
  assert.match(studyReader, /resolveLanguagePreference\([\s\S]*sessionStorage[\s\S]*localStorage[\s\S]*document\.cookie/);
  assert.match(languagePreference, /for \(const read of sources\)[\s\S]*catch \{\s*continue;/);
  assert.match(layout, /function readLanguageStorage\(name\) \{ try \{ return window\[name\]\.getItem\('domine-language'\); \} catch \{ return null; \} \}/);
  assert.match(layout, /\[readLanguageStorage\('sessionStorage'\), readLanguageStorage\('localStorage'\)/);
  assert.match(layout, /function readLanguageCookie\(\) \{ try \{[\s\S]*catch \{ return null; \} \}/);
  assert.match(layout, /const allowed = \['pt-BR', 'en', 'pt-PT', 'es', 'ja', 'zh'\]/);
});

test("o script inline mantém o idioma da sessão se localStorage lançar", () => {
  const script = getInlineLanguageScript();
  assert.ok(script, "script inline de idioma encontrado");
  const document = { cookie: "", documentElement: { lang: "pt-BR" } };
  const window = {
    sessionStorage: { getItem: () => "ja" },
    localStorage: {
      getItem: () => {
        throw new Error("localStorage indisponível");
      },
    },
  };

  runInNewContext(script, { window, document });

  assert.equal(document.documentElement.lang, "ja");
});

test("mantém a preferência de idioma durante a sessão sem consentimento opcional", () => {
  assert.match(learningSite, /sessionStorage\.getItem\("domine-language"\)/);
  assert.match(learningSite, /sessionStorage\.setItem\("domine-language", code\)/);
  assert.match(
    learningSite,
    /if \(authenticatedUser && studentProfile && hasSupabaseBrowserConfig\(\)\)/,
  );
  assert.match(studyReader, /sessionStorage\.getItem\("domine-language"\)/);
  assert.match(studyReader, /sessionStorage\.setItem\("domine-language", next\)/);
});

test("só persiste o progresso da aula depois de liberar o curso", () => {
  assert.match(
    learningSite,
    /if \(!lessonQuizLoaded \|\| courseAccessStatus !== "granted"\) return;/,
  );
});
