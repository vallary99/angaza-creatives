import assert from "node:assert/strict";
import { test } from "node:test";
import { activeQuoteServices } from "../content/pricing";
import { estimate, startingPrice } from "../lib/quote-engine";

const web = { type: "business", pages: 8, copy: "yes", payments: "yes", care: "yes" };

test("website: base, extra pages, per-page copy, payments and monthly care stay separate", () => {
  const e = estimate({ services: ["website"], answers: { website: web } });
  assert.equal(e.once, 95000 + 3 * 6000 + 8 * 3500 + 35000);
  assert.equal(e.monthly, 12000);
  assert.ok(e.complete);
});
test("landing page hides the page count and charges copy for one page", () => {
  const e = estimate({ services: ["website"], answers: { website: { type: "landing", pages: 40, copy: "yes", payments: "no", care: "no" } } });
  assert.equal(e.once, 45000 + 3500);
});
test("several services add up; urgent surcharge applies to one-time work only", () => {
  const e = estimate({ services: ["website", "seo"], timeline: "urgent", answers: { website: web, seo: { site: "new", goal: "leads", mode: "growth", pages: 20, ai: "yes" } } });
  const once = 95000 + 18000 + 28000 + 35000;
  assert.equal(e.once, once * 1.2);
  assert.equal(e.monthly, 12000 + 55000 + 10 * 600 + 15000);
});
test("SEO audit prices pages once, and drops an answer to a hidden question", () => {
  const e = estimate({ services: ["seo"], answers: { seo: { site: "existing", goal: "traffic", mode: "audit", pages: 30, ai: "yes" } } });
  assert.deepEqual([e.once, e.monthly], [45000 + 20 * 1000, 0]);
});
test("ads: management fee follows budget and is not charged for setup only", () => {
  const setup = estimate({ services: ["ads"], answers: { ads: { scope: "setup", platforms: ["meta", "google"], budget: "l" } } });
  assert.deepEqual([setup.once, setup.monthly], [40000, 0]);
  const both = estimate({ services: ["ads"], answers: { ads: { scope: "both", platforms: ["meta", "google"], budget: "l" } } });
  assert.deepEqual([both.once, both.monthly], [40000, 72000]);
});
test("social growth configuration lands inside the published market range", () => {
  const e = estimate({ services: ["social"], answers: { social: { mode: "manage", platforms: ["instagram", "tiktok"], posts: 12, content: "both" } } });
  assert.equal(e.monthly, 18000 + 7000 + 4 * 1200 + 28000);
  assert.ok(e.monthly >= 18000 && e.monthly <= 65000);
});
test("incomplete, empty and all-zero configurations are not complete", () => {
  assert.equal(estimate({ services: [], answers: {} }).complete, false);
  assert.equal(estimate({ services: ["branding"], answers: { branding: { scope: "logo" } } }).complete, false);
  assert.equal(estimate({ services: ["content"], answers: { content: { articles: 0, videos: 0, webcopy: 0, shoot: "no" } } }).complete, false);
});
test("custom work is complete without a price", () => {
  const e = estimate({ services: ["other"], answers: { other: { need: "An annual report" } } });
  assert.ok(e.complete && e.hasCustom); assert.equal(e.once + e.monthly, 0);
});
test("out-of-range counts are clamped", () => {
  const e = estimate({ services: ["website"], answers: { website: { ...web, pages: 99999 } } });
  assert.equal(e.services[0].lines.find((l) => l.label.includes("extra"))!.once, 55 * 6000);
});
test("every priced service has a starting price", () => {
  for (const s of activeQuoteServices) if (!s.custom) { const p = startingPrice(s)!; assert.ok(p.once + p.monthly > 0, s.id); console.log(s.id, p); }
});
