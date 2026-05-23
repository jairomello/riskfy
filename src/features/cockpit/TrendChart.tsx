import { useLocale } from "../../shared/contexts/LocaleContext";

export function TrendChart() {
  const { t } = useLocale();
  const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"];
  const values = [3.2, 3.5, 3.1, 2.8, 3.4, 3.0];
  const maxVal = 5;
  const width = 280;
  const height = 100;
  const padding = 20;

  const points = values.map((v, i) => {
    const x = padding + (i / (values.length - 1)) * (width - 2 * padding);
    const y = height - padding - (v / maxVal) * (height - 2 * padding);
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 mt-3">
      <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">{t("trend.title")}</h3>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        <polyline
          fill="none"
          stroke="rgb(99, 102, 241)"
          strokeWidth="2"
          points={points}
        />
        {values.map((v, i) => {
          const x = padding + (i / (values.length - 1)) * (width - 2 * padding);
          const y = height - padding - (v / maxVal) * (height - 2 * padding);
          return <circle key={i} cx={x} cy={y} r="3" fill="rgb(99, 102, 241)" />;
        })}
        {months.map((m, i) => {
          const x = padding + (i / (months.length - 1)) * (width - 2 * padding);
          return <text key={m} x={x} y={height - 2} textAnchor="middle" className="fill-slate-500 text-[8px]">{m}</text>;
        })}
      </svg>
    </div>
  );
}
