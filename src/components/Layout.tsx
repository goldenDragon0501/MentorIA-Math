import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Bell,
  BookOpen,
  Bot,
  ChevronDown,
  Home,
  LogOut,
  PencilLine,
  Search,
  Settings,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { student } from "../data/student";

const nav = [
  { to: "/panel", label: "Inicio", icon: Home, end: true },
  { to: "/ruta", label: "Mi ruta", icon: BookOpen },
  { to: "/tutor", label: "Tutor IA", icon: Bot },
  { to: "/practicar", label: "Practicar", icon: PencilLine },
  { to: "/progreso", label: "Mi progreso", icon: TrendingUp },
  { to: "/logros", label: "Logros", icon: Trophy },
  { to: "/ajustes", label: "Ajustes", icon: Settings },
];

const mobileNav = nav.filter((n) => ["/panel", "/ruta", "/practicar", "/tutor", "/progreso"].includes(n.to));

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
        <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
          <path d="M12 48V18l20 18 20-18v30" fill="none" stroke="#b7f5c2" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="text-lg font-extrabold text-white">MentorIA</div>
          <div className="text-sm font-bold text-brand-300">Math</div>
        </div>
      )}
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="relative hidden w-64 shrink-0 overflow-hidden bg-gradient-to-b from-brand-700 via-brand-800 to-brand-900 p-5 text-white lg:flex lg:flex-col">
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
      <Logo />
      <nav className="mt-10 flex flex-col gap-1.5" aria-label="Navegación principal">
        {nav.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-gradient-to-r from-brand-400 to-brand-500 text-white shadow-[var(--shadow-glow)]"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="relative mt-auto rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
        <div className="text-4xl font-extrabold text-brand-300">π</div>
        <p className="mt-1 text-sm font-semibold text-white/90">Sueña. Aprende. Supérate.</p>
      </div>
    </aside>
  );
}

function UserMenu() {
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
    <div className="relative" ref={ref}>
      <button
        className="flex items-center gap-2 rounded-full p-1 pr-2 hover:bg-white/70"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-bold text-white ring-2 ring-white">
          {student.name[0]}
        </span>
        <ChevronDown className="h-4 w-4 text-muted" aria-hidden="true" />
      </button>
      {open && (
        <div role="menu" className="card absolute right-0 z-30 mt-2 w-56 p-2 animate-pop">
          <div className="px-3 py-2">
            <div className="font-bold">{student.fullName}</div>
            <div className="text-xs text-muted">{student.level}</div>
          </div>
          <NavLink role="menuitem" to="/ajustes" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-brand-50">
            <Settings className="h-4 w-4" aria-hidden="true" /> Ajustes
          </NavLink>
          <NavLink role="menuitem" to="/login" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50">
            <LogOut className="h-4 w-4" aria-hidden="true" /> Cerrar sesión
          </NavLink>
        </div>
      )}
    </div>
  );
}

function Topbar() {
  return (
    <header className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6 lg:px-8 lg:pt-6">
      <div className="lg:hidden">
        <div className="flex items-center gap-2 rounded-2xl bg-brand-700 px-3 py-2">
          <Logo compact />
          <span className="font-extrabold text-white">MentorIA</span>
        </div>
      </div>
      <label className="relative hidden max-w-sm flex-1 md:block lg:ml-auto">
        <span className="sr-only">Buscar temas</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          placeholder="Buscar temas…"
          className="w-full rounded-full border border-white bg-white/80 py-2.5 pl-11 pr-4 text-sm shadow-[var(--shadow-card)] outline-none placeholder:text-muted focus:border-brand-300"
        />
      </label>
      <div className="flex items-center gap-2">
        <button className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-white/70" aria-label="Notificaciones (3 nuevas)">
          <Bell className="h-5 w-5 text-brand-700" aria-hidden="true" />
          <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-red-500 text-[10px] font-bold text-white">3</span>
        </button>
        <UserMenu />
      </div>
    </header>
  );
}

function MobileNav() {
  return (
    <nav
      className="fixed inset-x-3 bottom-3 z-20 flex justify-around rounded-3xl border border-white/80 bg-white/90 p-1.5 shadow-[var(--shadow-card)] backdrop-blur lg:hidden"
      aria-label="Navegación"
    >
      {mobileNav.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-[11px] font-semibold transition ${
              isActive ? "bg-brand-600 text-white" : "text-muted"
            }`
          }
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar />
        <main className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-10">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
