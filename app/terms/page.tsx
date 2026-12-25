import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Website Terms", description: "The terms for using the Angaza Creatives website, including enquiries, quotations, ownership and responsibility.", alternates: { canonical: "/terms" } };

const summary = [
  ["An enquiry is not a commitment", "Neither of us is bound to a project until we both agree to it in writing."],
  ["Your ideas stay yours", "We treat what you share in an enquiry as confidential, and you keep ownership of it."],
  ["Our work stays ours", "Please do not copy the content or design of this website without permission."],
  ["Your legal rights are protected", "Nothing in these terms takes away a right the law gives you."],
] as const;

const sections: LegalSection[] = [
  { id: "about", title: "About these terms", body: <>
    <p>These terms apply when you use this website, which is run by {site.name} in {site.location}. By using it, you agree to them. If you do not agree, please do not use the website.</p>
    <p>They cover the website only. Each client project has its own written agreement, and that agreement takes priority for the project.</p>
  </> },
  { id: "enquiries", title: "Enquiries and quotations", body: <>
    <p>Sending a form asks us to contact you or prepare a quotation. It does not place an order, and it does not oblige either of us to go ahead.</p>
    <p>Any price range on this website is a guide. Your written quotation sets out the scope, price and how long the offer stays open. Work begins once we both accept a written agreement, and later changes to scope or price must be agreed by both of us.</p>
  </> },
  { id: "information", title: "What you share with us", body: <>
    <p>Please give us accurate information and share only material you have the right to use. You keep ownership of everything you send us.</p>
    <p>We use the business information in your enquiry only to respond to you, and we keep it confidential unless it is already public, you agree that we may share it or the law requires us to. Our <Link className="link" href="/privacy">Privacy Policy</Link> explains how we handle personal information.</p>
  </> },
  { id: "content", title: "Our content", body: <>
    <p>The text, design, images, logo and code on this website belong to {site.name} or are used with permission, and copyright law protects them. You may view, print and share pages for your own reference. Please ask us before copying, changing or using them commercially.</p>
    <p>Ownership of work we create for a client is set out in that client&rsquo;s written agreement.</p>
  </> },
  { id: "fair-use", title: "Fair use", body: <>
    <p>Please use the website lawfully. You must not:</p>
    <ul>
      <li>try to gain unauthorised access to it or disrupt it;</li>
      <li>send harmful software, spam or automated submissions;</li>
      <li>impersonate another person or business; or</li>
      <li>send anything unlawful, offensive or misleading.</li>
    </ul>
  </> },
  { id: "results", title: "Information and results", body: <>
    <p>We take care to keep this website accurate, but it gives general information rather than advice for your particular business. Marketing results depend on many things outside our control, including your market, your budget and changes made by platforms such as Google and Meta. We do not guarantee a particular ranking, number of enquiries or level of sales.</p>
  </> },
  { id: "links", title: "Other websites", body: <>
    <p>We link to services such as WhatsApp, LinkedIn and Facebook for convenience. They have their own terms and privacy policies, and we are not responsible for how they operate.</p>
  </> },
  { id: "responsibility", title: "Responsibility", body: <>
    <p>We work to keep the website available and secure, but we cannot promise that it will never be interrupted or free of errors. As far as the law allows, we are not responsible for loss that could not reasonably have been foreseen, or for loss caused by events outside our reasonable control.</p>
    <p>Nothing in these terms limits responsibility for fraud, or any responsibility that cannot be limited by law. This includes your rights under the Consumer Protection Act and the Data Protection Act where they apply.</p>
  </> },
  { id: "law", title: "Disagreements and the law", body: <>
    <p>If something goes wrong, please contact us first. We will both try in good faith to settle it by discussion within 30 days. This does not stop either of us from going to court or to a regulator at any time.</p>
    <p>The laws of Kenya govern these terms, and the courts of Kenya may decide any dispute.</p>
  </> },
  { id: "updates", title: "Changes to these terms", body: <>
    <p>We may update these terms and will publish the new version here with its date. Changes apply from that date and do not alter an agreement we have already signed with you.</p>
  </> },
];

export default function Terms() {
  return <LegalPage title="Website Terms" intro="Clear terms are fair to everyone. This page explains what you can expect from us, and what we ask of you, when you use this website." updated="25 December 2026" summary={summary} sections={sections}
    closing={{ title: "A question about these terms?", text: "We are happy to explain anything that is unclear.", subject: "Website terms" }} />;
}
