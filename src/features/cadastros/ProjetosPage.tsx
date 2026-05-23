import { useState, useEffect, type FormEvent } from "react";
import { useLocale } from "../../shared/contexts/LocaleContext";

export function ProjetosPage() {
  const { t } = useLocale();
  const [projetos, setProjetos] = useState<any[]>([]);
  const [unidades, setUnidades] = useState<any[]>([]);
  const [areas, setAreas] = useState<any[]>([]);
  const [divisoes, setDivisoes] = useState<any[]>([]);
  const [gerentes, setGerentes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ codigo_projeto: "", id_unidade: "", id_area: "", id_divisao: "", id_gerente: "" });

  const loadProjetos = () => {
    setLoading(true);
    fetch("/api/projetos")
      .then(r => r.json())
      .then(setProjetos)
      .catch(() => setError(t("crud.errorLoad")))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProjetos();
    fetch("/api/unidades").then(r => r.json()).then(setUnidades);
    fetch("/api/areas").then(r => r.json()).then(setAreas);
    fetch("/api/divisoes").then(r => r.json()).then(setDivisoes);
    fetch("/api/gerentes").then(r => r.json()).then(setGerentes);
  }, []);

  const resetForm = () => {
    setForm({ codigo_projeto: "", id_unidade: "", id_area: "", id_divisao: "", id_gerente: "" });
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.codigo_projeto.trim() || !form.id_unidade || !form.id_area || !form.id_divisao || !form.id_gerente) {
      setError("Todos os campos são obrigatórios");
      return;
    }

    const payload = {
      codigo_projeto: form.codigo_projeto.trim(),
      id_unidade: Number(form.id_unidade),
      id_area: Number(form.id_area),
      id_divisao: Number(form.id_divisao),
      id_gerente: Number(form.id_gerente),
    };

    try {
      const res = await fetch(editingId ? `/api/projetos/${editingId}` : "/api/projetos", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || t("crud.errorSave"));
        return;
      }
      resetForm();
      loadProjetos();
    } catch {
      setError(t("crud.errorConnection"));
    }
  };

  const handleEdit = (p: any) => {
    setForm({
      codigo_projeto: p.codigo_projeto || "",
      id_unidade: String(p.id_unidade || ""),
      id_area: String(p.id_area || ""),
      id_divisao: String(p.id_divisao || ""),
      id_gerente: String(p.id_gerente || ""),
    });
    setEditingId(p.id_projeto);
    setError("");
  };

  const handleDelete = async (id: number) => {
    if (!confirm(t("crud.confirmDelete"))) return;
    try {
      await fetch(`/api/projetos/${id}`, { method: "DELETE" });
      if (editingId === id) resetForm();
      loadProjetos();
    } catch {
      setError(t("crud.errorDelete"));
    }
  };

  const selectClass = "w-full px-2 py-1.5 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500";
  const inputClass = selectClass;

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">{t("sidebar.projects")}</h2>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 mb-4">
        <div className="flex items-end gap-3 flex-wrap">
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{t("crud.code")} *</label>
            <input type="text" value={form.codigo_projeto} onChange={e => setForm(f => ({ ...f, codigo_projeto: e.target.value }))} className={inputClass} placeholder="Ex: 111 - Manhattan" />
          </div>
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{t("sidebar.units")} *</label>
            <select value={form.id_unidade} onChange={e => setForm(f => ({ ...f, id_unidade: e.target.value }))} className={selectClass}>
              <option value="">{t("risk.select")}</option>
              {unidades.map(u => <option key={u.id_unidade} value={u.id_unidade}>{u.nome_unidade}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{t("sidebar.areas")} *</label>
            <select value={form.id_area} onChange={e => setForm(f => ({ ...f, id_area: e.target.value }))} className={selectClass}>
              <option value="">{t("risk.select")}</option>
              {areas.map(a => <option key={a.id_area} value={a.id_area}>{a.nome_area}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{t("sidebar.divisions")} *</label>
            <select value={form.id_divisao} onChange={e => setForm(f => ({ ...f, id_divisao: e.target.value }))} className={selectClass}>
              <option value="">{t("risk.select")}</option>
              {divisoes.map(d => <option key={d.id_divisao} value={d.id_divisao}>{d.nome_divisao}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{t("sidebar.managers")} *</label>
            <select value={form.id_gerente} onChange={e => setForm(f => ({ ...f, id_gerente: e.target.value }))} className={selectClass}>
              <option value="">{t("risk.select")}</option>
              {gerentes.map(g => <option key={g.id_gerente} value={g.id_gerente}>{g.nome_gerente}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded transition-colors">
              {editingId ? t("crud.save") : t("crud.add")}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="px-4 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-sm rounded transition-colors">
                {t("crud.cancel")}
              </button>
            )}
          </div>
        </div>
        {error && <p className="text-rose-400 text-sm mt-2">{error}</p>}
      </form>

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
        {loading ? (
          <div className="px-4 py-8 text-center text-slate-400 dark:text-slate-500 text-sm">{t("crud.loading")}</div>
        ) : projetos.length === 0 ? (
          <div className="px-4 py-8 text-center text-slate-400 dark:text-slate-500 text-sm">{t("crud.noRecords")}</div>
        ) : (
          <div>
            {projetos.map((p: any) => (
              <div key={p.id_projeto} className={`flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-700/50 last:border-b-0 ${editingId === p.id_projeto ? "bg-indigo-50 dark:bg-indigo-900/20" : ""}`}>
                <div className="flex items-center gap-4 text-sm">
                  <span className="font-medium text-slate-900 dark:text-slate-200">{p.codigo_projeto}</span>
                  <span className="text-slate-500 dark:text-slate-400">{p.nome_unidade} / {p.nome_area} / {p.nome_divisao}</span>
                  <span className="text-slate-400 dark:text-slate-500">{p.nome_gerente}</span>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleEdit(p)} className="text-xs px-2 py-1 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors">{t("crud.edit")}</button>
                  <button onClick={() => handleDelete(p.id_projeto)} className="text-xs px-2 py-1 text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded transition-colors">{t("crud.delete")}</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}