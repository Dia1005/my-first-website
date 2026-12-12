import { lang as rootLang } from "next/root-params";
import { defaultLocale, hasLocale, type Locale } from "./config";
import { getDictionary } from "./index";

/** Current locale from the [lang] root segment (Server Components only). */
export async function getLang(): Promise<Locale> {
  const value = await rootLang();
  return hasLocale(value) ? value : defaultLocale;
}

export async function getT() {
  const lang = await getLang();
  return { lang, t: getDictionary(lang) };
}
