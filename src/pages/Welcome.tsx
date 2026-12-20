import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Check, Compass, Eye, EyeOff, Target } from "lucide-react";
import { Mascot } from "../components/Mascot";

function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="text-2xl font-extrabold">
          MentorIA <span className="text-brand-300">Math</span>
        </div>
        <div>
          <Mascot cap className="w-64 animate-float" />
          <h2 className="mt-6 max-w-md text-4xl font-extrabold leading-tight">
            Matemáticas con más <span className="text-brand-300">confianza.</span>
          </h2>
          <p className="mt-3 max-w-md text-brand-100">Un tutor inteligente que te acompaña paso a paso, a tu ritmo.</p>
        </div>
        <div className="text-sm text-brand-200">Sueña. Aprende. Supérate.</div>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}

export function Login() {
  const nav = useNavigate();
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || pass.length < 4) {
      setError("Revisa tu correo y contraseña.");
      return;
    }
    nav("/bienvenida");
  };
  return (
    <AuthShell>
      <div className="card p-8 animate-fade-up">
        <Mascot className="mx-auto w-24 lg:hidden" />
        <h1 className="text-2xl font-extrabold">Iniciar sesión</h1>
        <p className="mt-1 text-muted">Usa el correo de tu colegio.</p>
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <label className="block">
            <span className="text-sm font-semibold">Correo</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu.nombre@colegio.edu"
              autoComplete="email"
              className="mt-1 w-full rounded-xl border border-brand-100 bg-white px-4 py-3 outline-none focus:border-brand-400"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Contraseña</span>
            <div className="relative mt-1">
              <input
                type={show ? "text" : "password"}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                autoComplete="current-password"
                className="w-full rounded-xl border border-brand-100 bg-white px-4 py-3 pr-12 outline-none focus:border-brand-400"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </label>
          {error && (
            <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
              {error}
            </p>
          )}
          <button type="submit" className="btn-primary w-full py-3">
            Entrar
          </button>
        </form>
      </div>
    </AuthShell>
  );
}

const goals = [5, 10, 20];

export function Onboarding() {
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState(10);

  const screens = [
    {
      icon: <Mascot mood="cheer" className="mx-auto w-40 animate-float" />,
      title: "¡Hola, bienvenido!",
      text: "Practica matemáticas paso a paso con tu tutor.",
      body: null,
      cta: "Empezar",
    },
    {
      icon: (
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-brand-100 text-brand-700">
          <Compass className="h-12 w-12" aria-hidden="true" />
        </div>
      ),
      title: "Un diagnóstico corto",
      text: "10 preguntas para saber por dónde empezar. Sin nota.",
      body: null,
      cta: "Comenzar diagnóstico",
    },
    {
      icon: (
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-brand-100 text-brand-700">
          <Target className="h-12 w-12" aria-hidden="true" />
        </div>
      ),
      title: "Elige tu meta diaria",
      text: "Puedes cambiarla cuando quieras.",
      body: (
        <div className="mt-6 space-y-3" role="radiogroup" aria-label="Meta diaria">
          {goals.map((g) => (
            <button
              key={g}
              role="radio"
              aria-checked={goal === g}
              onClick={() => setGoal(g)}
              className={`flex w-full items-center justify-between rounded-2xl border-2 p-4 font-bold transition ${
                goal === g ? "border-brand-500 bg-brand-50" : "border-brand-100 bg-white hover:border-brand-300"
              }`}
            >
              {g} minutos
              {goal === g && <Check className="h-5 w-5 text-brand-600" aria-hidden="true" />}
            </button>
          ))}
        </div>
      ),
      cta: "Listo",
    },
  ];
  const s = screens[step];

  return (
    <AuthShell>
      <div className="card p-8 text-center" key={step}>
        <div className="mb-8 flex justify-center gap-2" aria-label={`Paso ${step + 1} de ${screens.length}`}>
          {screens.map((_, i) => (
            <span key={i} className={`h-2 rounded-full transition-all ${i === step ? "w-8 bg-brand-500" : i < step ? "w-2 bg-brand-400" : "w-2 bg-brand-100"}`} />
          ))}
        </div>
        <div className="animate-fade-up">
          {s.icon}
          <h1 className="mt-6 text-2xl font-extrabold">{s.title}</h1>
          <p className="mt-2 text-muted">{s.text}</p>
          {s.body}
        </div>
        <button
          className="btn-primary mt-8 w-full py-3"
          onClick={() => {
            if (step === 1) nav("/practicar");
            else if (step < screens.length - 1) setStep(step + 1);
            else nav("/panel");
          }}
        >
          {s.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        {step === 1 && (
          <button className="btn-ghost mt-2 w-full" onClick={() => setStep(2)}>
            Hacerlo más tarde
          </button>
        )}
        {step === 0 && (
          <Link to="/panel" className="btn-ghost mt-2 w-full">
            Saltar
          </Link>
        )}
      </div>
    </AuthShell>
  );
}
