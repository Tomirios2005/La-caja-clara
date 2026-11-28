import { Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export function NotFound() {
  return (
    <Shell>
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-6">
        <p className="text-xs uppercase tracking-widest text-muted">Error 404</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Esta página no existe</h1>
        <p className="mt-4 leading-relaxed text-muted">
          El enlace puede estar mal escrito o la página se movió. Desde acá podés volver a las
          calculadoras o leer las guías.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link to="/" className="inline-flex min-h-11 items-center font-medium text-brass">
            Ir al inicio
          </Link>
          <Link to="/guias" className="inline-flex min-h-11 items-center font-medium text-brass">
            Ver las guías
          </Link>
        </div>
      </section>
    </Shell>
  );
}
