import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { getSiteChromeCopy, type SiteChromeLanguage } from "./site-chrome-copy";

const languages: SiteChromeLanguage[] = ["pt-BR", "en", "pt-PT", "es", "ja", "zh"];

test("sign-in accessibility label is localized for each supported language", () => {
  assert.deepEqual(
    languages.map((language) => getSiteChromeCopy(language).signInOrCreateAccount),
    [
      "Entrar ou criar conta",
      "Sign in or create an account",
      "Iniciar sessão ou criar conta",
      "Iniciar sesión o crear una cuenta",
      "ログインまたはアカウントを作成",
      "登录或创建账号",
    ],
  );
});

test("site chrome labels are provided for all supported languages", () => {
  for (const language of languages) {
    const copy = getSiteChromeCopy(language);
    for (const value of Object.values(copy)) {
      assert.equal(typeof value, "string");
      assert.ok(value.trim().length > 0);
    }
  }
});

test("site chrome labels distinguish install, theme, and menu actions", () => {
  for (const language of languages) {
    const copy = getSiteChromeCopy(language);
    assert.notEqual(copy.lightTheme, copy.darkTheme, language);
    assert.notEqual(copy.openMenu, copy.closeMenu, language);
    assert.ok(copy.installAppShort.length <= copy.installApp.length, language);
    assert.ok(copy.signInOrCreateAccount.trim().length > 0, language);
  }
});

test("header and mobile menu consume localized chrome labels", () => {
  const component = readFileSync("src/components/learning-site.tsx", "utf8");
  assert.match(component, /getSiteChromeCopy\(language\)/);
  assert.match(component, /aria-label=\{mobileMenuOpen \? chromeCopy\.closeMenu : chromeCopy\.openMenu\}/);
  assert.match(component, /chromeCopy\.installApp/);
  assert.match(component, /theme === "dark" \? chromeCopy\.lightTheme : chromeCopy\.darkTheme/);
  assert.match(component, /aria-label=\{chromeCopy\.signInOrCreateAccount\}/);
});
