import assert from "node:assert/strict";
import test from "node:test";
import {
  resolveLanguagePreference,
  supportedSiteLanguages,
} from "./language-preference";

test("uses the session language first without consulting lower-priority storage", () => {
  let localRead = false;
  const language = resolveLanguagePreference(
    [
      () => "ja",
      () => {
        localRead = true;
        return "en";
      },
      () => "zh",
    ],
    supportedSiteLanguages,
    "pt-BR",
  );

  assert.equal(language, "ja");
  assert.equal(localRead, false);
});

test("falls through to cookie when local storage is unavailable", () => {
  const language = resolveLanguagePreference(
    [
      () => null,
      () => {
        throw new Error("storage blocked");
      },
      () => "zh",
    ],
    supportedSiteLanguages,
    "pt-BR",
  );

  assert.equal(language, "zh");
});

test("falls through invalid values and returns the default if no source is valid", () => {
  assert.equal(
    resolveLanguagePreference(
      [() => "fr", () => "invalid", () => null],
      supportedSiteLanguages,
      "pt-BR",
    ),
    "pt-BR",
  );
});
