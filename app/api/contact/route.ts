import { NextResponse } from "next/server";
import { deliver, statusFor } from "@/lib/integrations";
import { contactSchema } from "@/lib/schemas";
import { contactText } from "@/lib/summary";

export async function POST(request: Request) {
  const body = contactSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Some details are missing or invalid.", issues: body.error.issues }, { status: 422 });

  const status = await deliver({
    kind: "contact", receivedAt: new Date().toISOString(), replyTo: body.data.email,
    subject: `Website enquiry: ${body.data.company}`, text: contactText(body.data), data: body.data,
  });
  return NextResponse.json({ status }, { status: statusFor[status] });
}
