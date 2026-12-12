import { NextResponse } from "next/server";
import { contactRequestSchema } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { saveContactMessage } from "@/services/contact";
import { supabaseConfigured } from "@/services/supabase";

export const runtime = "nodejs";

const MIN_FILL_MS = 2500;

export async function POST(req: Request) {
  if (!rateLimit(`contact:${clientIp(req.headers)}`, 5, 10 * 60_000)) {
    return NextResponse.json({ code: "rate_limited", error: "Too many messages. Try again in a few minutes." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ code: "invalid", error: "The message couldn't be read." }, { status: 400 });
  }
  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ code: "invalid", error: "Check the highlighted fields and try again." }, { status: 400 });
  }
  const { website, startedAt, ...values } = parsed.data;
  // Spam traps: silently accept so bots learn nothing, but store nothing.
  if (website || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }
  if (!supabaseConfigured()) {
    return NextResponse.json(
      { code: "unavailable", error: "Messages can't be delivered yet. The contact service is still being set up." },
      { status: 503 },
    );
  }
  try {
    await saveContactMessage(values);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("contact save failed", err);
    return NextResponse.json({ code: "failed", error: "Your message wasn't sent. Try again in a moment." }, { status: 502 });
  }
}
