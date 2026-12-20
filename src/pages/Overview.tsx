import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Check, Clock, Flame, GraduationCap, MessageCircle, Play, Puzzle, Star, Trophy } from "lucide-react";
import { Mascot } from "../components/Mascot";
import { ProgressBar, ProgressRing, SectionHeader } from "../components/ui";
import { achievements, recentActivity, recommendation, student, topics } from "../data/student";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "¡Buenos días";
  if (h < 19) return "¡Buenas tardes";
  return "¡Buenas noches";
}

function Hero() {
  const goal = Math.round((student.minutesToday / student.dailyGoalMinutes) * 100);
  return (
    <section className="card relative overflow-hidden bg-gradient-to-br from-white via-brand-50 to-brand-100 p-6 sm:p-8 animate-fade-up">
      <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-brand-300/40 blur-3xl" />
      <div className="relative grid items-center gap-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-brand-700 ring-1 ring-brand-200">
            <Flame className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" /> Racha de {student.streakDays} días · {student.xp} XP
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Tu próximo gran descubrimiento <span className="text-brand-600">comienza aquí.</span>
          </h2>
          <p className="mt-3 max-w-md text-muted">
            Continúa aprendiendo y alcanza tus objetivos con la ayuda de tu tutor inteligente.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link to="/practicar" className="btn-primary">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Continuar aprendiendo
            </Link>
            <div className="min-w-44 flex-1">
              <div className="mb-1 flex justify-between text-xs font-semibold text-muted">
                <span>Meta de hoy</span>
                <span>
                  {student.minutesToday} / {student.dailyGoalMinutes} min
                </span>
              </div>
              <ProgressBar value={goal} label="Meta diaria" />
            </div>
          </div>
        </div>
        <div className="relative mx-auto hidden w-full max-w-xs md:block">
          <span className="absolute left-2 top-6 text-5xl font-extrabold text-brand-400/80 animate-float">π</span>
          <span className="absolute right-0 top-0 text-3xl font-bold text-brand-500/70 animate-float [animation-delay:1s]">△</span>
          <span className="absolute bottom-6 right-2 text-3xl font-bold text-brand-500/70 animate-float [animation-delay:2s]">√</span>
          <Mascot cap className="w-full drop-shadow-xl" />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const items = [
    { icon: <BookOpen className="h-7 w-7 text-brand-600" />, value: student.lessonsCompleted, label: "lecciones completadas", to: "/ruta" },
    {
      icon: (
        <ProgressRing value={student.overallProgress} size={56} stroke={6}>
          <span className="text-sm font-extrabold">{student.overallProgress}%</span>
        </ProgressRing>
      ),
      value: null,
      label: "progreso de aprendizaje",
      to: "/progreso",
    },
    { icon: <Puzzle className="h-7 w-7 text-brand-600" />, value: student.exercisesCompleted, label: "ejercicios completados", to: "/practicar" },
    { icon: <Flame className="h-7 w-7 text-orange-500" />, value: `${student.streakDays} días`, label: "racha de aprendizaje", to: "/logros" },
  ];
  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Resumen">
      {items.map((it, i) => (
        <Link
          key={it.label}
          to={it.to}
          className="card group flex flex-col gap-2 p-5 transition hover:-translate-y-0.5 hover:shadow-lg animate-fade-up"
          style={{ animationDelay: `${80 * (i + 1)}ms` }}
        >
          <div className="flex h-14 items-center">{it.icon}</div>
          {it.value !== null && <div className="text-2xl font-extrabold">{it.value}</div>}
          <div className="flex items-end justify-between gap-2 text-sm text-muted">
            {it.label}
            <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition group-hover:translate-x-1" aria-hidden="true" />
          </div>
        </Link>
      ))}
    </section>
  );
}

function TutorCard() {
  const points = ["Haz una pregunta de matemáticas", "Recibe explicaciones paso a paso", "Obtén pistas personalizadas", "Comprende tus errores"];
  return (
    <section className="card relative overflow-hidden bg-gradient-to-br from-white to-brand-50 p-6 animate-fade-up">
      <div className="grid items-center gap-4 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-xl font-extrabold">Tu tutor inteligente está listo.</h2>
          <ul className="mt-4 space-y-2.5">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-sm">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500 text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Link to="/tutor" className="btn-primary mt-6">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Hablar con mi tutor
          </Link>
        </div>
        <Mascot mood="cheer" className="mx-auto hidden w-40 sm:block animate-float" />
      </div>
    </section>
  );
}

function Path() {
  return (
    <section className="card p-6 animate-fade-up">
      <SectionHeader
        icon={<GraduationCap className="h-5 w-5 text-brand-600" />}
        title="Mi ruta de aprendizaje"
        action={
          <Link to="/ruta" className="text-sm font-semibold text-brand-700 hover:underline">
            Ver todo →
          </Link>
        }
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {topics.map((t) => (
          <div key={t.id} className="rounded-2xl border border-brand-100 bg-white p-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-100 text-lg font-extrabold text-brand-700">{t.symbol}</div>
              <div className="min-w-0 flex-1">
                <div className="font-bold">{t.name}</div>
                <div className="flex items-center gap-2">
                  <ProgressBar value={t.progress} label={`Progreso en ${t.name}`} className="flex-1" />
                  <span className="text-xs font-semibold text-muted">{t.progress}%</span>
                </div>
              </div>
            </div>
            <Link to={`/practicar?tema=${t.id}`} className="btn-primary mt-3 w-full py-1.5 text-xs">
              Continuar →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function Activity() {
  return (
    <section className="card p-6 animate-fade-up">
      <SectionHeader icon={<Clock className="h-5 w-5 text-brand-600" />} title="Actividad reciente" />
      <ol className="relative space-y-5 border-l-2 border-brand-200 pl-5">
        {recentActivity.map((a) => (
          <li key={a.text} className="relative">
            <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white bg-brand-500 ring-2 ring-brand-200" />
            <div className="flex justify-between gap-3 text-sm">
              <span className="font-medium">{a.text}</span>
              <span className="shrink-0 text-muted">{a.when}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Recommended() {
  return (
    <section className="card flex flex-col p-6 animate-fade-up">
      <SectionHeader icon={<Star className="h-5 w-5 fill-amber-400 text-amber-400" />} title="Recomendado para ti" />
      <div className="flex flex-1 items-center gap-4">
        <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-2xl font-extrabold text-white shadow-[var(--shadow-glow)]">
          x²
        </div>
        <div>
          <div className="font-bold">{recommendation.title}</div>
          <p className="text-sm text-muted">{recommendation.description}</p>
          <p className="mt-1 text-xs font-semibold text-brand-700">≈ {recommendation.minutes} min</p>
        </div>
      </div>
      <Link to="/practicar?tema=algebra" className="btn-primary mt-5 self-start">
        Comenzar ahora <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}

function Achievements() {
  const unlocked = achievements.filter((a) => a.unlocked).slice(0, 4);
  return (
    <section className="card p-6 animate-fade-up">
      <SectionHeader
        icon={<Trophy className="h-5 w-5 text-amber-500" />}
        title="Tus logros"
        action={
          <Link to="/logros" className="text-sm font-semibold text-brand-700 hover:underline">
            Ver todos →
          </Link>
        }
      />
      <div className="grid grid-cols-4 gap-2">
        {unlocked.map((a) => (
          <div key={a.id} className="flex flex-col items-center gap-2 text-center" title={a.description}>
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-amber-100 to-brand-100 text-2xl font-extrabold text-brand-700 ring-1 ring-amber-200">
              {a.emoji}
            </div>
            <span className="text-xs font-semibold leading-tight">{a.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Overview() {
  return (
    <div className="space-y-6">
      <div className="animate-fade-up">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {greeting()}, {student.name}! <span aria-hidden="true">👋</span>
        </h1>
        <p className="text-muted">¿Listo para aprender algo nuevo hoy?</p>
      </div>
      <Hero />
      <Stats />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <TutorCard />
        <Path />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Activity />
        <Recommended />
        <Achievements />
      </div>
    </div>
  );
}
