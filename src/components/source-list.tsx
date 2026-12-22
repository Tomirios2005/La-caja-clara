import type { Source } from "@/lib/sources";

export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <section className="mt-8">
      <h2 className="font-serif text-2xl">Fuentes</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
        {sources.map((source) => (
          <li key={source.href}>
            <a href={source.href} className="text-brass" target="_blank" rel="noopener">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
