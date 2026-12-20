import { Link } from "react-router-dom";
import { Clock, Flame, Target, TrendingUp } from "lucide-react";
import { PageHeader, ProgressBar, ProgressRing, SectionHeader } from "../components/ui";
import { student, topics } from "../data/student";

const week = [
  { d: "L", min: 12 },
  { d: "M", min: 8 },
  { d: "M", min: 15 },
  { d: "J", min: 10 },
  { d: "V", min: 4 },
  { d: "S", min: 18 },
  { d: "D", min: 6 },
];

const mastery = [
  ...topics,
  { id: "fracciones", name: "Fracciones", description: "Operaciones con fracciones", progress: 55, symbol: "½" },
];

function level(p: number) {
  if (p >= 80) return { label: "Dominado", cls: "bg-brand-100 text-brand-800" };
  if (p >= 50) return { label: "En progreso", cls: "bg-amber-100 text-amber-800" };
  return { label: "Por reforzar", cls: "bg-orange-100 text-orange-800" };
}

export function Progress() {
  const max = Math.max(...week.map((w) => w.min));
  const total = week.reduce((s, w) => s + w.min, 0);
  return (
    <div className="space-y-6">
      <PageHeader title="Mi progreso" subtitle="Mira cuánto has avanzado y qué conviene reforzar." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { icon: <TrendingUp className="h-5 w-5" />, label: "Progreso general", value: `${student.overallProgress}%` },
          { icon: <Target className="h-5 w-5" />, label: "Aciertos", value: "94%" },
          { icon: <Clock className="h-5 w-5" />, label: "Esta semana", value: `${total} min` },
          { icon: <Flame className="h-5 w-5" />, label: "Racha", value: `${student.streakDays} días` },
        ].map((k, i) => (
          <div key={k.label} className="card p-5 animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <div className="flex items-center gap-2 text-sm font-semibold text-muted">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-100 text-brand-700">{k.icon}</span>
              {k.label}
            </div>
            <div className="mt-3 text-3xl font-extrabold">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card p-6">
          <SectionHeader title="Dominio por tema" />
          <ul className="space-y-4">
            {mastery.map((t) => {
              const l = level(t.progress);
              return (
                <li key={t.id} className="flex items-center gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-100 font-extrabold text-brand-700">{t.symbol}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold">{t.name}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${l.cls}`}>{l.label}</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <ProgressBar value={t.progress} label={`Dominio de ${t.name}`} className="flex-1" />
                      <span className="w-10 text-right text-sm font-semibold text-muted">{t.progress}%</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="space-y-6">
          <section className="card p-6">
            <SectionHeader title="Minutos por día" />
            <div className="flex h-40 items-end justify-between gap-2" role="img" aria-label={`Minutos estudiados esta semana: ${week.map((w) => w.min).join(", ")}`}>
              {week.map((w, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-semibold text-muted">{w.min}</span>
                  <div
                    className={`w-full rounded-t-lg ${w.min >= student.dailyGoalMinutes ? "bg-gradient-to-t from-brand-600 to-brand-400" : "bg-brand-200"}`}
                    style={{ height: `${(w.min / max) * 100}px` }}
                  />
                  <span className="text-xs font-bold">{w.d}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">Las barras verdes oscuras alcanzaron tu meta de {student.dailyGoalMinutes} min.</p>
          </section>

          <section className="card flex items-center gap-5 p-6">
            <ProgressRing value={55} size={88} stroke={9}>
              <span className="text-lg font-extrabold">55%</span>
            </ProgressRing>
            <div>
              <div className="font-bold">Refuerza Fracciones</div>
              <p className="text-sm text-muted">Es tu tema con más oportunidad de mejora.</p>
              <Link to="/practicar?tema=fracciones" className="btn-primary mt-3 py-2 text-xs">
                Practicar ahora
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
