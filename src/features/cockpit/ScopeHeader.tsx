import { useState, useEffect } from "react";
import { useScope } from "../../shared/contexts/ScopeContext";
import { useLocale } from "../../shared/contexts/LocaleContext";

interface Option { id: number; nome: string; label?: string; }

export function ScopeHeader() {
  const { unidade, area, divisao, projeto, gerente, setUnidade, setArea, setDivisao, setProjeto, setGerente } = useScope();
  const { t } = useLocale();
  const [unidades, setUnidades] = useState<Option[]>([]);
  const [areas, setAreas] = useState<Option[]>([]);
  const [divisoes, setDivisoes] = useState<Option[]>([]);
  const [projetos, setProjetos] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/unidades").then(r => r.json()).then(setUnidades);
    fetch("/api/areas").then(r => r.json()).then(setAreas);
    fetch("/api/divisoes").then(r => r.json()).then(setDivisoes);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (unidade) params.set("unidade", unidade);
    if (area) params.set("area", area);
    if (divisao) params.set("divisao", divisao);
    fetch(`/api/projetos?${params}`).then(r => r.json()).then(setProjetos);
  }, [unidade, area, divisao]);

  const selectClass = "px-2 py-1.5 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 min-w-[140px]";

  const filteredAreas = unidade
    ? areas.filter(a => projetos.some(p => p.id_area === a.id_area))
    : areas;

  const filteredDivisoes = unidade
    ? divisoes.filter(d => projetos.some(p => p.id_divisao === d.id_divisao))
    : divisoes;

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 mb-4">
      <div className="flex items-center gap-3 flex-wrap">
        <select value={unidade} onChange={e => { setUnidade(e.target.value); setArea(""); setDivisao(""); setProjeto(""); }} className={selectClass}>
          <option value="">{t("scope.allUnits")}</option>
          {unidades.map(u => <option key={u.id_unidade} value={u.id_unidade}>{u.nome_unidade}</option>)}
        </select>

        <select value={area} onChange={e => { setArea(e.target.value); setDivisao(""); setProjeto(""); }} className={selectClass}>
          <option value="">{t("scope.allAreas")}</option>
          {filteredAreas.map(a => <option key={a.id_area} value={a.id_area}>{a.nome_area}</option>)}
        </select>

        <select value={divisao} onChange={e => { setDivisao(e.target.value); setProjeto(""); }} className={selectClass}>
          <option value="">{t("scope.allDivisions")}</option>
          {filteredDivisoes.map(d => <option key={d.id_divisao} value={d.id_divisao}>{d.nome_divisao}</option>)}
        </select>

        <select value={projeto} onChange={e => setProjeto(e.target.value)} className={selectClass}>
          <option value="">{t("scope.allProjects")}</option>
          {projetos.map((p: any) => <option key={p.id_projeto} value={p.id_projeto}>{p.codigo_projeto}</option>)}
        </select>

        <input
          type="text"
          placeholder={t("scope.filterManager")}
          value={gerente}
          onChange={e => setGerente(e.target.value)}
          className="px-2 py-1.5 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-[180px]"
        />
      </div>
    </div>
  );
}
