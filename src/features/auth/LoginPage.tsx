import { useState, type FormEvent } from "react";
import { useAuth } from "../../shared/contexts/AuthContext";
import { useLocale } from "../../shared/contexts/LocaleContext";

export function LoginPage() {
  const { login } = useAuth();
  const { t } = useLocale();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!login(user, password)) {
      setError(t("auth.error"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-8 w-full max-w-sm shadow-xl">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1 text-center">{t("auth.title")}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 text-center">{t("auth.subtitle")}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t("auth.username")}</label>
            <input
              type="text"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
              autoFocus
              tabIndex={1}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t("auth.password")}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
              tabIndex={2}
            />
          </div>

          {error && <p className="text-rose-400 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded text-sm transition-colors"
            tabIndex={3}
          >
            {t("auth.signIn")}
          </button>
        </form>
      </div>
    </div>
  );
}
