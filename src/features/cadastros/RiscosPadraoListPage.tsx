import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useLocale } from "../../shared/contexts/LocaleContext";

interface StandardRisk {
  id_risco_padrao: number;
  nome_risco_padrao: string;
  categoria_risco: string;
  categoria_sugerida: string;
  probabilidade: string;
  impacto: string;
  prioridade: string;
}

const ITEMS_PER_PAGE = 15;

const prioridadeColor: Record<string, string> = {
  "Crítica": "bg-rose-500/20 text-rose-600 dark:text-rose-400",
  "Alta": "bg-amber-500/20 text-amber-600 dark:text-amber-400",
  "Média": "bg-yellow-500/20 text-yellow-600 dark:text-yellow-300",
  "Baixa": "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
};

export function RiscosPadraoListPage() {
  const { t } = useLocale();
  const navigate = useNavigate();
  const [items, setItems] = useState<StandardRisk[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    fetch("/api/riscos-padrao")
      .then(r => r.json())
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return items;
    const q = search.toLowerCase();
    return items.filter(i => i.nome_risco_padrao.toLowerCase().includes(q));
  }, [items, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleDelete = async () => {
    if (!selectedId || !confirm(t("cockpit.confirmDelete"))) return;
    await fetch(`/api/riscos-padrao/${selectedId}`, { method: "DELETE" });
    setItems(prev => prev.filter(i => i.id_risco_padrao !== selectedId));
    setSelectedId(null);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">{t("sidebar.standardRisks")}</h2>

      <div className="flex items-center gap-2 mb-3">
        <input
          type="text"
          placeholder="Filtrar por nome..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-[280px]"
        />
        <div className="flex-1" />
        <button
          onClick={() => navigate("/cadastros/riscos-padrao/new")}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded transition-colors"
        >
          {t("cockpit.include")}
        </button>
        <button
          onClick={() => { if (selectedId) navigate(`/cadastros/riscos-padrao/${selectedId}`); }}
          disabled={!selectedId}
          className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-sm rounded transition-colors disabled:opacity-40"
        >
          {t("cockpit.open")}
        </button>
        <button
          onClick={handleDelete}
          disabled={!selectedId}
          className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-rose-600 hover:text-white text-slate-700 dark:text-slate-300 text-sm rounded transition-colors disabled:opacity-40"
        >
          {t("cockpit.delete")}
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 text-xs uppercase">
                <th className="px-3 py-2 text-left">{t("risk.riskName")}</th>
                <th className="px-3 py-2 text-left">{t("risk.category")}</th>
                <th className="px-3 py-2 text-left">{t("risk.probability")}</th>
                <th className="px-3 py-2 text-left">{t("risk.impact")}</th>
                <th className="px-3 py-2 text-left">{t("risk.priority")}</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map(r => (
                <tr
                  key={r.id_risco_padrao}
                  onClick={() => setSelectedId(r.id_risco_padrao)}
                  onDoubleClick={() => navigate(`/cadastros/riscos-padrao/${r.id_risco_padrao}`)}
                  className={`cursor-pointer border-t border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${selectedId === r.id_risco_padrao ? "bg-indigo-100 dark:bg-indigo-600/20" : ""}`}
                >
                  <td className="px-3 py-2 text-slate-900 dark:text-slate-200 truncate max-w-[250px]">{r.nome_risco_padrao}</td>
                  <td className="px-3 py-2 text-slate-500 dark:text-slate-400">{r.categoria_risco || r.categoria_sugerida || "-"}</td>
                  <td className="px-3 py-2 text-slate-500 dark:text-slate-400">{r.probabilidade || "-"}</td>
                  <td className="px-3 py-2 text-slate-500 dark:text-slate-400">{r.impacto || "-"}</td>
                  <td className="px-3 py-2">
                    {r.prioridade ? (
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${prioridadeColor[r.prioridade] || ""}`}>{r.prioridade}</span>
                    ) : "-"}
                  </td>
                </tr>
              ))}
              {pageItems.length === 0 && (
                <tr><td colSpan={5} className="px-3 py-8 text-center text-slate-400 dark:text-slate-500">{loading ? t("crud.loading") : t("crud.noRecords")}</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-3 py-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
            <span>{filtered.length} {t("table.risks")}</span>
            <div className="flex gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} className="px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded">{t("table.prev")}</button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-2 py-1 rounded ${currentPage === i + 1 ? "bg-indigo-600 text-white" : "hover:bg-slate-100 dark:hover:bg-slate-700"}`}
                >
                  {i + 1}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded">{t("table.next")}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}