"use client";
import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { mailLink, whatsappLink } from "@/content/site";
import type { SubmitResult } from "@/lib/submit";

/** Honest end state for any form: delivered, or completed and waiting for the visitor to send it. */
export function SubmitOutcome({ result, name, subject, text, sent, children }: { name: string; result: SubmitResult; subject: string; text: string; sent: string; children?: ReactNode }) {
  const [copied, setCopied] = useState<"no" | "yes" | "blocked">("no");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current?.focus(); }, []);
  const wa = whatsappLink(text), mail = mailLink(subject, text);
  /* Once the site sends enquiries itself, a failure offers WhatsApp rather than opening a mail app. */
  const byEmail = result === "not_connected" || !wa;
  if (result === "delivered") {
    return (
      <div ref={box} tabIndex={-1} role="status" className="rounded-lg bg-cream p-7 outline-none sm:p-10">
        <h2 className="text-title break-words">Thank you, {name.trim().split(/\s+/)[0]}.</h2><p className="mt-4 max-w-xl text-wine break-words">{sent}</p>{children}
      </div>
    );
  }
  return (
    <div ref={box} tabIndex={-1} role="alert" className="rounded-lg bg-cream p-7 outline-none sm:p-10">
      <h2 className="text-head">{result === "not_connected" ? "One last step: send your request" : "That did not go through"}</h2>
      <p className="mt-3 max-w-xl text-wine">
        {result === "not_connected" ? "Your details are complete. " : "We could not deliver your request automatically. Your answers are still here. "}
        Choose {byEmail ? "WhatsApp or email" : "WhatsApp"} and your message opens, ready to go. It reaches us once you press send there.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        {wa && <a className="btn btn-wine" href={wa} target="_blank" rel="noreferrer"><FaWhatsapp size={20} aria-hidden />Send on WhatsApp</a>}
        {byEmail && <a className="btn btn-line" href={mail}><Mail size={20} aria-hidden />Send by email</a>}
        <button type="button" className="btn btn-line" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied("yes"), () => setCopied("blocked"))}>
          {copied === "yes" ? <Check size={20} aria-hidden /> : <Copy size={20} aria-hidden />}{copied === "yes" ? "Copied" : "Copy my request"}
        </button>
      </div>
      {copied === "blocked" && <textarea readOnly aria-label="Your request" className="field mt-4" rows={8} value={text} onFocus={(e) => e.target.select()} />}
      {children}
    </div>
  );
}
