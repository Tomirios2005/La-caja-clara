import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { accountState, signInGoogle, signOutGoogle } from "@/lib/account.functions";
import { grantEntitlement, readReceipts } from "@/lib/entitlements";
import { claimReceipts } from "@/lib/mp.functions";

type GoogleAccounts = {
  accounts: {
    id: {
      initialize: (opts: {
        client_id: string;
        callback: (resp: { credential: string }) => void;
      }) => void;
      renderButton: (el: HTMLElement, opts: Record<string, string>) => void;
    };
  };
};

/** Avisa al resto de la página que la sesión cambió (entrar, salir, datos). */
export const ACCOUNT_EVENT = "cajaclara-account";

/** Botón de Google. Al entrar guarda la sesión, recupera compras y llama a onSignedIn. */
export function GoogleSignIn({
  clientId,
  onSignedIn,
}: {
  clientId: string;
  onSignedIn: (email: string) => void;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!clientId) return;
    let cancel = false;
    const win = window as Window & { google?: GoogleAccounts };
    function render() {
      if (cancel || !slot.current || !win.google) return;
      slot.current.replaceChildren();
      win.google.accounts.id.initialize({
        client_id: clientId,
        callback: (resp) => {
          signInGoogle({ data: { credential: resp.credential } })
            .then(async (res) => {
              if (!res.ok) {
                setNote(
                  res.reason === "missing_client"
                    ? "Falta GOOGLE_CLIENT_ID en Cloudflare."
                    : "Google no aceptó el ingreso.",
                );
                return;
              }
              for (const id of res.products) grantEntitlement(id);
              const receipts = readReceipts().map((row) => row.paymentId);
              if (receipts.length) {
                const claimed = await claimReceipts({ data: { paymentIds: receipts } });
                for (const id of claimed.products) grantEntitlement(id);
              }
              window.dispatchEvent(new Event(ACCOUNT_EVENT));
              onSignedIn(res.email);
            })
            .catch(() => setNote("No se pudo entrar."));
        },
      });
      win.google.accounts.id.renderButton(slot.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "signin_with",
        width: "240",
      });
    }
    if (win.google) {
      render();
      return () => {
        cancel = true;
      };
    }
    let script = document.getElementById("google-gsi") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "google-gsi";
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", render);
    return () => {
      cancel = true;
      script?.removeEventListener("load", render);
    };
  }, [clientId, onSignedIn]);

  if (!clientId) {
    return (
      <p className="text-sm leading-relaxed text-muted">
        El ingreso con Google se prende con el secreto GOOGLE_CLIENT_ID en Cloudflare.
      </p>
    );
  }
  return (
    <div>
      <div ref={slot} className="min-h-11" />
      {note ? <p className="mt-2 text-sm text-bad">{note}</p> : null}
    </div>
  );
}

export function AccountButton() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [clientId, setClientId] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const sync = () =>
      accountState()
        .then((state) => {
          setClientId(state.clientId);
          setEmail(state.email);
          for (const id of state.products) grantEntitlement(id);
        })
        .catch(() => setClientId(""));
    sync();
    window.addEventListener(ACCOUNT_EVENT, sync);
    return () => window.removeEventListener(ACCOUNT_EVENT, sync);
  }, []);

  return (
    <div className="relative">
      <button
        type="button"
        className="min-h-11 text-sm text-muted hover:text-ink"
        onClick={() => setOpen((v) => !v)}
      >
        {email ? email.split("@")[0] : "Entrar"}
      </button>
      {open ? (
        <div className="absolute right-0 z-30 mt-2 w-72 rounded-lg border border-line bg-surface p-4 shadow-sm">
          {email ? (
            <div className="space-y-2">
              <p className="text-sm leading-relaxed">
                Sesión de <span className="font-medium">{email}</span>.
              </p>
              <Link
                to="/cuenta"
                search={{ comprar: "" }}
                className="flex min-h-11 items-center text-sm text-brass"
              >
                Mi cuenta y licencias
              </Link>
              <button
                type="button"
                className="min-h-11 text-sm text-muted hover:text-ink"
                onClick={() => {
                  signOutGoogle()
                    .then(() => {
                      setEmail("");
                      setOpen(false);
                      window.dispatchEvent(new Event(ACCOUNT_EVENT));
                    })
                    .catch(() => setNote("No se pudo salir."));
                }}
              >
                Salir
              </button>
            </div>
          ) : (
            <GoogleSignIn
              clientId={clientId}
              onSignedIn={(value) => {
                setEmail(value);
                setOpen(false);
              }}
            />
          )}
          {note ? <p className="mt-2 text-sm text-bad">{note}</p> : null}
        </div>
      ) : null}
    </div>
  );
}
