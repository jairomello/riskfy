import { useLocale } from "../../shared/contexts/LocaleContext";

interface Risk {
  probabilidade: string;
  impacto: string;
}

interface Props {
  riscos: Risk[];
  activeCell: { prob: string; imp: string } | null;
  onCellClick: (prob: string, imp: string) => void;
}

const probLevels = ["Muito Alta", "Alta", "Média", "Baixa", "Muito Baixa"];
const impLevels = ["Muito Baixo", "Baixo", "Médio", "Alto", "Muito Alto"];

function getSeverity(probIdx: number, impIdx: number): string {
  const score = (4 - probIdx) + impIdx;
  if (score >= 7) return "bg-rose-100 dark:bg-rose-500/30 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-500/50";
  if (score >= 5) return "bg-amber-100 dark:bg-amber-500/30 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-500/50";
  if (score >= 3) return "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-300 dark:border-yellow-500/30";
  return "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/30";
}

export function RiskMatrix({ riscos, activeCell, onCellClick }: Props) {
  const { t } = useLocale();
  const counts: Record<string, number> = {};
  riscos.forEach(r => {
    const key = `${r.probabilidade}|${r.impacto}`;
    counts[key] = (counts[key] || 0) + 1;
  });

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3">
      <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-2">{t("matrix.title")}</h3>
      <div className="grid gap-0.5" style={{ gridTemplateColumns: "60px repeat(5, 1fr)" }}>
        <div />
        {impLevels.map(imp => (
          <div key={imp} className="text-[9px] text-slate-400 dark:text-slate-500 text-center truncate px-0.5">{imp}</div>
        ))}
        {probLevels.map((prob, pi) => (
          <>
            <div key={`label-${prob}`} className="text-[9px] text-slate-400 dark:text-slate-500 flex items-center justify-end pr-1 truncate">{prob}</div>
            {impLevels.map((imp, ii) => {
              const key = `${prob}|${imp}`;
              const count = counts[key] || 0;
              const isActive = activeCell?.prob === prob && activeCell?.imp === imp;
              return (
                <button
                  key={key}
                  onClick={() => onCellClick(prob, imp)}
                  className={`aspect-square flex items-center justify-center rounded text-xs font-bold border transition-all ${getSeverity(pi, ii)} ${isActive ? "ring-2 ring-indigo-400 scale-105" : "hover:scale-105"}`}
                >
                  {count > 0 ? count : ""}
                </button>
              );
            })}
          </>
        ))}
      </div>
    </div>
  );
}
