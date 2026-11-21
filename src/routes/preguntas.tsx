import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Kicker } from "@/components/ui";
import { FAQ } from "@/lib/faq";
import { pageHead } from "@/lib/seo";

const SITE = "https://lacajaclara.com.ar";

export const Route = createFileRoute("/preguntas")({
  head: () =>
    pageHead({
      title: "Preguntas frecuentes sobre sueldo, aguinaldo y monotributo — Caja Clara",
      description:
        "Respuestas cortas sobre el neto, Ganancias, el aguinaldo, el monotributo, el alquiler y qué guarda el sitio.",
      path: "/preguntas",
      keywords: ["preguntas frecuentes", "sueldo neto", "monotributo", "aguinaldo", "Caja Clara"],
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a.join(" ") },
        })),
        url: `${SITE}/preguntas`,
        inLanguage: "es-AR",
      },
    }),
  component: PreguntasPage,
});

function PreguntasPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-8 md:px-6">
        <Kicker>Preguntas</Kicker>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Lo que se repite</h1>
        <p className="mt-4 leading-relaxed">
          Respuestas cortas. El desarrollo, con el ejemplo numérico, está en las{" "}
          <Link to="/guias" className="text-brass">
            guías
          </Link>{" "}
          y debajo de cada calculadora. Si el número no coincide con tu recibo o con ARCA, manda el documento.
        </p>
        <div className="mt-8 space-y-8">
          {FAQ.map((item) => (
            <section key={item.q}>
              <h2 className="font-serif text-2xl leading-snug">{item.q}</h2>
              {item.a.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-3 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-10 text-sm leading-relaxed text-muted">
          Fuentes de las alícuotas:{" "}
          <Link to="/legal" className="text-brass">
            Aviso y fuentes
          </Link>
          . Quién publica y cómo se verifica un dato:{" "}
          <Link to="/nosotros" className="text-brass">
            Quiénes somos
          </Link>
          .
        </p>
      </article>
    </Shell>
  );
}
