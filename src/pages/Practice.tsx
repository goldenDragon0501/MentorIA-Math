import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Lightbulb, PartyPopper, RotateCcw, ShieldCheck, Sparkles, X } from "lucide-react";
import { Mascot } from "../components/Mascot";
import { MathKeypad } from "../components/MathKeypad";
import { FractionLine } from "../components/FractionLine";
import { ProgressBar } from "../components/ui";
import { exerciseForTopic, exercises, isCorrect } from "../data/exercises";

type Status = "idle" | "hint" | "wrong" | "correct" | "done";

const XP_PER_STEP = 10;

function TutorBubble({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "hint" | "wrong" | "correct" }) {
  const tones = {
    default: "bg-white ring-brand-100",
    hint: "bg-amber-50 ring-amber-200",
    wrong: "bg-orange-50 ring-orange-200",
    correct: "bg-brand-50 ring-brand-300",
  };
  return (
    <div className="flex items-start gap-3 animate-fade-up" aria-live="polite">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-extrabold text-white">
        M
      </div>
      <div className={`relative rounded-2xl rounded-tl-sm p-4 text-sm ring-1 ${tones[tone]}`}>
        <div className="mb-1 text-xs font-bold text-brand-700">MentorIA</div>
        {children}
      </div>
    </div>
  );
}

export function Practice() {
  const [params, setParams] = useSearchParams();
  const exercise = useMemo(() => exerciseForTopic(params.get("tema")), [params]);

  const [stepIdx, setStepIdx] = useState(0);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [xp, setXp] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);

  useEffect(() => {
    setStepIdx(0);
    setInput("");
    setStatus("idle");
    setXp(0);
    setHintsUsed(0);
  }, [exercise.id]);

  const step = exercise.steps[stepIdx];
  const progress = ((stepIdx + (status === "correct" || status === "done" ? 1 : 0)) / exercise.steps.length) * 100;
  const locked = status === "correct" || status === "done";

  const check = (e?: FormEvent) => {
    e?.preventDefault();
    if (locked || !input.trim()) return;
    if (isCorrect(step, input)) {
      setXp((v) => v + XP_PER_STEP);
      setStatus(stepIdx === exercise.steps.length - 1 ? "done" : "correct");
    } else {
      setStatus("wrong");
    }
  };

  const next = () => {
    setStepIdx((i) => i + 1);
    setInput("");
    setStatus("idle");
  };

  const restart = () => {
    setStepIdx(0);
    setInput("");
    setStatus("idle");
    setXp(0);
    setHintsUsed(0);
  };

  const showHint = () => {
    if (locked) return;
    setStatus("hint");
    setHintsUsed((h) => h + 1);
  };

  return (
    <div className="space-y-5">
      {/* top bar */}
      <div className="card flex flex-wrap items-center gap-4 p-4 animate-fade-up">
        <Link to="/panel" className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-50" aria-label="Salir del ejercicio">
          <X className="h-5 w-5" aria-hidden="true" />
        </Link>
        <div className="min-w-40 flex-1">
          <div className="flex justify-between text-sm">
            <span className="font-bold">{exercise.title}</span>
            <span className="font-semibold text-muted">
              Paso {Math.min(stepIdx + 1, exercise.steps.length)} de {exercise.steps.length}
            </span>
          </div>
          <ProgressBar value={progress} label="Progreso del ejercicio" className="mt-2" />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1.5 text-sm font-bold text-amber-700">
          <Sparkles className="h-4 w-4" aria-hidden="true" /> +{xp} XP
        </span>
      </div>

      {/* topic chips */}
      <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Tema">
        {exercises.map((ex) => (
          <button
            key={ex.id}
            role="tab"
            aria-selected={ex.id === exercise.id}
            onClick={() => setParams({ tema: ex.topicId })}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
              ex.id === exercise.id ? "bg-brand-600 text-white shadow-[var(--shadow-glow)]" : "bg-white text-brand-800 ring-1 ring-brand-100 hover:bg-brand-50"
            }`}
          >
            {ex.title}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* whiteboard */}
        <section className="card space-y-5 p-5 sm:p-6" aria-label="Pizarra">
          <div className="rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 p-6 text-center text-white shadow-inner">
            <div className="text-xs font-bold uppercase tracking-widest text-brand-300">Ejercicio</div>
            <div className="mt-2 font-mono text-3xl font-bold sm:text-4xl">{exercise.statement}</div>
          </div>

          {exercise.visual === "fraction-line" && <FractionLine />}

          {/* completed steps */}
          {exercise.steps.slice(0, stepIdx).map((s, i) => (
            <div key={i} className="flex items-start gap-2 rounded-xl bg-brand-50 p-3 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              <span>{s.explanation}</span>
            </div>
          ))}

          <TutorBubble
            tone={status === "hint" ? "hint" : status === "wrong" ? "wrong" : status === "correct" || status === "done" ? "correct" : "default"}
          >
            {status === "hint" && (
              <p className="flex gap-2">
                <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <span>
                  <b>Pista:</b> {step.hint}
                </span>
              </p>
            )}
            {status === "wrong" && (
              <p>
                Casi… <b>{input}</b> no es la respuesta, pero vas bien. Revisa tu cálculo o pide una pista. 💪
              </p>
            )}
            {(status === "correct" || status === "done") && (
              <p>
                <b>¡Correcto! +{XP_PER_STEP} XP</b> — {step.explanation}
              </p>
            )}
            {status === "idle" && <p className="text-base font-semibold">{step.prompt}</p>}
          </TutorBubble>

          {status !== "idle" && !locked && <p className="text-sm font-semibold text-ink">{step.prompt}</p>}

          {status === "done" ? (
            <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-center text-white animate-pop">
              <PartyPopper className="mx-auto h-10 w-10" aria-hidden="true" />
              <h2 className="mt-2 text-2xl font-extrabold">¡Ejercicio completado!</h2>
              <p className="mt-1 text-brand-100">
                Ganaste {xp} XP {hintsUsed === 0 ? "sin usar pistas. ¡Excelente!" : `usando ${hintsUsed} ${hintsUsed === 1 ? "pista" : "pistas"}.`}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button onClick={restart} className="btn bg-white/15 text-white ring-1 ring-white/40 hover:bg-white/25">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Repetir
                </button>
                <button
                  onClick={() => {
                    const i = exercises.findIndex((e) => e.id === exercise.id);
                    setParams({ tema: exercises[(i + 1) % exercises.length].topicId });
                  }}
                  className="btn bg-white text-brand-700 hover:bg-brand-50"
                >
                  Siguiente ejercicio <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={check} className="flex gap-2">
              <label className="sr-only" htmlFor="answer">
                Tu respuesta
              </label>
              <input
                id="answer"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (status === "wrong") setStatus("idle");
                }}
                readOnly={locked}
                placeholder="Tu respuesta"
                autoComplete="off"
                inputMode="decimal"
                className={`min-w-0 flex-1 rounded-2xl border-2 bg-white px-4 py-3 text-xl font-bold outline-none transition ${
                  status === "wrong" ? "border-orange-400" : locked ? "border-brand-500 bg-brand-50" : "border-brand-100 focus:border-brand-400"
                }`}
              />
              {status === "correct" && (
                <button type="button" onClick={next} className="btn-primary animate-pop">
                  Siguiente paso <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </form>
          )}

          <p className="flex items-center gap-1.5 text-xs text-muted">
            <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden="true" /> Verificado por el motor matemático
          </p>
        </section>

        {/* keypad + mascot */}
        <aside className="space-y-5">
          <div className="card p-5">
            <MathKeypad
              onKey={(k) => !locked && setInput((v) => v + k)}
              onBackspace={() => !locked && setInput((v) => v.slice(0, -1))}
              onHint={showHint}
              onCheck={() => check()}
              canCheck={!locked && input.trim().length > 0}
            />
          </div>
          <div className="card hidden items-center gap-4 p-5 lg:flex">
            <Mascot mood={status === "wrong" ? "thinking" : status === "correct" || status === "done" ? "cheer" : "happy"} className="w-28 shrink-0" />
            <div className="text-sm">
              <div className="font-bold">¿Te trabaste?</div>
              <p className="text-muted">Pide una pista o pregúntale a tu tutor. Te guía sin darte la respuesta.</p>
              <Link to="/tutor" className="mt-2 inline-block font-semibold text-brand-700 hover:underline">
                Hablar con mi tutor →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
