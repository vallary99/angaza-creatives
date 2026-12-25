import { NextResponse } from "next/server";
import { contactEmail, contactReceipt } from "@/lib/emails";
import { refuse } from "@/lib/guard";
import { deliver, statusFor } from "@/lib/integrations";
import { contactSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  const refused = refuse(request);
  if (refused) return refused;
  const body = contactSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Some details are missing or invalid.", issues: body.error.issues }, { status: 422 });

  const now = new Date();
  const status = await deliver({
    kind: "contact", receivedAt: now.toISOString(), replyTo: body.data.email,
    email: contactEmail(body.data, now), receipt: contactReceipt(body.data), data: body.data,
  });
  return NextResponse.json({ status }, { status: statusFor[status] });
}
