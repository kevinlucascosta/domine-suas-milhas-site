import assert from "node:assert/strict";
import test from "node:test";
import { createCookiePreferenceStore } from "./cookie-preference-store";

test("returns the in-memory consent choice when localStorage reads are blocked", () => {
  const store = createCookiePreferenceStore({
    storageKey: "consent",
    languageKey: "domine-language",
    getStorage: () => ({
      getItem: () => { throw new Error("storage blocked"); },
      setItem: () => { throw new Error("storage blocked"); },
      removeItem: () => { throw new Error("storage blocked"); },
    }),
    clearLanguageCookie: () => { throw new Error("cookie blocked"); },
  });

  assert.doesNotThrow(() => store.read());
  assert.equal(store.read(), null);
});

test("saves necessary-only consent in memory despite storage and cookie failures, preserving session language", () => {
  const sessionStorage = new Map([["domine-language", "ja"]]);
  const operations: string[] = [];
  const store = createCookiePreferenceStore({
    storageKey: "consent",
    languageKey: "domine-language",
    getStorage: () => ({
      getItem: () => { throw new Error("storage blocked"); },
      setItem: () => { operations.push("set"); throw new Error("storage blocked"); },
      removeItem: () => { operations.push("remove"); throw new Error("storage blocked"); },
    }),
    clearLanguageCookie: () => { operations.push("cookie"); throw new Error("cookie blocked"); },
  });

  assert.doesNotThrow(() => store.save(false, "2026-12-18T00:00:00.000Z"));
  assert.deepEqual(store.read(), {
    necessary: true,
    preferences: false,
    updatedAt: "2026-12-18T00:00:00.000Z",
  });
  assert.equal(store.canPersist(), false);
  assert.equal(sessionStorage.get("domine-language"), "ja");
  assert.deepEqual(operations, ["set", "remove", "cookie"]);
});

test("does not enable optional preference persistence when the opt-in could not be stored", () => {
  const store = createCookiePreferenceStore({
    storageKey: "consent",
    languageKey: "domine-language",
    getStorage: () => ({
      getItem: () => { throw new Error("storage blocked"); },
      setItem: () => { throw new Error("storage blocked"); },
      removeItem: () => { throw new Error("storage blocked"); },
    }),
    clearLanguageCookie: () => undefined,
  });

  store.save(true, "2026-12-18T00:00:00.000Z");

  assert.equal(store.read()?.preferences, true);
  assert.equal(store.canPersist(), false);
});

test("allows optional preference persistence when opt-in was read from storage", () => {
  const persisted = JSON.stringify({
    necessary: true,
    preferences: true,
    updatedAt: "2026-12-18T00:00:00.000Z",
  });
  const store = createCookiePreferenceStore({
    storageKey: "consent",
    languageKey: "domine-language",
    getStorage: () => ({
      getItem: () => persisted,
      setItem: () => undefined,
      removeItem: () => undefined,
    }),
    clearLanguageCookie: () => undefined,
  });

  assert.equal(store.canPersist(), true);
});
