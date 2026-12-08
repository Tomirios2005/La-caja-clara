import { createServerFn } from "@tanstack/react-start";
import {
  createSession,
  destroySession,
  googleClientId,
  profileComplete,
  readSession,
  saveProfile,
  type Profile,
} from "@/lib/account-store";

const COOKIE = "cc_session";

async function cookieJar() {
  return import("@tanstack/react-start/server");
}

async function currentSession() {
  const { getCookie } = await cookieJar();
  return readSession(getCookie(COOKIE) ?? "");
}

function cookieOptions(maxAge: number) {
  return { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/", maxAge };
}

export const accountState = createServerFn({ method: "GET" }).handler(async () => {
  const session = await currentSession();
  return {
    clientId: googleClientId(),
    email: session?.email ?? "",
    products: session?.products ?? [],
    profile: session?.profile ?? null,
    profileComplete: profileComplete(session?.profile),
    licenses: [...(session?.licenses ?? [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  };
});

const clean = (value: unknown, max: number) =>
  String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export const updateProfile = createServerFn({ method: "POST" })
  .validator((data: unknown): Profile => {
    if (!data || typeof data !== "object") throw new Error("Datos inválidos");
    const d = data as Record<string, unknown>;
    const profile: Profile = {
      nombre: clean(d.nombre, 120),
      negocio: clean(d.negocio, 120),
      documento: clean(d.documento, 20).replace(/[^\d-]/g, ""),
      telefono: clean(d.telefono, 30).replace(/[^\d+ ()-]/g, ""),
    };
    return profile;
  })
  .handler(async ({ data }) => {
    if (!profileComplete(data)) return { ok: false as const, reason: "incomplete" as const };
    if (data.documento.replace(/\D/g, "").length < 7)
      return { ok: false as const, reason: "documento" as const };
    if (data.telefono.replace(/\D/g, "").length < 8)
      return { ok: false as const, reason: "telefono" as const };
    const session = await currentSession();
    if (!session) return { ok: false as const, reason: "login" as const };
    const saved = await saveProfile(session.sub, data);
    return saved
      ? { ok: true as const, reason: "" as const }
      : { ok: false as const, reason: "storage" as const };
  });

export const signInGoogle = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (!data || typeof data !== "object") throw new Error("Datos inválidos");
    const credential = String((data as { credential?: unknown }).credential ?? "").trim();
    if (!credential || credential.length > 4000) throw new Error("Datos inválidos");
    return { credential };
  })
  .handler(async ({ data }) => {
    const clientId = googleClientId();
    if (!clientId)
      return {
        ok: false as const,
        reason: "missing_client" as const,
        email: "",
        products: [] as string[],
      };
    const infoRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(data.credential)}`,
    );
    if (!infoRes.ok)
      return {
        ok: false as const,
        reason: "rejected" as const,
        email: "",
        products: [] as string[],
      };
    const info = (await infoRes.json()) as {
      aud?: string;
      sub?: string;
      email?: string;
      email_verified?: string | boolean;
    };
    const verified = info.email_verified === true || info.email_verified === "true";
    if (!info.sub || !info.email || info.aud !== clientId || !verified) {
      return {
        ok: false as const,
        reason: "rejected" as const,
        email: "",
        products: [] as string[],
      };
    }
    const sessionId = await createSession(info.sub, info.email);
    if (!sessionId)
      return {
        ok: false as const,
        reason: "storage" as const,
        email: "",
        products: [] as string[],
      };
    const { setCookie } = await cookieJar();
    setCookie(COOKIE, sessionId, cookieOptions(60 * 60 * 24 * 30));
    const session = await readSession(sessionId);
    return {
      ok: true as const,
      reason: "" as const,
      email: info.email,
      products: session?.products ?? [],
    };
  });

export const signOutGoogle = createServerFn({ method: "POST" }).handler(async () => {
  const { getCookie, setCookie } = await cookieJar();
  await destroySession(getCookie(COOKIE) ?? "");
  setCookie(COOKIE, "", cookieOptions(0));
  return { ok: true };
});
