import assert from "node:assert/strict";
import { test } from "node:test";
import { activeQuoteServices } from "../content/pricing";
import { contactEmail, contactReceipt, quoteEmail, quoteReceipt } from "../lib/emails";
import { contactSchema } from "../lib/schemas";

const contact = {
  name: "Jane Doe", email: "jane@example.com", phone: "0712 345 678", company: "Doe & <b>Sons</b>", industry: "Technology",
  interests: [activeQuoteServices[0].name], budget: "150k-400k", method: "WhatsApp", message: "Hello <script>alert(1)</script>\nSecond line",
};
const quote = {
  services: [activeQuoteServices[0].id], answers: {},
  project: { business: "Doe Ltd", industry: "Technology", description: "Visit http://spam.example", timeline: "flexible", budget: "unsure" },
  person: { name: "Jane Doe", email: "jane@example.com", phone: "+254712345678", company: "Doe Ltd", website: "" },
};

test("enquiry email names the visitor, labels company and industry, and escapes what they typed", () => {
  const e = contactEmail(contact, new Date("2026-12-25T21:16:00Z"));
  assert.equal(e.subject, "Website Enquiry: Jane Doe");
  for (const x of [">Company<", ">Industry<", "wa.me/254712345678", "26 December 2026", "Second line"]) assert.ok(e.html.includes(x), x);
  assert.ok(!e.html.includes("<script>") && !e.html.includes("<b>Sons"));
  assert.ok(e.html.indexOf("Open WhatsApp") < e.html.indexOf("Reply to Jane"), "the chosen way to reply comes first");
});
test("confirmations never repeat free text from the form", () => {
  const bad = contactReceipt({ ...contact, name: "http://spam.example" });
  assert.ok(!/spam|script|Sons|Doe/.test(bad.html + bad.text));
  assert.ok(bad.text.startsWith("Hello,"));
  const q = quoteReceipt(quote);
  assert.ok(q.text.startsWith("Hello Jane,") && !q.html.includes("spam"));
  assert.equal(quoteEmail(quote, new Date()).subject, "Quotation Request: Jane Doe");
});
test("areas of interest must come from the list", () => {
  assert.ok(contactSchema.safeParse(contact).success);
  assert.ok(!contactSchema.safeParse({ ...contact, interests: ["Buy pills"] }).success);
});
