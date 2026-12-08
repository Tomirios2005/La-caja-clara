import { addLicense, envValue, kv, readUser } from "@/lib/account-store";
import { getLicensePlan, type LicensePlan } from "@/lib/software";

export type LicenseOutcome =
  | { ok: true; key: string; expiresAt: number | null; account: string }
  | { ok: false; reason: "not_configured" | "api_error" | "unknown_plan"; detail: string };

type LicenseRecord = {
  key: string;
  paymentId: string;
  productId: string;
  account: string;
  expiresAt: number | null;
  issuedAt: string;
};

type Fetcher = { fetch(input: string, init?: RequestInit): Promise<Response> };

const DEFAULT_URL = "https://licencias.lacajaclara.com.ar";
const KEY_RE = /^GP(-[A-Z2-9]{5}){4}$/;

/** Usa el service binding LICENCIAS (Worker a Worker) si está; si no, la URL pública. */
function licensesApi() {
  const bag = (globalThis as { __env__?: Record<string, unknown> }).__env__;
  const binding = bag?.LICENCIAS as Fetcher | undefined;
  const base = (envValue("LICENSE_API_URL") || DEFAULT_URL).replace(/\/+$/, "");
  const token = envValue("LICENSE_ADMIN_TOKEN");
  const call = (path: string, init?: RequestInit) =>
    binding && typeof binding.fetch === "function"
      ? binding.fetch(`${base}${path}`, init)
      : fetch(`${base}${path}`, init);
  return { call, token };
}

type ServerLicense = { clave?: string; notas?: string; vence?: number | null; mensaje?: string };

/**
 * Entrega la licencia de un pago aprobado y la guarda en la cuenta que compró.
 * Es idempotente: un pago da siempre la misma clave. Primero mira KV; si no
 * está, busca en el servidor de licencias una creada con la nota `mp:<pago>`;
 * recién después crea una. Lo llaman /pago y el aviso de Mercado Pago.
 */
export async function fulfillLicense(input: {
  paymentId: string;
  productId: string;
  account: string;
  payerEmail: string;
}): Promise<LicenseOutcome> {
  const plan = getLicensePlan(input.productId);
  if (!plan) return { ok: false, reason: "unknown_plan", detail: "" };

  const store = kv();
  const cacheKey = `lic:${input.paymentId}`;
  const saved = store ? ((await store.get(cacheKey, "json")) as LicenseRecord | null) : null;
  if (saved?.key) {
    if (saved.account) await attach(saved.account, saved);
    return { ok: true, key: saved.key, expiresAt: saved.expiresAt ?? null, account: saved.account };
  }

  const issued = await issue(plan, input);
  if (!issued.ok) return issued;

  const record: LicenseRecord = {
    key: issued.key,
    paymentId: input.paymentId,
    productId: input.productId,
    account: input.account,
    expiresAt: issued.expiresAt,
    issuedAt: new Date().toISOString(),
  };
  if (store) await store.put(cacheKey, JSON.stringify(record));
  if (input.account) await attach(input.account, record);
  return { ok: true, key: issued.key, expiresAt: issued.expiresAt, account: input.account };
}

async function attach(account: string, record: LicenseRecord) {
  await addLicense(account, {
    key: record.key,
    productId: record.productId,
    paymentId: record.paymentId,
    createdAt: record.issuedAt,
    expiresAt: record.expiresAt,
  });
}

async function issue(
  plan: LicensePlan,
  input: { paymentId: string; account: string; payerEmail: string },
): Promise<
  { ok: true; key: string; expiresAt: number | null } | Extract<LicenseOutcome, { ok: false }>
> {
  const api = licensesApi();
  if (!api.token) return { ok: false, reason: "not_configured", detail: "" };
  const headers = {
    Authorization: `Bearer ${api.token}`,
    "Content-Type": "application/json; charset=utf-8",
  };
  const note = `mp:${input.paymentId}`;

  try {
    const list = await api.call("/admin/licencias", { headers });
    if (list.ok) {
      const rows = (await list.json().catch(() => [])) as ServerLicense[];
      const found = (Array.isArray(rows) ? rows : []).find(
        (row) => (row.notas ?? "").split(" · ")[0] === note,
      );
      if (found?.clave && KEY_RE.test(found.clave)) {
        return { ok: true, key: found.clave, expiresAt: found.vence ?? null };
      }
    }

    const user = input.account ? await readUser(input.account) : null;
    const profile = user?.profile;
    const cliente = profile
      ? `${profile.negocio} (${profile.nombre})`
      : input.payerEmail || `Mercado Pago ${input.paymentId}`;
    const notes = [
      note,
      profile ? `doc ${profile.documento}` : "",
      profile ? `tel ${profile.telefono}` : "",
      input.account ? `cuenta ${input.account}` : "",
    ]
      .filter(Boolean)
      .join(" · ");

    const res = await api.call("/admin/licencias", {
      method: "POST",
      headers,
      body: JSON.stringify({
        cliente,
        email: user?.email || input.payerEmail,
        plan: plan.plan,
        max_maquinas: plan.maxMachines,
        ...(plan.days > 0 ? { dias: plan.days } : {}),
        notas: notes,
      }),
    });
    const json = (await res.json().catch(() => ({}))) as ServerLicense;
    if (!res.ok || !json.clave || !KEY_RE.test(json.clave)) {
      return {
        ok: false,
        reason: "api_error",
        detail: (json.mensaje || `HTTP ${res.status}`).slice(0, 200),
      };
    }
    return { ok: true, key: json.clave, expiresAt: json.vence ?? null };
  } catch {
    return {
      ok: false,
      reason: "api_error",
      detail: "No se pudo contactar al servidor de licencias.",
    };
  }
}
