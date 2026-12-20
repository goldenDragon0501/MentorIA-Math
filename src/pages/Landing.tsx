import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  ChevronDown,
  CircleCheck,
  Clock,
  Mail,
  Menu,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Star,
  User,
  Users,
  X,
} from "lucide-react";
import { Mascot } from "../components/Mascot";
import { ProgressRing } from "../components/ui";

const links = [
  { href: "#rutas", label: "Niveles" },
  { href: "#metodologia", label: "Cómo funciona" },
  { href: "#progreso", label: "Progreso" },
  { href: "#instituciones", label: "Instituciones" },
  { href: "#contacto", label: "Contacto" },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className="flex items-center gap-2.5" aria-label="MentorIA Math, inicio">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-[var(--shadow-glow)]">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
          <path d="M12 48V18l20 18 20-18v30" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={`text-lg font-extrabold leading-none ${light ? "text-white" : "text-ink"}`}>
        MentorIA
        <span className={`block text-sm ${light ? "text-brand-300" : "text-brand-600"}`}>Math</span>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border border-white/70 bg-white/70 px-4 py-2.5 shadow-[var(--shadow-card)] backdrop-blur-xl">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Secciones">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm font-semibold text-ink/80 transition hover:bg-brand-50 hover:text-brand-700">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 sm:flex">
          <Link to="/login" className="btn-ghost">
            Iniciar sesión
          </Link>
          <Link to="/login" className="btn-primary">
            Empezar gratis <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-xl hover:bg-brand-50 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menú" aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="card mx-auto mt-2 flex max-w-7xl flex-col p-2 lg:hidden animate-pop" aria-label="Secciones">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold hover:bg-brand-50">
              {l.label}
            </a>
          ))}
          <Link to="/login" className="btn-primary m-2">
            Empezar gratis
          </Link>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 lg:pt-16">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand-300/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div className="animate-fade-up">
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Las matemáticas nunca fueron tan{" "}
            <span className="relative whitespace-nowrap text-brand-600">
              inteligentes
              <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full" aria-hidden="true">
                <path d="M4 14C80 4 200 2 296 10" fill="none" stroke="var(--color-brand-400)" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted">Aprende a tu ritmo. Descubre tu potencial. Evoluciona con inteligencia artificial.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/login" className="btn-primary px-6 py-3 text-base">
              <Rocket className="h-5 w-5" aria-hidden="true" /> Empezar gratis <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href="#metodologia" className="btn-secondary px-6 py-3 text-base">
              <PlayCircle className="h-5 w-5" aria-hidden="true" /> Conocer la plataforma
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm text-muted">
            <div className="flex -space-x-2">
              {["A", "M", "J", "L"].map((c, i) => (
                <span key={c} className="grid h-9 w-9 place-items-center rounded-full border-2 border-white text-xs font-bold text-white" style={{ background: ["#2ca447", "#1f8a39", "#4fbb66", "#1b6e30"][i] }}>
                  {c}
                </span>
              ))}
            </div>
            <span>
              <b className="text-ink">Miles de estudiantes</b> ya aprenden con su tutor IA
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-6 rounded-[3rem] bg-gradient-to-br from-brand-400/40 to-emerald-300/30 blur-2xl" />
          <div className="relative rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-white/80 to-brand-100/70 p-8 shadow-2xl backdrop-blur">
            <div className="absolute left-2 top-10 rounded-2xl sm:-left-6 border border-brand-200/80 bg-white/80 px-4 py-3 font-mono text-xl font-bold text-brand-700 shadow-lg backdrop-blur animate-float">
              a² + b² = c²
              <svg viewBox="0 0 80 50" className="mx-auto mt-1 h-10 w-16" aria-hidden="true">
                <path d="M8 44 72 44 8 6Z" fill="rgb(79 187 102 / .15)" stroke="var(--color-brand-500)" strokeWidth="3" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="absolute right-6 top-4 text-6xl font-extrabold text-brand-500/80 animate-float [animation-delay:1s]">π</span>
            <span className="absolute bottom-10 right-2 text-4xl font-bold text-emerald-500/70 animate-float [animation-delay:2s]">∑</span>
            <span className="absolute bottom-6 left-6 text-3xl font-bold text-brand-400/80 animate-float [animation-delay:1.5s]">√x</span>
            <Mascot cap className="mx-auto w-72 drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-700">
      <span className="h-0.5 w-6 rounded bg-brand-500" />
      {children}
    </div>
  );
}

function H2({ children, accent }: { children: ReactNode; accent: string }) {
  return (
    <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
      {children} <span className="text-brand-600">{accent}</span>
    </h2>
  );
}

const levels = [
  { icon: "🧮", name: "Primaria", text: "Construyendo bases sólidas", detail: "5.º y 6.º grado" },
  { icon: "🎓", name: "Secundaria", text: "Avanzando con confianza", detail: "1.º a 5.º año" },
  { icon: "🎯", name: "Preuniversitaria", text: "Rumbo a la universidad", detail: "Admisión y simulacros" },
  { icon: "🏛️", name: "Universitaria", text: "Desafíos aún mayores", detail: "1.º y 2.º ciclo" },
];

function Levels() {
  return (
    <section id="rutas" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_2.6fr]">
        <div>
          <Eyebrow>Rutas de aprendizaje</Eyebrow>
          <H2 accent="todas las etapas.">Un camino completo para</H2>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {levels.map((l, i) => (
            <Link
              key={l.name}
              to="/login"
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-b from-white/90 to-brand-50/80 p-5 shadow-[var(--shadow-card)] backdrop-blur transition hover:-translate-y-1 hover:shadow-xl animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="text-5xl drop-shadow-md transition group-hover:scale-110">{l.icon}</span>
              <span className="mt-6 text-lg font-extrabold">{l.name}</span>
              <span className="text-sm text-muted">{l.text}</span>
              <span className="mt-1 text-xs font-semibold text-brand-700">{l.detail}</span>
              <span className="mt-4 grid h-9 w-9 place-items-center self-end rounded-full bg-brand-500 text-white shadow-[var(--shadow-glow)] transition group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { icon: "🔍", name: "Diagnóstico", text: "Identificamos tus necesidades" },
  { icon: "⚙️", name: "Personalización", text: "Creamos un plan a tu medida" },
  { icon: "📖", name: "Aprendizaje guiado", text: "Contenido interactivo y con pistas" },
  { icon: "✅", name: "Validación", text: "Compruebas tu avance paso a paso" },
  { icon: "🏆", name: "Evolución", text: "Alcanzas nuevos niveles" },
];

function Method() {
  return (
    <section id="metodologia" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_3fr]">
        <div>
          <Eyebrow>Nuestra metodología</Eyebrow>
          <H2 accent="5 etapas.">Aprendizaje inteligente en</H2>
        </div>
        <ol className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.name} className="relative flex flex-col items-center text-center animate-fade-up" style={{ animationDelay: `${i * 90}ms` }}>
              <span className="grid h-24 w-24 place-items-center rounded-full border border-white bg-gradient-to-br from-white to-brand-100 text-4xl shadow-[var(--shadow-card)]">{s.icon}</span>
              {i < steps.length - 1 && <ArrowRight className="absolute -right-5 top-10 hidden h-5 w-5 text-brand-400 lg:block" aria-hidden="true" />}
              <span className="mt-4 font-extrabold">
                {i + 1}. {s.name}
              </span>
              <span className="mt-1 text-sm text-muted">{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProgressShowcase() {
  const bars = [35, 55, 75, 100];
  return (
    <section id="progreso" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative rounded-[2rem] border border-white/80 bg-gradient-to-br from-white/90 to-brand-100/70 p-6 shadow-2xl backdrop-blur sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-xl font-bold text-white ring-4 ring-white">M</span>
              <div>
                <div className="text-xl font-extrabold">¡Hola, María!</div>
                <div className="text-sm text-muted">Tu progreso sigue increíble.</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-3 py-1.5 text-sm font-bold text-white">
              <Star className="h-4 w-4 fill-amber-300 text-amber-300" aria-hidden="true" /> Nivel 15
            </span>
          </div>
          <div className="mt-6 grid items-center gap-6 sm:grid-cols-[auto_1fr_1fr]">
            <ProgressRing value={92} size={120} stroke={12}>
              <div className="text-center">
                <div className="text-2xl font-extrabold">92%</div>
                <div className="text-[10px] font-semibold text-muted">de progreso</div>
              </div>
            </ProgressRing>
            <ul className="space-y-3 text-sm">
              {[
                { icon: <CircleCheck className="h-5 w-5 text-brand-600" />, label: "Actividades", value: "28" },
                { icon: <CircleCheck className="h-5 w-5 text-brand-600" />, label: "Aciertos", value: "94%" },
                { icon: <Clock className="h-5 w-5 text-brand-600" />, label: "Tiempo estudiado", value: "15 h" },
              ].map((r) => (
                <li key={r.label} className="flex items-center gap-2">
                  {r.icon}
                  <span className="flex-1 font-medium">{r.label}</span>
                  <b>{r.value}</b>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-white/90 p-4 text-center shadow-[var(--shadow-card)]">
              <div className="text-xs font-semibold text-muted">Recomendación de hoy</div>
              <div className="mt-1 font-extrabold">💡 Geometría espacial</div>
              <Link to="/login" className="btn-primary mt-3 w-full py-2 text-xs">
                Continuar →
              </Link>
            </div>
          </div>
        </div>
        <div>
          <Eyebrow>Seguimiento</Eyebrow>
          <H2 accent="en tiempo real.">Sigue tu progreso</H2>
          <p className="mt-4 max-w-md text-muted">Mira tus logros, recibe recomendaciones personalizadas y evoluciona cada día. Las familias y los docentes también pueden acompañarte.</p>
          <div className="mt-8 flex h-40 items-end gap-4" aria-hidden="true">
            {bars.map((h, i) => (
              <div key={i} className="w-14 rounded-t-2xl bg-gradient-to-t from-brand-700 via-brand-500 to-emerald-300 shadow-lg" style={{ height: `${h}%` }} />
            ))}
            <svg viewBox="0 0 60 60" className="mb-32 h-14 w-14 text-brand-500">
              <path d="M6 50 50 8M50 8H24M50 8v26" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function SchoolIllustration() {
  return (
    <svg viewBox="0 0 520 300" className="w-full drop-shadow-xl" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8f3dc" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b4e7bd" />
          <stop offset="1" stopColor="#4fbb66" />
        </linearGradient>
      </defs>
      <rect width="520" height="300" rx="28" fill="url(#sky)" />
      <ellipse cx="260" cy="270" rx="250" ry="22" fill="#b4e7bd" opacity=".6" />
      <rect x="110" y="110" width="300" height="160" rx="10" fill="#f6fbf6" stroke="#84d494" strokeWidth="3" />
      <rect x="60" y="150" width="70" height="120" rx="8" fill="#eef8ef" stroke="#84d494" strokeWidth="3" />
      <rect x="390" y="150" width="70" height="120" rx="8" fill="#eef8ef" stroke="#84d494" strokeWidth="3" />
      {Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 6 }).map((_, c) => <rect key={`${r}-${c}`} x={130 + c * 45} y={128 + r * 40} width="32" height="26" rx="4" fill="url(#glass)" opacity=".85" />),
      )}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={75} y={168 + r * 32} width="40" height="20" rx="3" fill="url(#glass)" opacity=".7" />
          <rect x={405} y={168 + r * 32} width="40" height="20" rx="3" fill="url(#glass)" opacity=".7" />
        </g>
      ))}
      <rect x="235" y="225" width="50" height="45" rx="4" fill="#1b6e30" />
      <path d="M200 110 260 70 320 110Z" fill="#1f8a39" />
      <path d="M210 52 260 36 310 52 260 68Z" fill="#164824" />
      <path d="M232 60v10c0 5 12 9 28 9s28-4 28-9V60" fill="#1a572a" />
      <circle cx="40" cy="245" r="26" fill="#4fbb66" />
      <rect x="37" y="250" width="6" height="22" fill="#1b6e30" />
      <circle cx="485" cy="240" r="30" fill="#2ca447" />
      <rect x="482" y="250" width="6" height="22" fill="#1b6e30" />
    </svg>
  );
}

function Institutions() {
  return (
    <section id="instituciones" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Soluciones institucionales</Eyebrow>
          <H2 accent="universidades.">Para colegios, docentes y</H2>
          <p className="mt-4 max-w-md text-muted">Potencia la enseñanza de las matemáticas con nuestra plataforma de última generación: aulas, reportes, brechas de aprendizaje y un copiloto IA para docentes.</p>
          <a href="#contacto" className="btn-secondary mt-8">
            Saber más <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <SchoolIllustration />
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const email = String(f.get("email") ?? "").trim();
    const role = String(f.get("role") ?? "");
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !role) {
      setError("Completa tu nombre, un correo válido y quién eres.");
      return;
    }
    setError("");
    setSent(true);
  };
  const field = "w-full rounded-full border border-white/15 bg-white/10 py-3 pl-11 pr-4 text-white outline-none placeholder:text-white/60 focus:border-brand-300";
  return (
    <section id="contacto" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-950 to-[#06180b] p-8 text-white sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />
          <h2 className="relative text-3xl font-extrabold">Ponte en contacto</h2>
          <p className="relative mt-1 text-brand-100">Resuelve tus dudas o agenda una demostración.</p>
          {sent ? (
            <div className="relative mt-8 flex items-center gap-3 rounded-2xl bg-white/10 p-5 animate-pop" role="status">
              <CircleCheck className="h-8 w-8 text-brand-300" aria-hidden="true" />
              <div>
                <div className="font-bold">¡Gracias! Recibimos tus datos.</div>
                <div className="text-sm text-brand-100">Te escribiremos pronto para coordinar la demostración.</div>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="relative mt-8 grid items-center gap-4 md:grid-cols-[1.4fr_1fr]" noValidate>
              <div className="space-y-3">
                <label className="relative block">
                  <span className="sr-only">Nombre completo</span>
                  <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" aria-hidden="true" />
                  <input name="name" placeholder="Nombre completo" autoComplete="name" className={field} />
                </label>
                <label className="relative block">
                  <span className="sr-only">Correo</span>
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" aria-hidden="true" />
                  <input name="email" type="email" placeholder="Correo" autoComplete="email" className={field} />
                </label>
                <label className="relative block">
                  <span className="sr-only">Soy…</span>
                  <Users className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" aria-hidden="true" />
                  <select name="role" defaultValue="" className={`${field} appearance-none [&>option]:text-ink`}>
                    <option value="" disabled>
                      Soy…
                    </option>
                    <option>Estudiante</option>
                    <option>Madre / Padre</option>
                    <option>Docente</option>
                    <option>Colegio o institución</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" aria-hidden="true" />
                </label>
                {error && (
                  <p role="alert" className="text-sm font-semibold text-orange-300">
                    {error}
                  </p>
                )}
              </div>
              <button type="submit" className="flex items-center justify-center gap-3 rounded-3xl bg-gradient-to-br from-brand-400 to-emerald-500 px-6 py-6 text-left text-lg font-extrabold text-white shadow-[var(--shadow-glow)] transition hover:brightness-110 active:scale-[0.98]">
                <CalendarCheck className="h-8 w-8 shrink-0" aria-hidden="true" />
                Agendar demostración <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
        <div className="flex flex-col justify-center rounded-[2rem] bg-gradient-to-br from-brand-800 to-brand-950 p-8 text-white">
          <Logo light />
          <p className="mt-5 text-lg font-semibold text-brand-100">
            Matemáticas sin límites.
            <br />
            Un futuro de posibilidades.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs font-semibold text-brand-100">
            {[
              { icon: <ShieldCheck className="h-6 w-6" />, label: "Seguro y confiable" },
              { icon: <BarChart3 className="h-6 w-6" />, label: "Resultados comprobados" },
              { icon: <Users className="h-6 w-6" />, label: "Miles de alumnos" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center gap-2">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-brand-300 ring-1 ring-white/15">{b.icon}</span>
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-6 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-950 px-6 py-5 text-sm text-brand-100">
        <span>© {new Date().getFullYear()} MentorIA Math. Todos los derechos reservados.</span>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal">
          <a href="#contacto" className="hover:text-white">
            Términos de uso
          </a>
          <a href="#contacto" className="hover:text-white">
            Política de privacidad
          </a>
          <a href="#contacto" className="hover:text-white">
            Contáctanos
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function Landing() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Levels />
        <Method />
        <ProgressShowcase />
        <Institutions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
