import { useState, useEffect, type FormEvent } from "react";
import { useLocale } from "../../shared/contexts/LocaleContext";

interface Field {
  key: string;
  label: string;
  type?: "text" | "email";
}

interface Props {
  title: string;
  endpoint: string;
  fields: Field[];
  nameKey?: string;
}

export function DomainCrudPage({ title, endpoint, fields, nameKey = "nome" }: Props) {
  const { t } = useLocale();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const load = () => {
    setLoading(true);
    fetch(endpoint)
      .then(r => r.json())
      .then(setItems)
      .catch(() => setError("Erro ao carregar dados"))
      .finally(() => setLoading(false));
  };

  useEffect(load, [endpoint]);

  const resetForm = () => {
    setForm({});
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const name = form[nameKey];
    if (!name?.trim()) return;

    const payload: Record<string, string> = {};
    for (const f of fields) {
      if (form[f.key]?.trim()) payload[f.key] = form[f.key].trim();
    }

    try {
      if (editingId) {
        const res = await fetch(`${endpoint}/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const err = await res.json();
          setError(err.error || "Erro ao atualizar");
          return;
        }
      } else {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const err = await res.json();
          setError(err.error || "Erro ao criar");
          return;
        }
      }
      resetForm();
      load();
    } catch {
      setError("Erro de conexão");
    }
  };

  const handleEdit = (item: any) => {
    const f: Record<string, string> = {};
    for (const field of fields) {
      f[field.key] = item[field.key] || (field.key === nameKey ? item[nameKey] || "" : "");
    }
    if (item.id !== undefined) f.id = String(item.id);
    setForm(f);
    setEditingId(item.id);
    setError("");
  };

  const handleDelete = async (id: number) => {
    if (!confirm(t("crud.confirmDelete"))) return;
    try {
      await fetch(`${endpoint}/${id}`, { method: "DELETE" });
      if (editingId === id) resetForm();
      load();
    } catch {
      setError("Erro ao excluir");
    }
  };

  const inputClass = "w-full px-2 py-1.5 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500";

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">{title}</h2>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 mb-4">
        <div className="flex items-end gap-3 flex-wrap">
          {fields.map(f => (
            <div key={f.key} className="flex-1 min-w-[200px]">
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{f.label}</label>
              <input
                type={f.type || "text"}
                value={form[f.key] || ""}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                className={inputClass}
                placeholder={f.label}
              />
            </div>
          ))}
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
        ) : items.length === 0 ? (
          <div className="px-4 py-8 text-center text-slate-400 dark:text-slate-500 text-sm">{t("crud.noRecords")}</div>
        ) : (
          <div>
            {items.map((item: any) => (
              <div key={item.id} className={`flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-700/50 last:border-b-0 ${editingId === item.id ? "bg-indigo-50 dark:bg-indigo-900/20" : ""}`}>
                <span className="text-sm text-slate-700 dark:text-slate-300">{item[nameKey] || item.nome}</span>
                <div className="flex gap-1">
                  <button onClick={() => handleEdit(item)} className="text-xs px-2 py-1 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors">{t("crud.edit")}</button>
                  <button onClick={() => handleDelete(item.id)} className="text-xs px-2 py-1 text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded transition-colors">{t("crud.delete")}</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}