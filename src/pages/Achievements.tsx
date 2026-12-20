import { Lock } from "lucide-react";
import { PageHeader, ProgressBar } from "../components/ui";
import { achievements } from "../data/student";

export function Achievements() {
  const unlocked = achievements.filter((a) => a.unlocked).length;
  return (
    <div>
      <PageHeader title="Logros" subtitle="Cada esfuerzo cuenta. ¡Colecciónalos todos!">
        <div className="card w-56 p-4">
          <div className="flex justify-between text-sm font-semibold">
            <span>Desbloqueados</span>
            <span>
              {unlocked}/{achievements.length}
            </span>
          </div>
          <ProgressBar value={(unlocked / achievements.length) * 100} label="Logros desbloqueados" className="mt-2" />
        </div>
      </PageHeader>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <div
            key={a.id}
            className={`card flex flex-col items-center p-6 text-center animate-fade-up ${a.unlocked ? "" : "opacity-70"}`}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div
              className={`relative grid h-20 w-20 place-items-center rounded-3xl text-4xl font-extrabold ${
                a.unlocked ? "bg-gradient-to-br from-amber-100 via-white to-brand-100 text-brand-700 ring-2 ring-amber-200" : "bg-slate-100 grayscale"
              }`}
            >
              {a.emoji}
              {!a.unlocked && (
                <span className="absolute -bottom-2 -right-2 grid h-8 w-8 place-items-center rounded-full bg-slate-500 text-white">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
            </div>
            <div className="mt-4 font-bold">{a.name}</div>
            <p className="mt-1 text-xs text-muted">{a.description}</p>
            <span className={`mt-3 rounded-full px-2.5 py-0.5 text-xs font-bold ${a.unlocked ? "bg-brand-100 text-brand-800" : "bg-slate-100 text-slate-500"}`}>
              {a.unlocked ? "Conseguido" : "Bloqueado"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
