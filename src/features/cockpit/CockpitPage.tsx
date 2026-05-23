import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useScope } from "../../shared/contexts/ScopeContext";
import { useLocale } from "../../shared/contexts/LocaleContext";
import { ScopeHeader } from "./ScopeHeader";
import { RiskTable } from "./RiskTable";
import { RiskMatrix } from "./RiskMatrix";
import { TrendChart } from "./TrendChart";

export function CockpitPage() {
  const navigate = useNavigate();
  const { unidade, area, divisao, projeto, gerente } = useScope();
  const { t } = useLocale();
  const [riscos, setRiscos] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [matrixFilter, setMatrixFilter] = useState<{ prob: string; imp: string } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (unidade) params.set("unidade", unidade);
    if (area) params.set("area", area);
    if (divisao) params.set("divisao", divisao);
    if (projeto) params.set("projeto", projeto);
    if (gerente) params.set("gerente", gerente);
    fetch(`/api/riscos?${params}`).then(r => r.json()).then(setRiscos);
  }, [unidade, area, divisao, projeto, gerente]);

  const handleCellClick = (prob: string, imp: string) => {
    if (matrixFilter?.prob === prob && matrixFilter?.imp === imp) {
      setMatrixFilter(null);
    } else {
      setMatrixFilter({ prob, imp });
    }
  };

  return (
    <div>
      <ScopeHeader />

      <div className="flex items-center gap-2 mb-3">
        <button onClick={() => navigate("/risco/new")} className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded transition-colors">
          {t("cockpit.include")}
        </button>
        <button
          onClick={() => { if (selectedId) navigate(`/risco/${selectedId}`); }}
          disabled={!selectedId}
          className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-sm rounded transition-colors disabled:opacity-40"
        >
          {t("cockpit.open")}
        </button>
        <button
           onClick={async () => {
             if (selectedId && confirm(t("cockpit.confirmDelete"))) {
               const res = await fetch(`/api/riscos/${selectedId}`, { method: "DELETE" });
               if (!res.ok) {
                 alert("Erro ao excluir risco");
                 return;
               }
               setRiscos(prev => prev.filter(r => r.id_risco !== selectedId));
               setSelectedId(null);
             }
           }}
          disabled={!selectedId}
           className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-rose-600 hover:text-white text-slate-700 dark:text-slate-300 text-sm rounded transition-colors disabled:opacity-40"
        >
          {t("cockpit.delete")}
        </button>
        {matrixFilter && (
          <button onClick={() => setMatrixFilter(null)} className="px-3 py-1.5 bg-amber-600/20 text-amber-400 text-sm rounded">
            {t("cockpit.clearFilter")}
          </button>
        )}
      </div>

      <div className="flex gap-4">
        <RiskTable
          riscos={riscos}
          selectedId={selectedId}
          onSelect={setSelectedId}
          matrixFilter={matrixFilter}
        />

        <div className="w-[300px] flex-shrink-0">
          <RiskMatrix
            riscos={riscos}
            activeCell={matrixFilter}
            onCellClick={handleCellClick}
          />
          <TrendChart />
        </div>
      </div>
    </div>
  );
}
