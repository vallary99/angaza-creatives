import type { ContactRequest, QuoteRequest } from "@/lib/schemas";

export type SubmitResult = "delivered" | "not_connected" | "failed";

/** The one place the browser talks to the backend. */
async function post(path: string, body: unknown): Promise<SubmitResult> {
  try {
    const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.status === 501) return "not_connected";
    return res.ok ? "delivered" : "failed";
  } catch {
    return "failed";
  }
}
export const submitQuote = (body: QuoteRequest) => post("/api/quote", body);
export const submitContact = (body: ContactRequest) => post("/api/contact", body);
