import { NextResponse } from "next/server";
import { deliver, statusFor } from "@/lib/integrations";
import { estimate } from "@/lib/quote-engine";
import { quoteRequestSchema } from "@/lib/schemas";
import { quoteText } from "@/lib/summary";

export async function POST(request: Request) {
  const body = quoteRequestSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Some details are missing or invalid.", issues: body.error.issues }, { status: 422 });
  // Never trust a price or a finished state from the browser: work both out again here.
  const result = estimate({ services: body.data.services, answers: body.data.answers, timeline: body.data.project.timeline });
  if (!result.complete) return NextResponse.json({ error: "The configuration is incomplete." }, { status: 422 });

  const status = await deliver({
    kind: "quote", receivedAt: new Date().toISOString(), replyTo: body.data.person.email,
    subject: `Quotation request: ${body.data.project.business}`, text: quoteText(body.data), data: { ...body.data, estimate: result },
  });
  return NextResponse.json({ status }, { status: statusFor[status] });
}
