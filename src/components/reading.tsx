import { Link } from "@tanstack/react-router";
import { liveText } from "@/lib/live-text";
import { RATES } from "@/lib/rates";
import type { Source } from "@/lib/sources";
import { SourceList } from "@/components/source-list";

export type ExampleRow = { label: string; value: string };

export type ProseSection = {
  h: string;
  paragraphs: string[];
  items?: string[];
  example?: { title: string; rows: ExampleRow[] };
};

export type Follow =
  | {
      label: string;
      to:
        | "/sueldo"
        | "/aguinaldo"
        | "/alquiler"
        | "/inflacion"
        | "/monotributo"
        | "/freelance"
        | "/comparar"
        | "/guias"
        | "/preguntas"
        | "/legal"
        | "/nosotros";
    }
  | { label: string; to: "/guia/$slug"; slug: string };

export function Reading({
  sections,
  follow,
  sources,
}: {
  sections: ProseSection[];
  follow?: Follow[];
  sources?: Source[];
}) {
  return (
    <div className="mt-12 border-t border-line pt-10">
      <p className="text-xs uppercase tracking-widest text-muted">Cómo está hecha la cuenta · {RATES.vigencia}</p>
      <div className="mt-6 space-y-8">
        {sections.map((section) => (
          <section key={section.h}>
            <h2 className="font-serif text-2xl leading-snug">{section.h}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="mt-3 leading-relaxed">
                {liveText(paragraph)}
              </p>
            ))}
            {section.items ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
                {section.items.map((item) => (
                  <li key={item.slice(0, 48)}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.example ? (
              <div className="mt-4 rounded-lg border border-line bg-surface p-4">
                <p className="font-serif text-xl">{liveText(section.example.title)}</p>
                <dl className="mt-3 divide-y divide-line">
                  {section.example.rows.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4 py-2 text-sm">
                      <dt className="text-muted">{row.label}</dt>
                      <dd className="tabular-nums">{liveText(row.value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </section>
        ))}
      </div>
      {sources ? <SourceList sources={sources} /> : null}
      {follow && follow.length > 0 ? (
        <nav className="mt-8" aria-label="Seguir leyendo">
          <p className="text-xs uppercase tracking-widest text-muted">Seguir leyendo</p>
          <ul className="mt-3 flex flex-col gap-2">
            {follow.map((item) => (
              <li key={item.label}>
                {item.to === "/guia/$slug" ? (
                  <Link to="/guia/$slug" params={{ slug: item.slug }} className="text-brass">
                    {item.label}
                  </Link>
                ) : (
                  <Link to={item.to} className="text-brass">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
