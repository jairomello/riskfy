import { useState, useEffect, type FormEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useLocale } from "../../shared/contexts/LocaleContext";

const ESCOPOS = ["Projeto", "Produto", "Processo", "Organização"];
const FONTES = ["Planejamento", "Fornecedor", "Técnico", "Requisitos", "Infraestrutura"];
const CATEGORIAS = ["Orçamento", "Escopo", "Cronograma", "Qualidade"];
const PROBABILIDADES = ["Muito Baixa", "Baixa", "Média", "Alta", "Muito Alta"];
const IMPACTOS = ["Muito Baixo", "Baixo", "Médio", "Alto", "Muito Alto"];
const PRIORIDADES = ["Baixa", "Média", "Alta", "Crítica"];
const ESTRATEGIAS = ["Mitigar", "Evitar", "Transferir", "Aceitar", "Explorar", "Compartilhar", "Melhorar"];

const DEFAULT_FORM = {
  nome_risco_padrao: "", descricao_base: "", categoria_sugerida: "",
  descricao_risco: "", contexto_motivo: "", consequencias_internas: "", consequencias_cliente: "",
  escopo_afetado: "Projeto", fonte_risco: "Planejamento", categoria_risco: "Escopo",
  probabilidade: "Média", impacto: "Médio", prioridade: "Média",
  estrategia_tratamento: "Mitigar", esforco_estimado: 0, custo_estimado: 0, gatilhos: "",
};

const probMap: Record<string, number> = { "Muito Baixa": 1, "Baixa": 2, "Média": 3, "Alta": 4, "Muito Alta": 5 };
const impMap: Record<string, number> = { "Muito Baixo": 1, "Baixo": 2, "Médio": 3, "Alto": 4, "Muito Alto": 5 };

function calcPrioridade(prob: string, imp: string): string {
  const p = probMap[prob] || 3;
  const i = impMap[imp] || 3;
  const score = p * i;
  if (score >= 16) return "Crítica";
  if (score >= 9) return "Alta";
  if (score >= 4) return "Média";
  return "Baixa";
}

export function RiscosPadraoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLocale();
  const isNew = id === "new";
  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ ...DEFAULT_FORM });

  useEffect(() => {
    if (!isNew && id) {
      setLoading(true);
      fetch(`/api/riscos-padrao/${id}`)
        .then(r => {
          if (!r.ok) throw new Error("Not found");
          return r.json();
        })
        .then(data => {
          setForm({
            nome_risco_padrao: data.nome_risco_padrao || "",
            descricao_base: data.descricao_base || "",
            categoria_sugerida: data.categoria_sugerida || "",
            descricao_risco: data.descricao_risco || "",
            contexto_motivo: data.contexto_motivo || "",
            consequencias_internas: data.consequencias_internas || "",
            consequencias_cliente: data.consequencias_cliente || "",
            escopo_afetado: data.escopo_afetado || "Projeto",
            fonte_risco: data.fonte_risco || "Planejamento",
            categoria_risco: data.categoria_risco || "Escopo",
            probabilidade: data.probabilidade || "Média",
            impacto: data.impacto || "Médio",
            prioridade: data.prioridade || "Média",
            estrategia_tratamento: data.estrategia_tratamento || "Mitigar",
            esforco_estimado: data.esforco_estimado || 0,
            custo_estimado: data.custo_estimado || 0,
            gatilhos: data.gatilhos || "",
          });
        })
        .catch(() => setError(t("crud.errorLoad")))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [id, isNew]);

  useEffect(() => {
    const calc = calcPrioridade(form.probabilidade, form.impacto);
    setForm(f => ({ ...f, prioridade: calc }));
  }, [form.probabilidade, form.impacto]);

  const update = (field: string, value: any) => setForm(f => ({ ...f, [field]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.nome_risco_padrao.trim()) { setError(t("risk.validation.requiredName")); return; }

    const payload = { ...form, esforco_estimado: Number(form.esforco_estimado) || 0, custo_estimado: Number(form.custo_estimado) || 0 };

    try {
      const res = await fetch(isNew ? "/api/riscos-padrao" : `/api/riscos-padrao/${id}`, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || t("crud.errorSave"));
        return;
      }
      navigate("/cadastros/riscos-padrao");
    } catch { setError(t("crud.errorConnection")); }
  };

  const handleDelete = async () => {
    if (!confirm(t("risk.confirmDelete")) || !id) return;
    try {
      await fetch(`/api/riscos-padrao/${id}`, { method: "DELETE" });
      navigate("/cadastros/riscos-padrao");
    } catch { setError(t("risk.errorDelete")); }
  };

  const labelClass = "block text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5";
  const inputClass = "w-full px-2 py-1.5 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500";
  const selectClass = inputClass;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => navigate("/cadastros/riscos-padrao")} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">{t("risk.back")}</button>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {isNew ? t("risk.new") : `${t("risk.riskId")}${id}`}
        </h2>
      </div>

      {loading ? (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-8 text-center text-slate-400 dark:text-slate-500 text-sm">{t("crud.loading")}</div>
      ) : error && !form.nome_risco_padrao ? (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-8 text-center text-rose-400 text-sm">{error}</div>
      ) : (
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-4">
        <div>
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.identification")}</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>{t("risk.riskName")} *</label>
              <input type="text" value={form.nome_risco_padrao} onChange={e => update("nome_risco_padrao", e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{t("risk.category")} (sugerida)</label>
              <select value={form.categoria_sugerida} onChange={e => update("categoria_sugerida", e.target.value)} className={selectClass}>
                <option value="">{t("risk.none")}</option>
                {CATEGORIAS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.descriptionBlock")}</h3>
          <div className="space-y-3">
            <div>
              <label className={labelClass}>Descrição Base</label>
              <textarea rows={2} value={form.descricao_base} onChange={e => update("descricao_base", e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{t("risk.riskDescription")}</label>
              <textarea rows={2} value={form.descricao_risco} onChange={e => update("descricao_risco", e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>{t("risk.context")}</label>
              <textarea rows={2} value={form.contexto_motivo} onChange={e => update("contexto_motivo", e.target.value)} className={inputClass} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>{t("risk.internalConsequences")}</label>
                <textarea rows={2} value={form.consequencias_internas} onChange={e => update("consequencias_internas", e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>{t("risk.clientConsequences")}</label>
                <textarea rows={2} value={form.consequencias_cliente} onChange={e => update("consequencias_cliente", e.target.value)} className={inputClass} />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.metrics")}</h3>
          <div className="grid grid-cols-5 gap-3">
            <div>
              <label className={labelClass}>{t("risk.affectedScope")}</label>
              <select value={form.escopo_afetado} onChange={e => update("escopo_afetado", e.target.value)} className={selectClass}>
                {ESCOPOS.map(e => <option key={e}>{e}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.source")}</label>
              <select value={form.fonte_risco} onChange={e => update("fonte_risco", e.target.value)} className={selectClass}>
                {FONTES.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.category")}</label>
              <select value={form.categoria_risco} onChange={e => update("categoria_risco", e.target.value)} className={selectClass}>
                {CATEGORIAS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.probability")}</label>
              <select value={form.probabilidade} onChange={e => update("probabilidade", e.target.value)} className={selectClass}>
                {PROBABILIDADES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.impact")}</label>
              <select value={form.impacto} onChange={e => update("impacto", e.target.value)} className={selectClass}>
                {IMPACTOS.map(i => <option key={i}>{i}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3 mt-3">
            <div><label className={labelClass}>{t("risk.priority")}</label>
              <select value={form.prioridade} onChange={e => update("prioridade", e.target.value)} className={selectClass}>
                {PRIORIDADES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.strategy")}</label>
              <select value={form.estrategia_tratamento} onChange={e => update("estrategia_tratamento", e.target.value)} className={selectClass}>
                {ESTRATEGIAS.map(e => <option key={e}>{e}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.effort")}</label>
              <input type="number" step="0.5" value={form.esforco_estimado} onChange={e => update("esforco_estimado", e.target.value)} className={inputClass} />
            </div>
            <div><label className={labelClass}>{t("risk.cost")}</label>
              <input type="number" step="0.01" value={form.custo_estimado} onChange={e => update("custo_estimado", e.target.value)} className={inputClass} />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.triggersBlock")}</h3>
          <textarea rows={2} value={form.gatilhos} onChange={e => update("gatilhos", e.target.value)} className={inputClass} placeholder={t("risk.triggersPlaceholder")} />
        </div>

        <div className="flex gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
          <button type="submit" className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded transition-colors">{t("risk.save")}</button>
          <button type="button" onClick={() => navigate("/cadastros/riscos-padrao")} className="px-4 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-sm rounded transition-colors">{t("crud.cancel")}</button>
          {!isNew && (
            <button type="button" onClick={handleDelete} className="px-4 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-rose-600 hover:text-white text-rose-400 text-sm rounded transition-colors">{t("risk.delete")}</button>
          )}
        </div>
        {error && <p className="text-rose-400 text-sm">{error}</p>}
      </form>
      )}
    </div>
  );
}