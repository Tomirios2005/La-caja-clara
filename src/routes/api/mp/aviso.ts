import { createFileRoute } from "@tanstack/react-router";
import { handlePaymentNotice } from "@/lib/mp-notice.server";

/**
 * notification_url de los cobros de licencias. Mercado Pago manda
 * ?type=payment&data.id=123 (o topic=payment&id=123) y/o un JSON con
 * { type, data: { id } }. Siempre responde 200 para que no reintente de más.
 */
async function handle(request: Request) {
  const url = new URL(request.url);
  let type = url.searchParams.get("type") || url.searchParams.get("topic") || "";
  let id = url.searchParams.get("data.id") || url.searchParams.get("id") || "";
  if (request.method === "POST") {
    const body = (await request.json().catch(() => null)) as {
      type?: string;
      action?: string;
      data?: { id?: unknown };
    } | null;
    if (body) {
      type = type || body.type || "";
      id = id || String(body.data?.id ?? "");
    }
  }
  if (type === "payment" && id) {
    try {
      await handlePaymentNotice(id);
    } catch {
      /* Mercado Pago reintenta; /pago y la cuenta también entregan la clave. */
    }
  }
  return new Response("ok", { status: 200 });
}

export const Route = createFileRoute("/api/mp/aviso")({
  server: {
    handlers: {
      GET: ({ request }) => handle(request),
      POST: ({ request }) => handle(request),
    },
  },
});
