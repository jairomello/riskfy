import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useLocale } from "../../shared/contexts/LocaleContext";

interface Risk {
  id_risco: number;
  nome_unidade: string;
  nome_area: string;
  nome_divisao: string;
  codigo_projeto: string;
  nome_gerente: string;
  nome_risco: string;
  situacao: string;
  prioridade: string;
  probabilidade: string;
  impacto: string;
  data_limite_resolucao: string | null;
}

interface Props {
  riscos: Risk[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  matrixFilter: { prob: string; imp: string } | null;
}

const ITEMS_PER_PAGE = 15;

const prioridadeColor: Record<string, string> = {
  "Crítica": "bg-rose-500/20 text-rose-600 dark:text-rose-400",
  "Alta": "bg-amber-500/20 text-amber-600 dark:text-amber-400",
  "Média": "bg-yellow-500/20 text-yellow-600 dark:text-yellow-300",
  "Baixa": "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
};

export function RiskTable({ riscos, selectedId, onSelect, matrixFilter }: Props) {
  const navigate = useNavigate();
  const { t } = useLocale();
  const [page, setPage] = useState(1);

  const filtered = matrixFilter
    ? riscos.filter(r => r.probabilidade === matrixFilter.prob && r.impacto === matrixFilter.imp)
    : riscos;

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const isOverdue = (r: Risk) => {
    if (!r.data_limite_resolucao || r.situacao !== "Identificado") return false;
    return new Date(r.data_limite_resolucao) < new Date();
  };

  return (
    <div className="flex-1 min-w-0">
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 text-xs uppercase">
                <th className="px-3 py-2 text-left">{t("table.unit")}</th>
                <th className="px-3 py-2 text-left">{t("table.project")}</th>
                <th className="px-3 py-2 text-left">{t("table.manager")}</th>
                <th className="px-3 py-2 text-left">{t("table.risk")}</th>
                <th className="px-3 py-2 text-left">{t("table.situation")}</th>
                <th className="px-3 py-2 text-left">{t("table.criticality")}</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map(r => (
                <tr
                  key={r.id_risco}
                  onClick={() => onSelect(r.id_risco)}
                  onDoubleClick={() => navigate(`/risco/${r.id_risco}`)}
                  className={`cursor-pointer border-t border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors ${
                    selectedId === r.id_risco ? "bg-indigo-100 dark:bg-indigo-600/20" : ""
                  } ${isOverdue(r) ? "border-l-2 border-l-rose-500" : ""}`}
                >
                  <td className="px-3 py-2 text-slate-700 dark:text-slate-300 truncate max-w-[100px]">{r.nome_unidade}</td>
                  <td className="px-3 py-2 text-slate-700 dark:text-slate-300 truncate max-w-[120px]">{r.codigo_projeto}</td>
                  <td className="px-3 py-2 text-slate-500 dark:text-slate-400 truncate max-w-[100px]">{r.nome_gerente}</td>
                  <td className="px-3 py-2 text-slate-900 dark:text-slate-200 truncate max-w-[200px]">{r.nome_risco}</td>
                  <td className="px-3 py-2 text-slate-500 dark:text-slate-400">{r.situacao}</td>
                  <td className="px-3 py-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${prioridadeColor[r.prioridade] || ""}`}>
                      {r.prioridade}
                    </span>
                  </td>
                </tr>
              ))}
              {pageItems.length === 0 && (
                <tr><td colSpan={6} className="px-3 py-8 text-center text-slate-400 dark:text-slate-500">{t("table.noRisks")}</td></tr>
              )}
            </tbody>
          </table>
        </div>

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
      </div>
    </div>
  );
}
