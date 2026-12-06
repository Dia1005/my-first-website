import type { APIRoute } from 'astro';
import { contactSchema } from '../../lib/validations';
import { rateLimit } from '../../lib/rate-limit';
import { isTelegramDeliveryConfigured, sendToTelegram } from '../../lib/telegram';
import type { ContactResponse } from '../../types/contact';

// Runs on demand (server), unlike the rest of the site which is prerendered.
export const prerender = false;

/** Submissions faster than this after the form was rendered are treated as bots. */
const MIN_FILL_MS = 3000;

const json = (body: ContactResponse, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ ok: false, error: 'bad_request' }, 415);
  }

  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Honeypot + timing: pretend success is NOT allowed (§6.7), so bots just get a generic error.
  const startedAt = Number(raw.startedAt);
  if (typeof raw.website === 'string' && raw.website.length > 0) return json({ ok: false, error: 'bad_request' }, 400);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const parsed = contactSchema.safeParse({
    name: raw.name,
    contact: raw.contact,
    projectType: raw.projectType || undefined,
    message: raw.message,
    budget: raw.budget || undefined,
    consent: raw.consent === true,
  });
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? '');
      if (key && !fields[key]) fields[key] = issue.message;
    }
    return json({ ok: false, error: 'validation', fields }, 422);
  }

  if (!isTelegramDeliveryConfigured()) return json({ ok: false, error: 'not_configured' }, 503);

  const key = clientAddress || request.headers.get('x-forwarded-for') || 'anonymous';
  if (!rateLimit(key)) return json({ ok: false, error: 'rate_limited' }, 429);

  const delivered = await sendToTelegram(parsed.data, raw.lang === 'en' ? 'en' : 'ru');
  return delivered ? json({ ok: true }, 200) : json({ ok: false, error: 'delivery_failed' }, 502);
};

export const ALL: APIRoute = () => json({ ok: false, error: 'bad_request' }, 405);
