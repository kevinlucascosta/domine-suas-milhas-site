export const supportedSiteLanguages = [
  "pt-BR",
  "en",
  "pt-PT",
  "es",
  "ja",
  "zh",
] as const;

export type SupportedSiteLanguage = (typeof supportedSiteLanguages)[number];

/** Resolve preferences in order while allowing individual storage sources to be unavailable. */
export function resolveLanguagePreference<T extends string>(
  sources: readonly (() => string | null)[],
  supported: readonly T[],
  fallback: T,
): T {
  for (const read of sources) {
    let value: string | null;
    try {
      value = read();
    } catch {
      continue;
    }

    const match = supported.find((language) => language === value);
    if (match) return match;
  }

  return fallback;
}
