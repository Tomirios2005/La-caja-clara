import { createFileRoute } from "@tanstack/react-router";
import { GESTION_PRO } from "@/lib/software";

type R2Object = {
  body: ReadableStream;
  size: number;
  httpEtag: string;
  uploaded: Date;
};
type R2Bucket = { get(key: string): Promise<R2Object | null> };

/**
 * Descargas públicas desde el bucket R2 (binding DESCARGAS). El instalador
 * pesa más de lo que admiten los assets estáticos del Worker (25 MiB).
 * /descargas/gestion-pro siempre apunta a la última versión publicada.
 */
async function serve(archivo: string, head: boolean) {
  const bag = (globalThis as { __env__?: Record<string, unknown> }).__env__;
  const bucket = bag?.DESCARGAS as R2Bucket | undefined;
  const key = archivo === "gestion-pro" ? GESTION_PRO.trialFile : archivo;
  if (!bucket || !key || !/^[\w.-]+\.exe$/.test(key)) {
    return new Response("No encontrado", { status: 404 });
  }
  const object = await bucket.get(key);
  if (!object) return new Response("No encontrado", { status: 404 });
  return new Response(head ? null : object.body, {
    headers: {
      "Content-Type": "application/vnd.microsoft.portable-executable",
      "Content-Disposition": `attachment; filename="${key}"`,
      "Content-Length": String(object.size),
      ETag: object.httpEtag,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export const Route = createFileRoute("/descargas/$archivo")({
  server: {
    handlers: {
      GET: ({ params }) => serve(params.archivo, false),
      HEAD: ({ params }) => serve(params.archivo, true),
    },
  },
});
