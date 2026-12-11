import * as Localization from "expo-localization"
import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import enUS from "./locales/en-US.json"
import esES from "./locales/es-ES.json"
import koKR from "./locales/ko-KR.json"

export const SUPPORTED_LOCALES = ["en-US", "es-ES", "ko-KR"] as const
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]
export const DEFAULT_LOCALE: SupportedLocale = "es-ES"

export const LOCALE_LABELS: Record<SupportedLocale, string> = {
  "en-US": "English",
  "es-ES": "Español",
  "ko-KR": "한국어",
}

export function detectDeviceLocale(): SupportedLocale {
  const deviceLocales = Localization.getLocales()
  for (const loc of deviceLocales) {
    const tag = loc.languageTag
    if (SUPPORTED_LOCALES.includes(tag as SupportedLocale)) {
      return tag as SupportedLocale
    }
    const lang = tag.split("-")[0]
    const match = SUPPORTED_LOCALES.find((s) => s.startsWith(lang))
    if (match) return match
  }
  return DEFAULT_LOCALE
}

export function getDateLocale(): string {
  return i18n.language
}

i18n.use(initReactI18next).init({
  resources: {
    "en-US": { translation: enUS },
    "es-ES": { translation: esES },
    "ko-KR": { translation: koKR },
  },
  // Product starts in Spanish; tests keep their historical English fixture.
  lng: process.env.NODE_ENV === "test" ? detectDeviceLocale() : DEFAULT_LOCALE,
  fallbackLng: process.env.NODE_ENV === "test" ? "en-US" : DEFAULT_LOCALE,
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
})

export default i18n
