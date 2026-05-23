import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { pt } from "../../i18n/pt";
import { en } from "../../i18n/en";
import { es } from "../../i18n/es";

type Locale = "pt" | "en" | "es";

const translations: Record<Locale, Record<string, any>> = { pt, en, es };
const SUPPORTED: Locale[] = ["pt", "en", "es"];

interface LocaleContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

function detectLocale(): Locale {
  const saved = localStorage.getItem("riskfy_locale") as Locale | null;
  if (saved && SUPPORTED.includes(saved)) return saved;
  const browser = (navigator.language || "pt").slice(0, 2) as Locale;
  if (SUPPORTED.includes(browser)) return browser;
  return "pt";
}

function resolve(obj: Record<string, any>, path: string): string {
  const keys = path.split(".");
  let current: any = obj;
  for (const k of keys) {
    if (current == null || typeof current !== "object") return path;
    current = current[k];
  }
  return typeof current === "string" ? current : path;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  useEffect(() => {
    localStorage.setItem("riskfy_locale", locale);
  }, [locale]);

  const setLocale = (l: Locale) => setLocaleState(l);

  const t = (key: string): string => {
    return resolve(translations[locale], key);
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}