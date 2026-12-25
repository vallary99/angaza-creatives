"use client";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { analyticsAvailable, answerAnalytics, reviewAnalytics, startAnalytics, useAnalyticsQuestion } from "@/lib/analytics";

/** Asks before Google Analytics loads. Both answers carry the same weight, and the page stays usable either way. */
export function AnalyticsConsent() {
  const asking = useAnalyticsQuestion();
  useEffect(startAnalytics, []);
  return asking && (
    <section aria-label="Cookie notice" className="analytics-consent no-print fixed inset-x-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-3xl flex-wrap items-center gap-x-8 gap-y-3 rounded-lg border border-dusty bg-white px-5 py-4 text-wine sm:flex-nowrap lg:bottom-7">
      <p className="text-[0.95rem] leading-snug">We use cookies to analyse website traffic and improve your experience. By clicking &ldquo;Accept&rdquo;, you consent to our use of cookies. <Link className="link" href="/privacy#cookies">Privacy Policy</Link></p>
      <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:w-auto"><Button look="line" className="min-h-11! px-6! py-2!" onClick={() => answerAnalytics("yes")}>Accept</Button><Button look="line" className="min-h-11! px-6! py-2!" onClick={() => answerAnalytics("no")}>Decline</Button></div>
    </section>
  );
}
export function CookieSettings() {
  return analyticsAvailable && <button type="button" className="hover:underline" onClick={reviewAnalytics}>Cookie settings</button>;
}
