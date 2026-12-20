import { useState } from "react";
import { Check } from "lucide-react";
import { PageHeader } from "../components/ui";
import { student } from "../data/student";

function Toggle({ label, hint, defaultOn = false }: { label: string; hint: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <div className="font-semibold">{label}</div>
        <div className="text-sm text-muted">{hint}</div>
      </div>
      <button
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => setOn((v) => !v)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-brand-500" : "bg-slate-300"}`}
      >
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
      </button>
    </div>
  );
}

export function Settings() {
  const [goal, setGoal] = useState(student.dailyGoalMinutes);
  const [saved, setSaved] = useState(false);
  return (
    <div className="max-w-3xl">
      <PageHeader title="Ajustes" subtitle="Personaliza tu experiencia de aprendizaje." />
      <div className="space-y-6">
        <section className="card p-6">
          <h2 className="section-title mb-4">Mi perfil</h2>
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-2xl font-bold text-white">{student.name[0]}</span>
            <div>
              <div className="font-bold">{student.fullName}</div>
              <div className="text-sm text-muted">{student.level}</div>
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="section-title">Meta diaria</h2>
          <p className="mb-4 text-sm text-muted">Puedes cambiarla cuando quieras.</p>
          <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Meta diaria">
            {[5, 10, 20].map((m) => (
              <button
                key={m}
                role="radio"
                aria-checked={goal === m}
                onClick={() => {
                  setGoal(m);
                  setSaved(false);
                }}
                className={`flex items-center justify-between rounded-2xl border-2 p-4 text-left font-bold transition ${
                  goal === m ? "border-brand-500 bg-brand-50" : "border-brand-100 bg-white hover:border-brand-300"
                }`}
              >
                {m} minutos
                {goal === m && <Check className="h-5 w-5 text-brand-600" aria-hidden="true" />}
              </button>
            ))}
          </div>
        </section>

        <section className="card divide-y divide-brand-100 px-6 py-2">
          <Toggle label="Recordatorio diario" hint="Te avisamos si aún no practicaste hoy." defaultOn />
          <Toggle label="Sonidos de celebración" hint="Al acertar y al ganar logros." defaultOn />
          <Toggle label="Leer en voz alta" hint="El tutor lee los enunciados y las pistas." />
        </section>

        <div className="flex items-center gap-3">
          <button className="btn-primary" onClick={() => setSaved(true)}>
            Guardar cambios
          </button>
          {saved && <span className="text-sm font-semibold text-brand-700 animate-pop">¡Guardado!</span>}
        </div>
      </div>
    </div>
  );
}
