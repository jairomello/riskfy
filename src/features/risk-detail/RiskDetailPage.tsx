import { useState, useEffect, type FormEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useLocale } from "../../shared/contexts/LocaleContext";

const DEFAULT_SITUACOES = ["Identificado", "Em Análise", "Em Mitigação", "Contido", "Ocorrido", "Cancelado"];
const DEFAULT_ESCOPOS = ["Projeto", "Produto", "Processo", "Organização"];
const DEFAULT_FONTES = ["Planejamento", "Fornecedor", "Técnico", "Requisitos", "Infraestrutura"];
const DEFAULT_CATEGORIAS = ["Orçamento", "Escopo", "Cronograma", "Qualidade"];
const DEFAULT_ESTRATEGIAS = ["Mitigar", "Evitar", "Transferir", "Aceitar", "Explorar", "Compartilhar", "Melhorar"];
const DEFAULT_ANALISES = ["É Novo", "Recorrente", "Adormecido"];

const PROBABILIDADES = ["Muito Baixa", "Baixa", "Média", "Alta", "Muito Alta"];
const IMPACTOS = ["Muito Baixo", "Baixo", "Médio", "Alto", "Muito Alto"];
const PRIORIDADES = ["Baixa", "Média", "Alta", "Crítica"];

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

export function RiskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLocale();
  const isNew = id === "new";
  const [editing, setEditing] = useState(isNew);
  const [projetos, setProjetos] = useState<any[]>([]);
  const [riscosPadrao, setRiscosPadrao] = useState<any[]>([]);
  const [historico, setHistorico] = useState<any[]>([]);
  const [vinculos, setVinculos] = useState<any[]>([]);
  const [showHistorico, setShowHistorico] = useState(false);
  const [situacoes, setSituacoes] = useState<string[]>(DEFAULT_SITUACOES);
  const [escopos, setEscopos] = useState<string[]>(DEFAULT_ESCOPOS);
  const [fontes, setFontes] = useState<string[]>(DEFAULT_FONTES);
  const [categorias, setCategorias] = useState<string[]>(DEFAULT_CATEGORIAS);
  const [estrategias, setEstrategias] = useState<string[]>(DEFAULT_ESTRATEGIAS);
  const [analises, setAnalises] = useState<string[]>(DEFAULT_ANALISES);

  const [form, setForm] = useState({
    id_projeto: "", id_risco_padrao: "", nome_risco: "", situacao: "Identificado",
    descricao_risco: "", contexto_motivo: "", consequencias_internas: "", consequencias_cliente: "",
    escopo_afetado: "Projeto", fonte_risco: "Planejamento", categoria_risco: "Escopo",
    probabilidade: "Média", impacto: "Médio", prioridade: "Média",
    estrategia_tratamento: "Mitigar", analise_status: "É Novo",
    esforco_estimado: 0, custo_estimado: 0, data_limite_resolucao: "", gatilhos: "",
  });

  const [errors, setErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("/api/projetos").then(r => r.json()).then(setProjetos);
    fetch("/api/riscos-padrao").then(r => r.json()).then(setRiscosPadrao);
    fetch("/api/situacoes").then(r => r.json()).then((data: any[]) => { if (data.length) setSituacoes(data.map((d: any) => d.nome)); });
    fetch("/api/escopos").then(r => r.json()).then((data: any[]) => { if (data.length) setEscopos(data.map((d: any) => d.nome)); });
    fetch("/api/fontes").then(r => r.json()).then((data: any[]) => { if (data.length) setFontes(data.map((d: any) => d.nome)); });
    fetch("/api/categorias").then(r => r.json()).then((data: any[]) => { if (data.length) setCategorias(data.map((d: any) => d.nome)); });
    fetch("/api/estrategias").then(r => r.json()).then((data: any[]) => { if (data.length) setEstrategias(data.map((d: any) => d.nome)); });
    fetch("/api/analises").then(r => r.json()).then((data: any[]) => { if (data.length) setAnalises(data.map((d: any) => d.nome)); });
  }, []);

  useEffect(() => {
    if (!isNew && id) {
      fetch(`/api/riscos/${id}`).then(r => r.json()).then(data => {
        setForm({
          id_projeto: String(data.id_projeto || ""),
          id_risco_padrao: data.id_risco_padrao ? String(data.id_risco_padrao) : "",
          nome_risco: data.nome_risco || "",
          situacao: data.situacao || "Identificado",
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
          analise_status: data.analise_status || "É Novo",
          esforco_estimado: data.esforco_estimado || 0,
          custo_estimado: data.custo_estimado || 0,
          data_limite_resolucao: data.data_limite_resolucao || "",
          gatilhos: data.gatilhos || "",
        });
      });
      fetch(`/api/riscos/${id}/historico`).then(r => r.json()).then(setHistorico);
      fetch(`/api/riscos/${id}/vinculos`).then(r => r.json()).then(setVinculos);
    }
  }, [id, isNew]);

  useEffect(() => {
    const calc = calcPrioridade(form.probabilidade, form.impacto);
    setForm(f => ({ ...f, prioridade: calc }));
  }, [form.probabilidade, form.impacto]);

  const update = (field: string, value: any) => setForm(f => ({ ...f, [field]: value }));

  const handlePadraoSelect = (padraoId: string) => {
    update("id_risco_padrao", padraoId);
    if (padraoId) {
      const padrao = riscosPadrao.find(p => String(p.id_risco_padrao) === padraoId);
      if (padrao) {
        if (!form.descricao_risco && padrao.descricao_risco) update("descricao_risco", padrao.descricao_risco);
        else if (!form.descricao_risco && padrao.descricao_base) update("descricao_risco", padrao.descricao_base);
        if (!form.contexto_motivo && padrao.contexto_motivo) update("contexto_motivo", padrao.contexto_motivo);
        if (!form.consequencias_internas && padrao.consequencias_internas) update("consequencias_internas", padrao.consequencias_internas);
        if (!form.consequencias_cliente && padrao.consequencias_cliente) update("consequencias_cliente", padrao.consequencias_cliente);
        if (padrao.escopo_afetado) update("escopo_afetado", padrao.escopo_afetado);
        if (padrao.fonte_risco) update("fonte_risco", padrao.fonte_risco);
        if (padrao.categoria_risco) update("categoria_risco", padrao.categoria_risco);
        else if (padrao.categoria_sugerida) update("categoria_risco", padrao.categoria_sugerida);
        if (padrao.probabilidade) update("probabilidade", padrao.probabilidade);
        if (padrao.impacto) update("impacto", padrao.impacto);
        if (padrao.prioridade) update("prioridade", padrao.prioridade);
        if (padrao.estrategia_tratamento) update("estrategia_tratamento", padrao.estrategia_tratamento);
        if (!form.esforco_estimado && padrao.esforco_estimado) update("esforco_estimado", padrao.esforco_estimado);
        if (!form.custo_estimado && padrao.custo_estimado) update("custo_estimado", padrao.custo_estimado);
        if (!form.gatilhos && padrao.gatilhos) update("gatilhos", padrao.gatilhos);
      }
    }
  };

  const validate = (): boolean => {
    const e: Record<string, boolean> = {};
    if (!form.nome_risco) e.nome_risco = true;
    if (!form.descricao_risco) e.descricao_risco = true;
    if (!form.probabilidade) e.probabilidade = true;
    if (!form.impacto) e.impacto = true;
    if (!form.id_projeto) e.id_projeto = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...form,
      id_projeto: Number(form.id_projeto),
      id_risco_padrao: form.id_risco_padrao ? Number(form.id_risco_padrao) : null,
      esforco_estimado: Number(form.esforco_estimado),
      custo_estimado: Number(form.custo_estimado),
    };

    if (isNew) {
      const res = await fetch("/api/riscos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) {
        const err = await res.json();
        alert(err.error || "Erro ao criar risco");
        return;
      }
      const data = await res.json();
      navigate(`/risco/${data.id_risco}`);
    } else {
      const res = await fetch(`/api/riscos/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) {
        const err = await res.json();
        alert(err.error || "Erro ao atualizar risco");
        return;
      }
      setEditing(false);
      fetch(`/api/riscos/${id}/historico`).then(r => r.json()).then(setHistorico);
    }
  };

  const handleDelete = async () => {
    if (confirm(t("risk.confirmDelete"))) {
      const res = await fetch(`/api/riscos/${id}`, { method: "DELETE" });
      if (!res.ok) {
        alert("Erro ao excluir risco");
        return;
      }
      navigate("/");
    }
  };

  const addVinculo = async () => {
    const tipo = prompt("Tipo (EAP, Tarefa, Produto):");
    const ident = prompt("Identificador externo:");
    if (tipo && ident && id) {
      await fetch(`/api/riscos/${id}/vinculos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo_vinculo: tipo, identificador_externo: ident }),
      });
      fetch(`/api/riscos/${id}/vinculos`).then(r => r.json()).then(setVinculos);
    }
  };

  const removeVinculo = async (idVinculo: number) => {
    await fetch(`/api/riscos/${id}/vinculos/${idVinculo}`, { method: "DELETE" });
    setVinculos(prev => prev.filter(v => v.id_vinculo !== idVinculo));
  };

  const inputClass = (field: string) =>
    `w-full px-2 py-1.5 bg-white dark:bg-slate-700 border rounded text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${errors[field] ? "border-rose-500" : "border-slate-300 dark:border-slate-600"}`;
  const selectClass = inputClass;
  const labelClass = "block text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5";
  const readonlyClass = "w-full px-2 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-sm text-slate-500 dark:text-slate-400";

  const isOverdue = form.data_limite_resolucao && form.situacao === "Identificado" && new Date(form.data_limite_resolucao) < new Date();

  return (
    <div className={`max-w-5xl mx-auto ${isOverdue ? "border-l-4 border-rose-500 pl-4" : ""}`}>
        <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/")} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">&larr; {t("risk.back")}</button>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {isNew ? t("risk.new") : `${t("risk.riskId")}${id}`}
          </h2>
          <span className="text-xs text-slate-500">
            {editing ? t("risk.editing") : t("risk.viewing")}
          </span>
        </div>
        <div className="flex gap-2">
          <button onClick={handleSubmit} className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded">{t("risk.save")}</button>
          {!isNew && !editing && <button onClick={() => setEditing(true)} className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-sm rounded">{t("risk.edit")}</button>}
          {!isNew && <button onClick={handleDelete} className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-rose-600 hover:text-white text-slate-700 dark:text-slate-300 text-sm rounded">{t("risk.delete")}</button>}
          {!isNew && <button onClick={() => setShowHistorico(!showHistorico)} className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-sm rounded">{t("risk.history")}</button>}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.organizationalBlock")}</h3>
          <div className="grid grid-cols-5 gap-3">
            <div><label className={labelClass}>{t("risk.project")} *</label>
              <select value={form.id_projeto} onChange={e => update("id_projeto", e.target.value)} disabled={!editing} className={`${selectClass("id_projeto")} ${!editing ? "opacity-60" : ""}`}>
                <option value="">{t("risk.select")}</option>
                {projetos.map(p => <option key={p.id_projeto} value={p.id_projeto}>{p.codigo_projeto}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.standardRisk")}</label>
              <select value={form.id_risco_padrao} onChange={e => handlePadraoSelect(e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`}>
                <option value="">{t("risk.none")}</option>
                {riscosPadrao.map(p => <option key={p.id_risco_padrao} value={p.id_risco_padrao}>{p.nome_risco_padrao}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.situation")}</label>
              <select value={form.situacao} onChange={e => update("situacao", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`}>
                {situacoes.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.analysis")}</label>
              <select value={form.analise_status} onChange={e => update("analise_status", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`}>
                {analises.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.strategy")}</label>
              <select value={form.estrategia_tratamento} onChange={e => update("estrategia_tratamento", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`}>
                {estrategias.map(e => <option key={e}>{e}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.identification")}</h3>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelClass}>{t("risk.riskName")} *</label>
              <input type="text" value={form.nome_risco} onChange={e => update("nome_risco", e.target.value)} disabled={!editing} className={inputClass("nome_risco")} tabIndex={1} />
            </div>
            <div><label className={labelClass}>{t("risk.deadline")}</label>
              <input type="date" value={form.data_limite_resolucao} onChange={e => update("data_limite_resolucao", e.target.value)} disabled={!editing} className={`${inputClass("")} ${isOverdue ? "border-rose-500" : ""}`} tabIndex={2} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-3">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-1">{t("risk.descriptionBlock")}</h3>
          <div><label className={labelClass}>{t("risk.riskDescription")} *</label>
            <textarea rows={2} value={form.descricao_risco} onChange={e => update("descricao_risco", e.target.value)} disabled={!editing} className={inputClass("descricao_risco")} tabIndex={3} />
          </div>
          <div><label className={labelClass}>{t("risk.context")}</label>
            <textarea rows={2} value={form.contexto_motivo} onChange={e => update("contexto_motivo", e.target.value)} disabled={!editing} className={inputClass("")} tabIndex={4} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className={labelClass}>{t("risk.internalConsequences")}</label>
              <textarea rows={2} value={form.consequencias_internas} onChange={e => update("consequencias_internas", e.target.value)} disabled={!editing} className={inputClass("")} tabIndex={5} />
            </div>
            <div><label className={labelClass}>{t("risk.clientConsequences")}</label>
              <textarea rows={2} value={form.consequencias_cliente} onChange={e => update("consequencias_cliente", e.target.value)} disabled={!editing} className={inputClass("")} tabIndex={6} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.metrics")}</h3>
          <div className="grid grid-cols-5 gap-3">
            <div><label className={labelClass}>{t("risk.affectedScope")}</label>
              <select value={form.escopo_afetado} onChange={e => update("escopo_afetado", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`} tabIndex={7}>
                {escopos.map(e => <option key={e}>{e}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.source")}</label>
              <select value={form.fonte_risco} onChange={e => update("fonte_risco", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`} tabIndex={8}>
                {fontes.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.category")}</label>
              <select value={form.categoria_risco} onChange={e => update("categoria_risco", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`} tabIndex={9}>
                {categorias.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.probability")}</label>
              <select value={form.probabilidade} onChange={e => update("probabilidade", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`} tabIndex={10}>
                {PROBABILIDADES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.impact")}</label>
              <select value={form.impacto} onChange={e => update("impacto", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`} tabIndex={11}>
                {IMPACTOS.map(i => <option key={i}>{i}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3 mt-3">
            <div><label className={labelClass}>{t("risk.priority")}</label>
              <select value={form.prioridade} onChange={e => update("prioridade", e.target.value)} disabled={!editing} className={`${selectClass("")} ${!editing ? "opacity-60" : ""}`} tabIndex={12}>
                {PRIORIDADES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div><label className={labelClass}>{t("risk.effort")}</label>
              <input type="number" step="0.5" value={form.esforco_estimado} onChange={e => update("esforco_estimado", e.target.value)} disabled={!editing} className={`${inputClass("")} ${!editing ? "opacity-60" : ""}`} tabIndex={13} />
            </div>
            <div><label className={labelClass}>{t("risk.cost")}</label>
              <input type="number" step="0.01" value={form.custo_estimado} onChange={e => update("custo_estimado", e.target.value)} disabled={!editing} className={`${inputClass("")} ${!editing ? "opacity-60" : ""}`} tabIndex={14} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.triggersBlock")}</h3>
          <textarea rows={2} value={form.gatilhos} onChange={e => update("gatilhos", e.target.value)} disabled={!editing} className={inputClass("")} tabIndex={15} placeholder={t("risk.triggersPlaceholder")} />
        </div>

        {!isNew && (
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">{t("risk.linksBlock")}</h3>
              {editing && <button type="button" onClick={addVinculo} className="text-xs px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded">{t("risk.addLink")}</button>}
            </div>
            {vinculos.length > 0 ? (
              <div className="space-y-1">
                {vinculos.map((v: any) => (
                   <div key={v.id_vinculo} className="flex items-center justify-between bg-slate-100 dark:bg-slate-700/50 rounded px-3 py-1.5 text-sm">
                    <span className="text-slate-700 dark:text-slate-300"><span className="text-indigo-500 font-medium">{v.tipo_vinculo}</span> — {v.identificador_externo}</span>
                    {editing && <button type="button" onClick={() => removeVinculo(v.id_vinculo)} className="text-xs text-rose-400 hover:text-rose-300">{t("risk.remove")}</button>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">{t("risk.noLinks")}</p>
            )}
          </div>
        )}
      </form>

      {showHistorico && !isNew && (
        <div className="mt-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">{t("risk.historyBlock")}</h3>
          {historico.length > 0 ? (
            <div className="space-y-2">
              {historico.map((h: any) => (
                <div key={h.id_historico} className="border-l-2 border-indigo-500 pl-3 py-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{h.data_alteracao}</span>
                    <span>•</span>
                    <span>{h.usuario}</span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{h.descricao_mudanca}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">{t("risk.noHistory")}</p>
          )}
        </div>
      )}
    </div>
  );
}
