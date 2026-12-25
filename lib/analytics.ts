"use client";
import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

/**
 * Google Analytics, loaded only after the visitor allows it. Nothing is
 * requested from Google and no cookie is set before that. The answer is kept
 * in this browser for a year, then the question is asked again.
 */
type Choice = "yes" | "no" | "ask";
type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

const KEY = "angaza:analytics", YEAR = 365 * 24 * 60 * 60;
const id = /^G-[A-Z0-9]+$/.test(site.analyticsId) ? site.analyticsId : "";
export const analyticsAvailable = !!id;

let memory: Choice | undefined, reopened = false;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((f) => f());

function choice(): Choice {
  if (memory) return memory;
  try {
    const [answer, at] = (localStorage.getItem(KEY) ?? "").split(":");
    if ((answer === "yes" || answer === "no") && Date.now() - Number(at) < YEAR * 1000) return (memory = answer);
  } catch { /* storage unavailable: ask on each visit */ }
  return (memory = "ask");
}

export function startAnalytics() {
  if (!id || choice() !== "yes") return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = false;
  if (window.gtag) return;
  const queue = (window.dataLayer ??= []);
  // Google's script reads the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function () { queue.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: YEAR, cookie_flags: "SameSite=Lax;Secure" });
  const script = document.createElement("script");
  script.async = true; script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}
function stopAnalytics() {
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = true;
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.slice(0, -1).map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const name of document.cookie.split("; ").map((c) => c.split("=")[0]).filter((n) => n.startsWith("_ga")))
    for (const d of domains) document.cookie = `${name}=; max-age=0; path=/${d}`;
}
export function answerAnalytics(answer: "yes" | "no") {
  memory = answer; reopened = false;
  try { localStorage.setItem(KEY, `${answer}:${Date.now()}`); } catch { /* kept for this visit only */ }
  if (answer === "yes") startAnalytics(); else stopAnalytics();
  changed();
}
/** Opens the question again, from the footer. */
export function reviewAnalytics() { reopened = true; changed(); }

const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export const useAnalyticsQuestion = () => useSyncExternalStore(subscribe, () => analyticsAvailable && (reopened || choice() === "ask"), () => false);

/** Counts a delivered enquiry or quotation request. No personal details are sent. */
export function countLead(form: "enquiry" | "quotation") {
  if (choice() === "yes") window.gtag?.("event", "generate_lead", { form });
}
