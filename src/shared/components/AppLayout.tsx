import { useState, useRef, useEffect, type ReactNode } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { useLocale } from "../contexts/LocaleContext";
import { ScopeProvider } from "../contexts/ScopeContext";
import { Sidebar } from "./Sidebar";

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

const LOCALE_LABELS: Record<string, string> = { pt: "PT", en: "EN", es: "ES" };
const LOCALE_NAMES: Record<string, string> = { pt: "Português", en: "English", es: "Español" };

export function AppLayout({ children }: { children: ReactNode }) {
  const { logout } = useAuth();
  const { dark, toggle } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const [localeOpen, setLocaleOpen] = useState(false);
  const localeRef = useRef<HTMLDivElement>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    return localStorage.getItem("riskfy_sidebar_collapsed") === "true";
  });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (localeRef.current && !localeRef.current.contains(e.target as Node)) {
        setLocaleOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("riskfy_sidebar_collapsed", String(next));
      return next;
    });
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      <div
        className={`flex-1 flex flex-col transition-all duration-200 ${
          sidebarCollapsed ? "ml-16" : "ml-56"
        }`}
      >
        <header className="h-12 border-b border-slate-200 dark:border-slate-700 px-4 flex items-center justify-end gap-2 bg-white dark:bg-slate-800 flex-shrink-0">
          <div ref={localeRef} className="relative">
            <button
              onClick={() => setLocaleOpen(!localeOpen)}
              title={LOCALE_NAMES[locale]}
              className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 text-xs font-medium transition-colors"
            >
              <GlobeIcon />
              <span>{LOCALE_LABELS[locale]}</span>
            </button>
            {localeOpen && (
              <div className="absolute right-0 mt-1 w-32 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md shadow-lg py-1 z-50">
                {(["pt", "en", "es"] as const).map(l => (
                  <button
                    key={l}
                    onClick={() => { setLocale(l); setLocaleOpen(false); }}
                    className={`w-full text-left px-3 py-1.5 text-sm transition-colors ${locale === l ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium" : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600"}`}
                  >
                    {LOCALE_NAMES[l]}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={toggle}
            title={dark ? t("header.lightMode") : t("header.darkMode")}
            className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            onClick={logout}
            title={t("header.logout")}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md hover:bg-rose-50 dark:hover:bg-rose-900/30 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
          >
            <LogoutIcon />
            {t("header.logout")}
          </button>
        </header>
        <main className="p-4 flex-1">
          <ScopeProvider>{children}</ScopeProvider>
        </main>
      </div>
    </div>
  );
}
