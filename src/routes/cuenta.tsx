import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ACCOUNT_EVENT, GoogleSignIn } from "@/components/account-button";
import { LicenseKey } from "@/components/license-key";
import { Shell } from "@/components/shell";
import { Button, Kicker } from "@/components/ui";
import { accountState, updateProfile } from "@/lib/account.functions";
import { formatArs } from "@/lib/money";
import { createCheckout } from "@/lib/mp.functions";
import { getLicensePlan, GESTION_PRO, planIncludes } from "@/lib/software";

export const Route = createFileRoute("/cuenta")({
  validateSearch: (search: Record<string, unknown>) => ({
    comprar: typeof search.comprar === "string" ? search.comprar : "",
  }),
  head: () => ({
    meta: [{ title: "Mi cuenta — Caja Clara" }, { name: "robots", content: "noindex" }],
  }),
  component: CuentaPage,
});

type State = Awaited<ReturnType<typeof accountState>>;
type ProfileForm = { nombre: string; negocio: string; documento: string; telefono: string };

const EMPTY: ProfileForm = { nombre: "", negocio: "", documento: "", telefono: "" };

function CuentaPage() {
  const { comprar } = Route.useSearch();
  const plan = getLicensePlan(comprar);
  const [state, setState] = useState<State | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    accountState()
      .then((next) => {
        setState(next);
        setFailed(false);
      })
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    load();
    window.addEventListener(ACCOUNT_EVENT, load);
    return () => window.removeEventListener(ACCOUNT_EVENT, load);
  }, [load]);

  const onSignedIn = useCallback(() => load(), [load]);

  return (
    <Shell>
      <section className="mx-auto max-w-2xl px-4 py-10">
        <Kicker>Cuenta</Kicker>
        <h1 className="mt-2 font-serif text-4xl">
          {plan ? `Comprar ${GESTION_PRO.name}` : "Mi cuenta"}
        </h1>

        {plan ? (
          <div className="mt-4 rounded-lg border border-line bg-surface p-4">
            <p className="text-xs uppercase tracking-widest text-muted">Licencia elegida</p>
            <p className="mt-1 font-serif text-2xl">{plan.name}</p>
            <p className="mt-1 font-serif text-3xl tabular-nums">{formatArs(plan.price)}</p>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              {planIncludes(plan).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link
              to="/gestion-pro"
              hash="planes"
              className="mt-2 inline-flex min-h-11 items-center text-sm text-brass"
            >
              Volver a Gestión Pro
            </Link>
          </div>
        ) : null}

        {failed ? (
          <p className="mt-6 text-bad">No se pudo leer la cuenta. Recargá la página.</p>
        ) : null}
        {!state && !failed ? <p className="mt-6 text-muted">Cargando…</p> : null}

        {state && !state.email ? (
          <div className="mt-6 space-y-3">
            <p className="leading-relaxed">
              {plan
                ? "Para comprar, entrá con tu cuenta de Google. La clave de licencia queda guardada ahí, así la podés volver a ver cuando quieras."
                : "Entrá con tu cuenta de Google para ver tus datos y tus licencias."}
            </p>
            <GoogleSignIn clientId={state.clientId} onSignedIn={onSignedIn} />
          </div>
        ) : null}

        {state?.email ? (
          <>
            <p className="mt-6 text-sm text-muted">
              Sesión de <span className="font-medium text-ink">{state.email}</span>
            </p>
            <ProfileEditor
              key={JSON.stringify(state.profile)}
              initial={state.profile ?? EMPTY}
              complete={state.profileComplete}
              onSaved={load}
            />
            {plan && state.profileComplete ? <Checkout planId={plan.id} /> : null}
            <Licenses licenses={state.licenses} />
          </>
        ) : null}
      </section>
    </Shell>
  );
}

function ProfileEditor({
  initial,
  complete,
  onSaved,
}: {
  initial: ProfileForm;
  complete: boolean;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<ProfileForm>(initial);
  const [editing, setEditing] = useState(!complete);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!editing) {
    return (
      <div className="mt-6 rounded-lg border border-line bg-surface p-4">
        <p className="text-xs uppercase tracking-widest text-muted">Tus datos</p>
        <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted">Nombre</dt>
          <dd className="break-words">{initial.nombre}</dd>
          <dt className="text-muted">Negocio</dt>
          <dd className="break-words">{initial.negocio}</dd>
          <dt className="text-muted">CUIT o DNI</dt>
          <dd className="tabular-nums">{initial.documento}</dd>
          <dt className="text-muted">Teléfono</dt>
          <dd className="tabular-nums">{initial.telefono}</dd>
        </dl>
        <button
          type="button"
          className="mt-2 min-h-11 text-sm text-brass"
          onClick={() => setEditing(true)}
        >
          Editar datos
        </button>
      </div>
    );
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await updateProfile({ data: form });
      if (!res.ok) {
        setError(
          res.reason === "incomplete"
            ? "Completá todos los campos."
            : res.reason === "documento"
              ? "Revisá el CUIT o DNI."
              : res.reason === "telefono"
                ? "Revisá el teléfono, con código de área."
                : res.reason === "login"
                  ? "La sesión se cerró. Volvé a entrar."
                  : "No se pudieron guardar los datos.",
        );
        return;
      }
      setEditing(false);
      onSaved();
    } catch {
      setError("No se pudieron guardar los datos.");
    } finally {
      setBusy(false);
    }
  }

  const field = (
    name: keyof ProfileForm,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <label className="block">
      <span className="text-sm">{label}</span>
      <input
        {...props}
        required
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className="mt-1 w-full rounded-lg border border-line bg-bg px-3 py-3 outline-none focus:border-brass"
      />
    </label>
  );

  return (
    <form onSubmit={save} className="mt-6 space-y-4 rounded-lg border border-line bg-surface p-4">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted">Tus datos</p>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          Van en la licencia y los usamos para identificarte si necesitás soporte o recuperar la
          clave.
        </p>
      </div>
      {field("nombre", "Nombre y apellido", { autoComplete: "name", maxLength: 120 })}
      {field("negocio", "Nombre del negocio", { autoComplete: "organization", maxLength: 120 })}
      {field("documento", "CUIT o DNI", { inputMode: "numeric", maxLength: 20 })}
      {field("telefono", "Teléfono", {
        type: "tel",
        autoComplete: "tel",
        maxLength: 30,
        placeholder: "249 412 3456",
      })}
      {error ? <p className="text-sm text-bad">{error}</p> : null}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={busy}>
          {busy ? "Guardando…" : "Guardar datos"}
        </Button>
        {complete ? (
          <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
            Cancelar
          </Button>
        ) : null}
      </div>
    </form>
  );
}

function Checkout({ planId }: { planId: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pay() {
    setBusy(true);
    setError("");
    try {
      const res = await createCheckout({
        data: { productId: planId, origin: window.location.origin },
      });
      if (!res.ok) {
        setError(
          res.reason === "missing_token"
            ? "Mercado Pago todavía no está conectado en el servidor."
            : res.reason === "login_required"
              ? "La sesión se cerró. Volvé a entrar."
              : res.reason === "profile_required"
                ? "Completá tus datos antes de pagar."
                : res.detail || "No se pudo abrir el pago.",
        );
        setBusy(false);
        return;
      }
      window.location.href = res.url;
    } catch {
      setError("No se pudo abrir el pago.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-6">
      <Button className="w-full" onClick={pay} disabled={busy}>
        {busy ? "Abriendo Mercado Pago…" : "Pagar con Mercado Pago"}
      </Button>
      <p className="mt-2 text-xs leading-relaxed text-muted">
        Al confirmarse el pago, la clave aparece en pantalla y queda guardada abajo, en Tus
        licencias.
      </p>
      {error ? <p className="mt-2 text-sm text-bad">{error}</p> : null}
    </div>
  );
}

function Licenses({ licenses }: { licenses: State["licenses"] }) {
  return (
    <div className="mt-10">
      <h2 className="font-serif text-2xl">Tus licencias</h2>
      {licenses.length === 0 ? (
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Todavía no hay licencias en esta cuenta.{" "}
          <Link to="/gestion-pro" className="text-brass">
            Ver {GESTION_PRO.name}
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-4 space-y-4">
          {licenses.map((row) => {
            const plan = getLicensePlan(row.productId);
            const expired = row.expiresAt !== null && row.expiresAt * 1000 < Date.now();
            return (
              <li key={row.key} className="rounded-lg border border-line bg-surface p-4">
                <p className="text-sm font-medium">
                  {GESTION_PRO.name}
                  {plan ? `: ${plan.name}` : ""}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Comprada el {new Date(row.createdAt).toLocaleDateString("es-AR")} ·{" "}
                  {row.expiresAt === null
                    ? "Sin vencimiento"
                    : `${expired ? "Venció" : "Vence"} el ${new Date(row.expiresAt * 1000).toLocaleDateString("es-AR")}`}{" "}
                  · Operación {row.paymentId}
                </p>
                <div className="mt-2">
                  <LicenseKey value={row.key} compact />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
