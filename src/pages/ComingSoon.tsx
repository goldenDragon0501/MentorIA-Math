import { Link } from "react-router-dom";
import { Mascot } from "../components/Mascot";

export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="card mx-auto max-w-lg p-10 text-center animate-fade-up">
      <Mascot mood="thinking" className="mx-auto w-36" />
      <h1 className="mt-4 text-2xl font-extrabold">{title}</h1>
      <p className="mt-2 text-muted">Estamos preparando esta sección para ti.</p>
      <Link to="/panel" className="btn-primary mt-6">
        Volver al inicio
      </Link>
    </div>
  );
}
