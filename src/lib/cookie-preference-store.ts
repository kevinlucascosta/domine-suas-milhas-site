export type CookiePreferenceChoice = {
  necessary: true;
  preferences: boolean;
  updatedAt: string;
};

type PreferenceStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

type CookiePreferenceStoreOptions = {
  storageKey: string;
  languageKey: string;
  getStorage(): PreferenceStorage;
  clearLanguageCookie(): void;
};

export function createCookiePreferenceStore(options: CookiePreferenceStoreOptions) {
  let cachedStoredChoice: string | null | undefined;
  let cachedChoice: CookiePreferenceChoice | null = null;
  let memoryChoiceOverridesStorage = false;
  let choicePersisted = false;

  function read(): CookiePreferenceChoice | null {
    if (memoryChoiceOverridesStorage) return cachedChoice;

    let storedChoice: string | null;
    try {
      storedChoice = options.getStorage().getItem(options.storageKey);
    } catch {
      return cachedChoice;
    }

    choicePersisted = storedChoice !== null;
    if (storedChoice === cachedStoredChoice) return cachedChoice;
    cachedStoredChoice = storedChoice;
    try {
      cachedChoice = JSON.parse(storedChoice ?? "null") as CookiePreferenceChoice | null;
    } catch {
      cachedChoice = null;
    }
    return cachedChoice;
  }

  function save(preferences: boolean, updatedAt = new Date().toISOString()) {
    const next = { necessary: true as const, preferences, updatedAt };
    const serialized = JSON.stringify(next);
    cachedChoice = next;
    try {
      options.getStorage().setItem(options.storageKey, serialized);
      cachedStoredChoice = serialized;
      memoryChoiceOverridesStorage = false;
      choicePersisted = true;
    } catch {
      memoryChoiceOverridesStorage = true;
      choicePersisted = false;
    }

    if (!preferences) {
      try {
        options.getStorage().removeItem(options.languageKey);
      } catch {
        // Keep the necessary-only choice active for this tab when storage is blocked.
      }
      try {
        options.clearLanguageCookie();
      } catch {
        // Continue with the in-memory consent state when cookies are blocked.
      }
    }
    return next;
  }

  return {
    read,
    save,
    canPersist: () => {
      const choice = read();
      return choicePersisted && choice?.preferences === true;
    },
  };
}
