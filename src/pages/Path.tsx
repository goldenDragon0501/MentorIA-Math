import { Link } from "react-router-dom";
import { Check, Flame, Lock, Play, Sparkles } from "lucide-react";
import { PageHeader, ProgressBar } from "../components/ui";
import { Mascot } from "../components/Mascot";
import { student } from "../data/student";

type Node = { id: string; title: string; topic: string; state: "done" | "current" | "locked" };

const units: { name: string; nodes: Node[] }[] = [
  {
    name: "Unidad 1 · Números y fracciones",
    nodes: [
      { id: "n1", title: "Diagnóstico inicial", topic: "fracciones", state: "done" },
      { id: "n2", title: "Fracciones equivalentes", topic: "fracciones", state: "done" },
      { id: "n3", title: "Fracciones con distinto denominador", topic: "fracciones", state: "current" },
      { id: "n4", title: "Multiplicar fracciones", topic: "fracciones", state: "locked" },
    ],
  },
  {
    name: "Unidad 2 · Álgebra",
    nodes: [
      { id: "n5", title: "Expresiones algebraicas", topic: "algebra", state: "locked" },
      { id: "n6", title: "Ecuaciones lineales", topic: "algebra", state: "locked" },
      { id: "n7", title: "Ecuaciones cuadráticas", topic: "algebra", state: "locked" },
    ],
  },
];

const offsets = ["translate-x-0", "sm:translate-x-16", "sm:translate-x-24", "sm:translate-x-10", "sm:-translate-x-10", "sm:-translate-x-20"];

export function Path() {
  const current = units.flatMap((u) => u.nodes).find((n) => n.state === "current")!;
  let i = 0;
  return (
    <div>
      <PageHeader title="Mi ruta" subtitle="Tu camino paso a paso. Cada lección desbloquea la siguiente." />

      <div className="card mb-6 flex flex-wrap items-center gap-5 bg-gradient-to-r from-brand-600 to-brand-700 p-5 text-white animate-fade-up">
        <Mascot mood="cheer" className="hidden w-20 sm:block" />
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-brand-100">
            <Flame className="h-4 w-4 text-orange-300" aria-hidden="true" /> Racha de {student.streakDays} días · {student.xp} XP
          </div>
          <div className="mt-1 text-lg font-extrabold">Siguiente: {current.title}</div>
          <div className="mt-2 flex max-w-sm items-center gap-2 text-xs text-brand-100">
            <ProgressBar value={40} label="Pasos completados" className="flex-1 [&>div]:bg-white/25" /> 2 de 5 pasos
          </div>
        </div>
        <Link to={`/practicar?tema=${current.topic}`} className="btn bg-white text-brand-700 hover:bg-brand-50">
          <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Continuar
        </Link>
      </div>

      <div className="space-y-10">
        {units.map((u) => (
          <section key={u.name} aria-label={u.name}>
            <h2 className="mb-6 inline-block rounded-full bg-brand-100 px-4 py-1.5 text-sm font-bold text-brand-800">{u.name}</h2>
            <ol className="flex flex-col items-center gap-14">
              {u.nodes.map((n) => {
                const off = offsets[i++ % offsets.length];
                return (
                  <li key={n.id} className={`flex flex-col items-center gap-2 ${off}`}>
                    {n.state === "locked" ? (
                      <div className="grid h-20 w-20 place-items-center rounded-full bg-slate-200 text-slate-400 shadow-inner" aria-label={`${n.title} (bloqueado)`}>
                        <Lock className="h-7 w-7" aria-hidden="true" />
                      </div>
                    ) : (
                      <Link
                        to={`/practicar?tema=${n.topic}`}
                        className={`relative grid h-20 w-20 place-items-center rounded-full text-white transition hover:scale-105 ${
                          n.state === "current"
                            ? "bg-gradient-to-br from-brand-400 to-brand-600 shadow-[var(--shadow-glow)] ring-8 ring-brand-200"
                            : "bg-gradient-to-br from-amber-300 to-amber-500 shadow-[0_6px_0_#b45309]"
                        }`}
                        aria-label={n.title}
                      >
                        {n.state === "done" ? <Check className="h-9 w-9" strokeWidth={3} aria-hidden="true" /> : <Sparkles className="h-8 w-8" aria-hidden="true" />}
                        {n.state === "current" && (
                          <span className="absolute -top-9 whitespace-nowrap rounded-xl bg-white px-3 py-1 text-xs font-bold text-brand-700 shadow animate-float">¡Empieza aquí!</span>
                        )}
                      </Link>
                    )}
                    <span className={`max-w-40 text-center text-sm font-semibold ${n.state === "locked" ? "text-slate-400" : ""}`}>{n.title}</span>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
