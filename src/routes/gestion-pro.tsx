import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Kicker } from "@/components/ui";
import { formatArs } from "@/lib/money";
import { pageHead } from "@/lib/seo";
import { GESTION_PRO, LICENSE_PLANS, planIncludes } from "@/lib/software";

const SITE = "https://lacajaclara.com.ar";

export const Route = createFileRoute("/gestion-pro")({
  head: () =>
    pageHead({
      title: "Gestión Pro, punto de venta para Windows — Caja Clara",
      description: `${GESTION_PRO.blurb} Probalo gratis ${GESTION_PRO.trialDays} días.`,
      path: "/gestion-pro",
      keywords: ["punto de venta", "software de gestión", "stock", "caja", "Windows", "Argentina"],
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: GESTION_PRO.name,
        operatingSystem: "Windows 10, Windows 11",
        applicationCategory: "BusinessApplication",
        description: GESTION_PRO.blurb,
        url: `${SITE}/gestion-pro`,
        inLanguage: "es-AR",
        offers: LICENSE_PLANS.map((plan) => ({
          "@type": "Offer",
          name: plan.name,
          price: plan.price,
          priceCurrency: "ARS",
        })),
      },
    }),
  component: GestionProPage,
});

function GestionProPage() {
  const { trialUrl, trialVersion, trialDays, features, requirements } = GESTION_PRO;

  return (
    <Shell>
      <article className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        <Kicker>Software</Kicker>
        <h1 className="mt-2 font-serif text-4xl leading-tight md:text-5xl">{GESTION_PRO.name}</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{GESTION_PRO.blurb}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section
            id="prueba"
            className="rounded-lg border border-line bg-surface p-4"
            aria-labelledby="prueba-h"
          >
            <p className="text-xs uppercase tracking-widest text-muted">Sin pagar</p>
            <h2 id="prueba-h" className="mt-1 font-serif text-3xl">
              Prueba gratis
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {trialDays} días en una PC, con todas las funciones menos las cajas en red. No pide
              tarjeta ni registro. Cuando termina, el programa queda en solo lectura hasta que
              cargues una licencia: no perdés lo que cargaste.
            </p>
            {trialUrl ? (
              <a
                href={trialUrl}
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brass px-4 font-medium text-brass-ink hover:opacity-90"
                download
              >
                Descargar para Windows{trialVersion ? ` (v${trialVersion})` : ""}
              </a>
            ) : (
              <p className="mt-4 rounded-lg border border-line px-3 py-3 text-sm text-muted">
                La descarga se publica en los próximos días.
              </p>
            )}
          </section>

          <section className="rounded-lg border border-line bg-surface p-4">
            <p className="text-xs uppercase tracking-widest text-muted">Licencia</p>
            <h2 className="mt-1 font-serif text-3xl">Para seguir vendiendo</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Pagás una vez por el período, con Mercado Pago. La clave aparece al confirmarse el
              pago y queda guardada en tu cuenta. La compra pide entrar con Google y cargar los
              datos del negocio.
            </p>
            <a
              href="#planes"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-line px-4 font-medium hover:border-brass"
            >
              Ver los planes
            </a>
          </section>
        </div>

        <section id="planes" className="mt-10 scroll-mt-20">
          <h2 className="font-serif text-2xl">Planes</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {LICENSE_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="flex flex-col rounded-lg border border-line bg-surface p-4"
              >
                <p className="font-serif text-xl">{plan.name}</p>
                <p className="mt-1 font-serif text-3xl tabular-nums">{formatArs(plan.price)}</p>
                <ul className="mt-3 flex-1 space-y-1 text-sm text-muted">
                  {planIncludes(plan).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link
                  to="/cuenta"
                  search={{ comprar: plan.id }}
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-brass px-4 font-medium text-brass-ink hover:opacity-90"
                >
                  Comprar
                </Link>
              </div>
            ))}
          </div>
        </section>

        {features.length ? (
          <section className="mt-10">
            <h2 className="font-serif text-2xl">Qué hace</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              {features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-10">
          <h2 className="font-serif text-2xl">Cómo se activa</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed">
            <li>Elegís un plan, entrás con Google y cargás los datos del negocio.</li>
            <li>
              Pagás con Mercado Pago. Al volver aparece la clave, y queda guardada en Mi cuenta.
            </li>
            <li>En la PC principal, abrí Gestión Pro y andá a Configuración › Licencia.</li>
            <li>
              Pegá la clave y confirmá. Si ya venías usando la prueba, seguís con los mismos datos.
            </li>
          </ol>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Si cerraste la página antes de copiarla, la clave está en{" "}
            <Link to="/cuenta" search={{ comprar: "" }} className="text-brass">
              Mi cuenta
            </Link>
            , entrando con la misma cuenta de Google. Si algo no funciona, escribí a
            hola@lacajaclara.com.ar.
          </p>
        </section>

        {requirements.length ? (
          <section className="mt-10">
            <h2 className="font-serif text-2xl">Requisitos</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              {requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </Shell>
  );
}
