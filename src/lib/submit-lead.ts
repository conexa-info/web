import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { CONTACT } from "@/data/site";
import { HONEYPOT, MIN_FILL_MS } from "@/lib/spam";

// Delivers a form submission to the team. Runs only on the server, in parallel:
//  - Email through Resend: RESEND_API_KEY, RESEND_FROM (sender on a domain verified
//    in Resend) and CONEXA_PREFERENCES_TO (inbox; defaults to the public contact email).
//  - A row in a Google Sheet: SHEETS_WEBHOOK_URL + SHEETS_WEBHOOK_SECRET
//    (see scripts/google-sheets-webhook.gs for the sheet side).
// The submission counts as delivered when at least one channel accepted it.

const MAX_FIELDS = 30;

const input = z.object({
  kind: z.enum(["brand", "creator"]),
  // Count the keys before Zod walks the record, so an oversized payload is
  // rejected without validating every entry.
  fields: z
    .custom<Record<string, unknown>>(
      (v) =>
        typeof v === "object" &&
        v !== null &&
        !Array.isArray(v) &&
        Object.keys(v).length <= MAX_FIELDS,
    )
    .pipe(z.record(z.string().regex(/^[a-z][a-z_]{0,39}$/), z.string().max(2000))),
  // Milliseconds the visitor spent on the form before sending it. No upper limit:
  // someone may leave the tab open for days and then send it.
  elapsed: z.number().int().nonnegative(),
});

// --- Spam protection -------------------------------------------------------
// The browser already drops obvious bots; these checks repeat that on the
// server, where a script calling the endpoint directly can't skip them.

// Sliding window per client IP, plus a cap for the whole instance. The state
// lives in memory, so it is per server instance: it slows a flood down, and
// Vercel's firewall is the place for a hard, global limit.
const WINDOW_MS = 10 * 60 * 1000;
const PER_IP = 5;
const PER_INSTANCE = 60;
const hits = new Map<string, number[]>();
let instanceHits: number[] = [];

function clientIp(): string {
  const forwarded =
    getRequestHeader("x-real-ip") ??
    getRequestHeader("x-vercel-forwarded-for") ??
    getRequestHeader("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

/** Records one submission; false when the IP or the instance is over its limit. */
export function allowSubmission(ip: string, now = Date.now()): boolean {
  const since = now - WINDOW_MS;
  instanceHits = instanceHits.filter((t) => t > since);
  const mine = (hits.get(ip) ?? []).filter((t) => t > since);
  if (mine.length >= PER_IP || instanceHits.length >= PER_INSTANCE) {
    hits.set(ip, mine);
    return false;
  }
  mine.push(now);
  hits.set(ip, mine);
  instanceHits.push(now);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => t > since)) hits.delete(k);
  }
  return true;
}

export function resetSubmissionLimits() {
  hits.clear();
  instanceHits = [];
}

/** Column / email labels, in the order they appear in the sheet. */
const LABELS: Record<string, string> = {
  full_name: "Nombre",
  artistic_name: "Nombre artístico",
  company: "Empresa",
  email: "Email",
  whatsapp: "WhatsApp",
  website: "Web",
  talent: "Talento",
  market: "Mercado",
  country: "País",
  city: "Ciudad",
  instagram_user: "Instagram",
  tiktok_user: "TikTok",
  other_url: "Otro link",
  followers: "Seguidores",
  categories: "Categorías",
  description: "Descripción",
  featured_url: "Contenido destacado",
  extra: "Extra",
  locale: "Idioma",
};

const TIMEOUT_MS = 10000;
const env = (...names: string[]) => names.map((n) => process.env[n]).find(Boolean);

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

function labelled(fields: Record<string, string>): [string, string][] {
  const known = Object.keys(LABELS).filter((k) => fields[k]);
  const rest = Object.keys(fields).filter((k) => !(k in LABELS) && fields[k]);
  return [...known, ...rest].map((k) => [LABELS[k] ?? k, fields[k]!]);
}

async function sendEmail(kind: "brand" | "creator", f: Record<string, string>): Promise<boolean> {
  const key = env("RESEND_API_KEY");
  if (!key) return false;
  const to = env("CONEXA_PREFERENCES_TO", "LEADS_NOTIFY_TO") || CONTACT.email;
  const from = env("RESEND_FROM", "LEADS_NOTIFY_FROM") || "Conexa <onboarding@resend.dev>";
  const who =
    kind === "brand"
      ? `${f["company"] ?? ""} (${f["full_name"] ?? ""})`
      : `${f["artistic_name"] ?? ""} (${f["full_name"] ?? ""})`;
  const subject =
    kind === "brand" ? `Nueva consulta de marca: ${who}` : `Nueva postulación de creador: ${who}`;
  const rows = labelled(f)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      reply_to: f["email"] || undefined,
      html: `<h2 style="font-family:sans-serif">${esc(subject)}</h2><table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) console.error("[lead] email failed", res.status, await res.text());
  return res.ok;
}

async function appendRow(kind: "brand" | "creator", f: Record<string, string>): Promise<boolean> {
  const url = env("SHEETS_WEBHOOK_URL");
  if (!url) return false;
  const row: Record<string, string> = {
    Fecha: new Date().toLocaleString("es-AR", { timeZone: "America/Argentina/Buenos_Aires" }),
  };
  for (const [k, v] of labelled(f)) row[k] = v;
  // Apps Script answers POST with a redirect to the result; fetch follows it.
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      secret: env("SHEETS_WEBHOOK_SECRET") ?? "",
      sheet: kind === "brand" ? "Marcas" : "Creadores",
      row,
    }),
    redirect: "follow",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const body = await res.text();
  const ok = res.ok && /"ok"\s*:\s*true/.test(body);
  if (!ok) console.error("[lead] sheet failed", res.status, body.slice(0, 300));
  return ok;
}

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => input.parse(d))
  .handler(async ({ data }) => {
    // Bots get the same answer as people, so they can't tell they were caught.
    if (data.fields[HONEYPOT] || data.elapsed < MIN_FILL_MS) {
      console.warn("[lead] dropped as spam");
      return { ok: true, emailed: false, saved: false };
    }
    if (!allowSubmission(clientIp())) {
      console.warn("[lead] rate limited");
      return { ok: false, emailed: false, saved: false, limited: true };
    }
    const settle = (p: Promise<boolean>) =>
      p.catch((err: unknown) => {
        console.error("[lead] channel threw", err);
        return false;
      });
    const [emailed, saved] = await Promise.all([
      settle(sendEmail(data.kind, data.fields)),
      settle(appendRow(data.kind, data.fields)),
    ]);
    return { ok: emailed || saved, emailed, saved };
  });
