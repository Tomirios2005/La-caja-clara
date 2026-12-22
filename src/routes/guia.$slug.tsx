import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { AdSlot } from "@/components/ad-slot";
import { SourceList } from "@/components/source-list";
import { Shell } from "@/components/shell";
import { AUTHOR, formatDate } from "@/lib/author";
import { liveText } from "@/lib/live-text";
import { getGuide, MOVED_GUIDES } from "@/lib/guides";
import { pageHead } from "@/lib/seo";

const SITE = "https://lacajaclara.com.ar";

export const Route = createFileRoute("/guia/$slug")({
  beforeLoad: ({ params }) => {
    const moved = MOVED_GUIDES[params.slug];
    if (moved) throw redirect({ href: moved, statusCode: 301 });
  },
  loader: ({ params }) => {
    if (!getGuide(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const guide = getGuide(params.slug);
    return pageHead({
      title: `${guide?.title ?? "Guía"} — Caja Clara`,
      description:
        guide?.dek ?? "Guía de Caja Clara sobre sueldos, monotributo e inflación en Argentina.",
      path: `/guia/${params.slug}`,
      noindex: !guide,
      keywords: [guide?.title ?? "guía", "sueldo", "monotributo", "IPC", "Argentina"],
      jsonLd: guide
        ? {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.dek,
            inLanguage: "es-AR",
            mainEntityOfPage: `${SITE}/guia/${guide.slug}`,
            ...(guide.published ? { datePublished: guide.published } : {}),
            ...((guide.updated ?? guide.published)
              ? { dateModified: guide.updated ?? guide.published }
              : {}),
            author: AUTHOR.name
              ? { "@type": "Person", name: AUTHOR.name, url: `${SITE}/nosotros` }
              : { "@type": "Organization", name: "Caja Clara", url: `${SITE}/nosotros` },
            publisher: { "@type": "Organization", name: "Caja Clara", url: `${SITE}/` },
          }
        : undefined,
    });
  },
  component: GuiaPage,
  notFoundComponent: GuiaInexistente,
});

function GuiaInexistente() {
  return (
    <Shell>
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-3xl">Esa guía no está</h1>
        <Link to="/guias" className="mt-4 inline-flex min-h-11 items-center text-brass">
          Ver las guías
        </Link>
      </section>
    </Shell>
  );
}

function GuiaPage() {
  const { slug } = Route.useParams();
  const guide = getGuide(slug);
  if (!guide) return null;
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-8 md:px-6">
        <p className="text-xs uppercase tracking-widest text-muted">{guide.minutes} min</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">{guide.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">{guide.dek}</p>
        <GuideByline published={guide.published} updated={guide.updated} />
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Es información general, no asesoramiento. Si no coincide con tu recibo, tu contrato o tu constancia de ARCA,
          vale el documento.
        </p>
        {guide.sections.map((section) => (
          <section key={section.h} className="mt-8">
            <h2 className="font-serif text-2xl">{section.h}</h2>
            {section.paragraphs.map((para) => (
              <p key={para.slice(0, 40)} className="mt-3 leading-relaxed">
                {liveText(para)}
              </p>
            ))}
            {section.items ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                {section.items.map((item) => (
                  <li key={item.slice(0, 40)}>{liveText(item)}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <SourceList sources={guide.sources} />
        <nav className="mt-10 border-t border-line pt-6" aria-label="Relacionado">
          <p className="text-xs uppercase tracking-widest text-muted">Seguir</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to={guide.calculator.to} className="text-brass">
                {guide.calculator.label}
              </Link>
            </li>
            {guide.related.map((item) => (
              <li key={item.slug}>
                <Link to="/guia/$slug" params={{ slug: item.slug }} className="text-brass">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/guias" className="text-brass">
                Todas las guías
              </Link>
            </li>
            <li>
              <Link to="/preguntas" className="text-brass">
                Preguntas frecuentes
              </Link>
            </li>
          </ul>
        </nav>
        <div className="mt-8">
          <AdSlot slot={0} />
        </div>
      </article>
    </Shell>
  );
}

function GuideByline({ published, updated }: { published?: string; updated?: string }) {
  if (!AUTHOR.name && !published) return null;
  const showUpdated = updated && updated !== published;
  return (
    <p className="mt-4 text-sm text-muted">
      {AUTHOR.name ? (
        <>
          Por{" "}
          <Link to="/nosotros" className="text-brass">
            {AUTHOR.name}
          </Link>
          {published ? " · " : null}
        </>
      ) : null}
      {published ? <time dateTime={published}>Publicado el {formatDate(published)}</time> : null}
      {showUpdated ? (
        <>
          {" · "}
          <time dateTime={updated}>Actualizado el {formatDate(updated)}</time>
        </>
      ) : null}
    </p>
  );
}
