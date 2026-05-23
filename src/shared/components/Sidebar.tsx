import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLocale } from "../contexts/LocaleContext";

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

const NAV_ITEMS = [
  { to: "/", labelKey: "sidebar.cockpit", icon: HomeIcon, matchPath: "/" },
  { to: "/risco/new", labelKey: "sidebar.risks", icon: AlertIcon, matchPath: "/risco" },
];

const CADASTRO_KEYS = [
  { to: "/cadastros/projetos", labelKey: "sidebar.projects" },
  { to: "/cadastros/unidades", labelKey: "sidebar.units" },
  { to: "/cadastros/areas", labelKey: "sidebar.areas" },
  { to: "/cadastros/divisoes", labelKey: "sidebar.divisions" },
  { to: "/cadastros/gerentes", labelKey: "sidebar.managers" },
  { to: "/cadastros/situacoes", labelKey: "sidebar.situations" },
  { to: "/cadastros/analises", labelKey: "sidebar.analysis" },
  { to: "/cadastros/estrategias", labelKey: "sidebar.strategy" },
  { to: "/cadastros/escopos", labelKey: "sidebar.scope" },
  { to: "/cadastros/fontes", labelKey: "sidebar.source" },
  { to: "/cadastros/categorias", labelKey: "sidebar.category" },
  { to: "/cadastros/riscos-padrao", labelKey: "sidebar.standardRisks" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();
  const { t } = useLocale();
  const [cadastrosOpen, setCadastrosOpen] = useState(() => {
    return localStorage.getItem("riskfy_cadastros_open") === "true";
  });

  const toggleCadastros = () => {
    setCadastrosOpen(prev => {
      const next = !prev;
      localStorage.setItem("riskfy_cadastros_open", String(next));
      return next;
    });
  };

  const isActive = (matchPath: string) => {
    if (matchPath === "/") return location.pathname === "/";
    return location.pathname.startsWith(matchPath);
  };

  const isCadastrosActive = location.pathname.startsWith("/cadastros");

  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-slate-100 dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col z-30 transition-all duration-200 ${
        collapsed ? "w-16" : "w-56"
      }`}
    >
      <div className={`flex items-center px-3 h-14 border-b border-slate-200 dark:border-slate-700 ${collapsed ? "justify-center" : "gap-3"}`}>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-bold text-indigo-500">Riskfy</h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">Gestão de Riscos PMI</p>
          </div>
        )}
        {collapsed && (
          <span className="text-base font-bold text-indigo-500">R</span>
        )}
        <button
          onClick={onToggle}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors flex-shrink-0"
          title={collapsed ? "Expandir menu" : "Recolher menu"}
        >
          {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </button>
      </div>

      <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.matchPath);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center rounded-md transition-colors text-sm ${
                collapsed ? "justify-center px-2 py-2" : "gap-3 px-3 py-2"
              } ${
                active
                  ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700/50"
              }`}
              title={collapsed ? t(item.labelKey) : undefined}
            >
              <item.icon />
              {!collapsed && <span>{t(item.labelKey)}</span>}
            </Link>
          );
        })}

        <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={toggleCadastros}
            className={`w-full flex items-center rounded-md transition-colors text-sm ${
              collapsed ? "justify-center px-2 py-2" : "gap-3 px-3 py-2"
            } text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700/50`}
            title={collapsed ? t("sidebar.registry") : undefined}
          >
            <ListIcon />
            {!collapsed && (
              <>
                <span className={`flex-1 text-left ${isCadastrosActive ? "text-indigo-600 dark:text-indigo-400 font-medium" : ""}`}>{t("sidebar.registry")}</span>
                <span className={`transition-transform ${cadastrosOpen ? "" : "-rotate-90"}`}><ChevronDownIcon /></span>
              </>
            )}
          </button>
          {!collapsed && cadastrosOpen && (
            <div className="mt-1 space-y-0.5 ml-4 border-l border-slate-200 dark:border-slate-700">
              {CADASTRO_KEYS.map(item => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`block rounded-md transition-colors text-sm py-1.5 pl-3 ${
                      active
                        ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium"
                        : "text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700/50"
                    }`}
                  >
                    {t(item.labelKey)}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}