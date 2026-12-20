import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, CalendarDays, ChevronDown, CircleCheck, Clock, Mail, Menu, PlayCircle, Rocket, ShieldCheck, Star, User, Users, X } from "lucide-react";
import { ProgressRing } from "../components/ui";

/* Landing page — same structure as the "Matemática sem limites" design, in the MentorIA green. */

const img = (name: string) => `/landing/${name}.png`;

type NavItem = { label: string; href?: string; items?: { label: string; href: string }[] };

const nav: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  {
    label: "Recursos",
    items: [
      { label: "Tutor IA", href: "#metodologia" },
      { label: "Seguimiento del progreso", href: "#progreso" },
      { label: "Iniciar sesión", href: "/login" },
    ],
  },
  {
    label: "Para quién",
    items: [
      { label: "Primaria", href: "#rutas" },
      { label: "Secundaria", href: "#rutas" },
      { label: "Preuniversitaria", href: "#rutas" },
      { label: "Universitaria", href: "#rutas" },
    ],
  },
  {
    label: "Instituciones",
    items: [
      { label: "Colegios", href: "#instituciones" },
      { label: "Universidades", href: "#instituciones" },
      { label: "Agendar demostración", href: "#contacto" },
    ],
  },
  { label: "Nosotros", href: "#contacto" },
];

function NavLinkOrAnchor({ href, className, children, onClick }: { href: string; className: string; children: ReactNode; onClick?: () => void }) {
  return href.startsWith("/") ? (
    <Link to={href} className={className} onClick={onClick}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  const id = light ? "lg-l" : "lg-d";
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4fbb66" />
            <stop offset="1" stopColor="#1b6e30" />
          </linearGradient>
        </defs>
        <path d="M10 52V14l22 20 22-20v38" fill="none" stroke={`url(#${id})`} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`text-left text-lg font-extrabold leading-[1.05] ${light ? "text-white" : "text-ink"}`}>
        MentorIA
        <br />
        Math
      </span>
    </span>
  );
}

function Dropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-ink hover:bg-white/70" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {item.label} <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <div className="card w-56 p-2 animate-pop">
            {item.items!.map((s) => (
              <NavLinkOrAnchor key={s.label} href={s.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-brand-50">
                {s.label}
              </NavLinkOrAnchor>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-40 mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
      <a href="#inicio" aria-label="MentorIA Math, inicio">
        <Logo />
      </a>
      <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
        {nav.map((n, i) =>
          n.items ? (
            <Dropdown key={n.label} item={n} />
          ) : (
            <a key={n.label} href={n.href} className={`rounded-full px-4 py-2 text-sm font-semibold ${i === 0 ? "bg-brand-100 text-brand-800" : "text-ink hover:bg-white/70"}`}>
              {n.label}
            </a>
          ),
        )}
      </nav>
      <Link to="/login" className="btn-primary hidden sm:inline-flex">
        Empezar gratis <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      <button className="grid h-10 w-10 place-items-center rounded-xl bg-white/70 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menú" aria-expanded={open}>
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <div className="card absolute inset-x-4 top-full z-50 p-2 lg:hidden animate-pop">
          {nav
            .flatMap((n) => (n.items ? n.items : [{ label: n.label, href: n.href! }]))
            .map((s) => (
              <NavLinkOrAnchor key={s.label + s.href} href={s.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2.5 font-semibold hover:bg-brand-50">
                {s.label}
              </NavLinkOrAnchor>
            ))}
          <Link to="/login" className="btn-primary m-2 flex">
            Empezar gratis
          </Link>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative">
      {/* student illustration from the design, anchored top-right as in the original */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[58%] md:block" aria-hidden="true">
        <img src={img("hero-student")} alt="" className="h-full w-full object-cover object-left-top [mask-image:linear-gradient(to_right,transparent,black_14%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-6 md:min-h-[27rem] md:pb-20">
        <div className="max-w-xl md:max-w-[44%]">
          <h1 className="text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl">
            Las matemáticas nunca fueron tan{" "}
            <span className="relative inline-block text-brand-600">
              inteligentes
              <svg viewBox="0 0 300 16" className="absolute -bottom-2 left-0 w-full" aria-hidden="true">
                <path d="M3 12C90 3 210 3 297 9" fill="none" stroke="var(--color-brand-500)" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>
          <p className="mt-6 text-lg leading-snug text-ink/80">
            Aprende a tu ritmo. Descubre tu potencial.
            <br />
            Evoluciona con inteligencia artificial.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/login" className="btn-primary px-6 py-3">
              <Rocket className="h-4 w-4" aria-hidden="true" /> Empezar gratis <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href="#metodologia" className="btn border border-brand-200 bg-white/90 px-6 py-3 text-ink shadow-[var(--shadow-card)] hover:bg-white">
              <PlayCircle className="h-5 w-5 text-brand-600" aria-hidden="true" /> Conocer la plataforma
            </a>
          </div>
        </div>
        <img src={img("hero-student")} alt="Estudiante aprendiendo matemáticas con MentorIA" className="mt-8 w-full rounded-3xl md:hidden" />
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink/70">
      <span className="h-0.5 w-5 rounded bg-brand-500" />
      {children}
    </div>
  );
}

function H2({ children, accent }: { children: ReactNode; accent: string }) {
  return (
    <h2 className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl">
      {children} <span className="text-brand-600">{accent}</span>
    </h2>
  );
}

const levels = [
  { icon: "nivel-primaria", name: "Primaria", text: "Construyendo bases sólidas" },
  { icon: "nivel-secundaria", name: "Secundaria", text: "Avanzando con confianza" },
  { icon: "nivel-preu", name: "Preuniversitaria", text: "Rumbo a la universidad" },
  { icon: "nivel-superior", name: "Universitaria", text: "Desafíos aún mayores" },
];

function Levels() {
  return (
    <section id="rutas" className="relative scroll-mt-6 bg-gradient-to-r from-transparent via-brand-100/60 to-brand-200/70 py-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-[1fr_2.5fr]">
        <div>
          <Eyebrow>Rutas de aprendizaje</Eyebrow>
          <H2 accent="todas las etapas.">Un camino completo para</H2>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {levels.map((l) => (
            <Link
              key={l.name}
              to="/login"
              className="group relative flex min-h-44 flex-col rounded-3xl border border-white/80 bg-white/55 p-4 shadow-[var(--shadow-card)] backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/75"
            >
              <img src={img(l.icon)} alt="" className="h-20 w-auto self-center object-contain" />
              <span className="mt-auto text-base font-extrabold leading-tight">{l.name}</span>
              <span className="mt-1 pr-9 text-xs text-ink/70">{l.text}</span>
              <span className="absolute bottom-4 right-4 grid h-8 w-8 place-items-center rounded-full bg-brand-500 text-white shadow-[var(--shadow-glow)] transition group-hover:translate-x-0.5">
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
  { name: "Diagnóstico", text: "Identificamos tus necesidades" },
  { name: "Personalización", text: "Creamos un plan a tu medida" },
  { name: "Aprendizaje guiado", text: "Contenido interactivo y atractivo" },
  { name: "Validación", text: "Compruebas tu progreso" },
  { name: "Evolución", text: "Alcanzas nuevos niveles" },
];

function Method() {
  return (
    <section id="metodologia" className="scroll-mt-6 py-10">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-[1fr_3.2fr]">
        <div>
          <Eyebrow>Nuestra metodología</Eyebrow>
          <H2 accent="5 etapas.">Aprendizaje inteligente en</H2>
        </div>
        <ol className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.name} className="relative flex flex-col items-center text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-white/80 shadow-[var(--shadow-card)]">
                <img src={img(`paso-${i + 1}`)} alt="" className="h-16 w-16 object-contain" />
              </span>
              {i < steps.length - 1 && <ArrowRight className="absolute -right-4 top-8 hidden h-5 w-5 text-brand-500 lg:block" aria-hidden="true" />}
              <span className="mt-3 text-sm font-extrabold">
                {i + 1}. {s.name}
              </span>
              <span className="mt-0.5 text-xs text-ink/70">{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProgressSection() {
  return (
    <section id="progreso" className="scroll-mt-6 py-10">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="rounded-[2rem] border border-white/80 bg-gradient-to-br from-white/80 to-brand-100/70 p-6 shadow-xl backdrop-blur-md">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <img src={img("avatar-maria")} alt="María" className="h-16 w-16 rounded-full ring-4 ring-white" />
              <div>
                <div className="text-2xl font-extrabold">¡Hola, María!</div>
                <div className="text-sm text-ink/70">Tu progreso sigue increíble.</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1.5 text-sm font-bold text-brand-800 ring-1 ring-brand-200">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" /> Nivel 15
            </span>
          </div>
          <div className="mt-4 grid items-center gap-5 sm:grid-cols-[auto_1fr_auto]">
            <ProgressRing value={92} size={130} stroke={16}>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-brand-800">92%</div>
                <div className="text-[10px] font-semibold text-ink/60">de progreso</div>
              </div>
            </ProgressRing>
            <ul className="space-y-4 text-sm">
              {[
                { icon: <CircleCheck className="h-5 w-5 fill-brand-500 text-white" />, label: "Actividades completadas", value: "28" },
                { icon: <CircleCheck className="h-5 w-5 fill-brand-500 text-white" />, label: "Aciertos", value: "94%" },
                { icon: <Clock className="h-5 w-5 text-brand-600" />, label: "Tiempo estudiado", value: "15h" },
              ].map((r) => (
                <li key={r.label} className="flex items-center gap-2 font-semibold">
                  {r.icon}
                  <span className="flex-1">{r.label}</span>
                  <span>{r.value}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-white bg-white/70 p-4 text-center shadow-[var(--shadow-card)]">
              <div className="text-xs font-semibold text-ink/70">Recomendación de hoy:</div>
              <div className="mt-2 flex items-center justify-center gap-2 text-left font-extrabold leading-tight">
                <span className="text-2xl" aria-hidden="true">
                  💡
                </span>
                <span>
                  Geometría
                  <br />
                  Espacial
                </span>
              </div>
              <Link to="/login" className="btn-primary mt-3 w-full py-2">
                Continuar <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <div className="relative">
          <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl">
            Sigue tu
            <br />
            progreso en
            <br />
            <span className="text-brand-600">tiempo real.</span>
          </h2>
          <p className="mt-4 max-w-xs text-ink/80">Mira tus logros, recibe recomendaciones personalizadas y evoluciona aún más.</p>
          <img src={img("barras")} alt="" aria-hidden="true" className="ml-auto mt-4 w-64 sm:absolute sm:-bottom-10 sm:right-0 sm:mt-0" />
        </div>
      </div>
    </section>
  );
}

function Institutions() {
  return (
    <section id="instituciones" className="relative scroll-mt-6 overflow-hidden py-10">
      <img src={img("colegio")} alt="" aria-hidden="true" className="pointer-events-none absolute right-0 top-0 hidden h-full w-[68%] object-cover object-left lg:block" />
      <div className="relative mx-auto max-w-7xl px-5 lg:min-h-[17rem]">
        <div className="max-w-md">
          <Eyebrow>Soluciones institucionales</Eyebrow>
          <h2 className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl">
            Para colegios, docentes y <span className="text-brand-600">universidades.</span>
          </h2>
          <p className="mt-4 text-ink/80">Potencia la enseñanza de las matemáticas con nuestra plataforma de última generación.</p>
          <a href="#contacto" className="btn mt-6 border border-brand-300 bg-white/80 text-ink hover:bg-white">
            Saber más <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <img src={img("colegio")} alt="" aria-hidden="true" className="mt-6 w-full rounded-3xl lg:hidden" />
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
    if (!String(f.get("name") ?? "").trim() || !/^\S+@\S+\.\S+$/.test(String(f.get("email") ?? "")) || !f.get("role")) {
      setError("Completa tu nombre, un correo válido y quién eres.");
      return;
    }
    setError("");
    setSent(true);
  };
  const field = "w-full rounded-2xl border border-white/15 bg-white/10 py-3 pl-11 pr-4 text-white outline-none placeholder:text-white/70 focus:border-brand-300";
  return (
    <section id="contacto" className="relative scroll-mt-6 px-5 pt-6">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-brand-300/60 via-emerald-200/40 to-transparent blur-2xl" />
      <div className="relative mx-auto grid max-w-7xl lg:grid-cols-[1.9fr_1fr]">
        <div className="rounded-t-[2rem] bg-gradient-to-br from-brand-900 to-brand-950 p-8 text-white lg:rounded-l-[2rem] lg:rounded-tr-none">
          <h2 className="text-3xl font-extrabold">Ponte en contacto</h2>
          <p className="mt-1 text-white/85">Resuelve tus dudas o agenda una demostración.</p>
          {sent ? (
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white/10 p-5 animate-pop" role="status">
              <CircleCheck className="h-8 w-8 text-brand-300" aria-hidden="true" />
              <div>
                <div className="font-bold">¡Gracias! Recibimos tus datos.</div>
                <div className="text-sm text-white/80">Te escribiremos pronto para coordinar la demostración.</div>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 grid items-center gap-5 md:grid-cols-[1.5fr_1fr]" noValidate>
              <div className="space-y-3">
                <label className="relative block">
                  <span className="sr-only">Nombre completo</span>
                  <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-300" aria-hidden="true" />
                  <input name="name" placeholder="Nombre completo" autoComplete="name" className={field} />
                </label>
                <label className="relative block">
                  <span className="sr-only">Correo</span>
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-300" aria-hidden="true" />
                  <input name="email" type="email" placeholder="Correo" autoComplete="email" className={field} />
                </label>
                <label className="relative block">
                  <span className="sr-only">Soy…</span>
                  <select name="role" defaultValue="" className={`${field} appearance-none pl-4 [&>option]:text-ink`}>
                    <option value="" disabled>
                      Soy…
                    </option>
                    <option>Estudiante</option>
                    <option>Madre / Padre</option>
                    <option>Docente</option>
                    <option>Colegio o institución</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" aria-hidden="true" />
                </label>
                {error && (
                  <p role="alert" className="text-sm font-semibold text-orange-300">
                    {error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-3 rounded-3xl bg-gradient-to-br from-brand-400 to-emerald-500 px-5 py-6 text-left font-extrabold text-white shadow-[0_10px_40px_-8px_rgb(79_187_102/0.8)] transition hover:brightness-110 active:scale-[0.98]"
              >
                <CalendarDays className="h-9 w-9 shrink-0" aria-hidden="true" />
                <span>
                  Agendar
                  <br />
                  demostración →
                </span>
              </button>
            </form>
          )}
        </div>
        <div className="flex flex-col items-center justify-center rounded-b-[2rem] border-t border-white/10 bg-gradient-to-br from-brand-900 to-brand-950 p-8 text-center text-white lg:rounded-r-[2rem] lg:rounded-bl-none lg:border-l lg:border-t-0">
          <Logo light />
          <p className="mt-4 font-semibold text-white/90">
            Matemáticas sin límites.
            <br />
            Un futuro de posibilidades.
          </p>
          <div className="mt-5 grid grid-cols-3 gap-4 text-xs font-semibold">
            {[
              { icon: <ShieldCheck className="h-5 w-5" />, label: "Seguro y confiable" },
              { icon: <BarChart3 className="h-5 w-5" />, label: "Resultados comprobados" },
              { icon: <Users className="h-5 w-5" />, label: "Miles de alumnos" },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-brand-300 ring-1 ring-white/20">{b.icon}</span>
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const social = [
  { label: "YouTube", d: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3Z" },
  { label: "Instagram", d: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" },
  { label: "LinkedIn", d: "M4 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm-2 6h4v12H2Zm7 0h3.8v1.7A4.2 4.2 0 0 1 16.6 9C20.4 9 21 11.5 21 14.7V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9Z" },
];

function Footer() {
  return (
    <footer className="relative bg-brand-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm">
        <span className="text-white/90">© {new Date().getFullYear()} MentorIA Math. Todos los derechos reservados.</span>
        <nav className="flex items-center gap-3 text-white/90" aria-label="Legal">
          <a href="#contacto" className="hover:text-white">
            Términos de uso
          </a>
          <span className="text-white/40">|</span>
          <a href="#contacto" className="hover:text-white">
            Política de privacidad
          </a>
          <span className="text-white/40">|</span>
          <a href="#contacto" className="hover:text-white">
            Contáctanos
          </a>
        </nav>
        <div className="flex gap-2">
          {social.map((s) => (
            <a key={s.label} href="#contacto" aria-label={s.label} className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 hover:bg-white/20">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d={s.d} fillRule="evenodd" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function Landing() {
  return (
    <div className="overflow-x-hidden bg-gradient-to-b from-brand-50 via-white to-brand-50">
      <Header />
      <main>
        <Hero />
        <Levels />
        <Method />
        <ProgressSection />
        <Institutions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
