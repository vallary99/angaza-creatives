import { wordmark, wordmarkLines } from "@/content/logo-paths";
import type { QuoteRequest } from "@/lib/schemas";
import { activeQuoteServices, pricing } from "@/content/pricing";
import { describeAnswer, money, visibleQuestions, type Currency, type Estimate } from "@/lib/quote-engine";
import { budgetLabel, timelineLabel } from "@/lib/summary";

/** Draws the quotation as a paginated A4 PDF. Loaded only when a visitor asks for it. */
export async function quotePdf(d: QuoteRequest & { currency: Currency }, e: Estimate): Promise<Blob> {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const L = 18, R = 192, W = R - L; let y = 0;
  const c = d.currency;
  const room = (h: number) => { if (y + h > 276) { pdf.addPage(); y = 22; } };
  const font = (size: number, bold = false, display = false, colour = "#5a0f1f") => { pdf.setFont("helvetica", bold || display ? "bold" : "normal"); pdf.setFontSize(size); pdf.setTextColor(colour); };
  const para = (t: string, size = 10, bold = false, colour?: string, width = W) => { font(size, bold, false, colour); for (const line of pdf.splitTextToSize(t, width) as string[]) { room(5.2); pdf.text(line, L, y); y += size * 0.48; } };
  const row = (label: string, once: string, monthly: string, bold = false) => {
    font(10, bold); const lines = pdf.splitTextToSize(label, 88) as string[]; room(lines.length * 5 + 3);
    lines.forEach((t, i) => pdf.text(t, L, y + i * 4.8)); pdf.text(once, 150, y, { align: "right" }); pdf.text(monthly, R, y, { align: "right" });
    y += lines.length * 4.8 + 1; pdf.setDrawColor("#c8a49f"); pdf.setLineWidth(0.2); pdf.line(L, y - 1.6, R, y - 1.6); y += 3;
  };
  // Vector logo, 56 mm wide.
  const scale = 56 / 1180, draw = (d: string, colour: string) => {
    pdf.setFillColor(colour);
    pdf.path((d.match(/[MLCZ][^MLCZ]*/g) ?? []).map((s) => ({
      op: ({ M: "m", L: "l", C: "c", Z: "h" } as Record<string, string>)[s[0]],
      c: (s.slice(1).match(/[\d.]+/g) ?? []).map((n, k) => (k % 2 ? 13 + (+n - 487) * scale : L + (+n - 177) * scale)),
    }))); pdf.fillEvenOdd();
  };
  pdf.setFillColor("#f8f4ef"); pdf.rect(0, 0, 210, 40, "F"); draw(wordmark, "#5a0f1f");
  pdf.setFillColor("#d79a58"); for (const [x, top, w, h] of wordmarkLines) pdf.rect(L + (x - 177) * scale, 13 + (top - 487) * scale, w * scale, h * scale, "F");
  font(11);
  pdf.text(`Estimated quotation, ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`, R, 26, { align: "right" });
  y = 54;
  para(`${d.person.name}, ${d.person.company}`, 12, true); y += 1;
  para([d.person.email, d.person.phone, d.person.website].filter(Boolean).join("   ")); y += 3;
  para(`${d.project.business}, ${d.project.industry}. ${timelineLabel(d.project.timeline)}. Budget: ${budgetLabel(d.project.budget)}.`); y += 1;
  para(d.project.description); y += 6;
  for (const s of e.services) {
    const def = activeQuoteServices.find((x) => x.id === s.id)!, a = d.answers[s.id] ?? {};
    room(30); pdf.setDrawColor("#5a0f1f"); pdf.setLineWidth(0.6); pdf.line(L, y, R, y); y += 8;
    font(15, false, true); pdf.text(s.name, L, y); y += 7;
    if (s.custom) para(`Priced on consultation. ${describeAnswer(def.questions[0], a)}`);
    else {
      font(9, false, false, "#5a0f1f"); pdf.text("One-time", 150, y, { align: "right" }); pdf.text("Monthly", R, y, { align: "right" }); y += 5;
      for (const l of s.lines) row(l.label, l.once ? money(l.once, c) : "", l.monthly ? money(l.monthly, c) : "");
      row(`${s.name} estimate`, s.once ? money(s.once, c) : "", s.monthly ? money(s.monthly, c) : "", true);
      para(visibleQuestions(def, a).map((q) => `${q.label} ${describeAnswer(q, a)}.`).join(" "), 8.5, false, "#5a0f1f");
      if (s.note) para(s.note, 8.5, false, "#5a0f1f");
    }
    y += 5;
  }
  if (e.surcharge) row(`Urgent timeline, ${e.surchargeRate * 100}% on one-time work`, money(e.surcharge, c), "");
  room(34); pdf.setFillColor("#5a0f1f"); pdf.rect(L, y, W, 26, "F");
  font(9.5, false, false, "#c8a49f"); pdf.text("Estimated one-time total", L + 7, y + 8); pdf.text("Estimated monthly total", L + 95, y + 8);
  font(20, false, true, "#eee4da"); pdf.text(money(e.once, c), L + 7, y + 18); pdf.text(money(e.monthly, c), L + 95, y + 18); y += 34;
  para([pricing.disclaimer, c === "USD" ? `US dollar amounts are converted at KES ${pricing.usdRate}.` : "", pricing.isSample ? "Prices shown are indicative samples until our rates are confirmed." : "", e.hasCustom ? "Your \"Other\" request is not in these totals and will be priced separately." : ""].filter(Boolean).join(" "), 9, false, "#5a0f1f");
  return pdf.output("blob");
}
