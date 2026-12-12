/**
 * Destinations offered in the country selector. Shipping methods are filtered
 * per country by the shipping service, so listing a country here does not
 * promise delivery to it. Adjust once delivery destinations are confirmed.
 */
export const countryCodes = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT",
  "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "CH", "GB", "UA", "US", "CA", "AU",
] as const;

/** Country names in the visitor's language, sorted for that language. */
export function countriesFor(locale: string): { code: string; name: string }[] {
  const names = new Intl.DisplayNames([locale], { type: "region" });
  return countryCodes
    .map((code) => ({ code, name: names.of(code) ?? code }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
}
