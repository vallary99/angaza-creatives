import { NextResponse } from "next/server";
import { quoteEmail, quoteReceipt } from "@/lib/emails";
import { refuse } from "@/lib/guard";
import { deliver, statusFor } from "@/lib/integrations";
import { estimate } from "@/lib/quote-engine";
import { quoteRequestSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  const refused = refuse(request);
  if (refused) return refused;
  const body = quoteRequestSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Some details are missing or invalid.", issues: body.error.issues }, { status: 422 });
  // Never trust a price or a finished state from the browser: work both out again here.
  const result = estimate({ services: body.data.services, answers: body.data.answers, timeline: body.data.project.timeline });
  if (!result.complete) return NextResponse.json({ error: "The configuration is incomplete." }, { status: 422 });

  const now = new Date();
  const status = await deliver({
    kind: "quote", receivedAt: now.toISOString(), replyTo: body.data.person.email,
    email: quoteEmail(body.data, now), receipt: quoteReceipt(body.data), data: { ...body.data, estimate: result },
  });
  return NextResponse.json({ status }, { status: statusFor[status] });
}
