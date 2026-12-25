import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Angaza Creatives collects, uses, shares and protects personal information, and the rights you have under Kenya's Data Protection Act.", alternates: { canonical: "/privacy" } };

const summary = [
  ["We collect what you give us", "The details you enter in our forms or send us by email, phone or WhatsApp."],
  ["We use it to help you", "To answer your enquiry, prepare your quotation and deliver the work we agree."],
  ["We never sell it", "We share it only with the providers who help us respond and deliver, or where the law requires it."],
  ["You stay in control", "You may ask to see, correct or delete your information at any time, free of charge."],
] as const;

const sections: LegalSection[] = [
  { id: "who", title: "Who we are", body: <>
    <p>{site.name} is a creative and growth agency in {site.location}. We decide how and why the personal information described here is used, which makes us the data controller under Kenya&rsquo;s Data Protection Act, 2019.</p>
    <p>For any question about your information, write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}.</p>
  </> },
  { id: "collect", title: "What we collect", body: <>
    <ul>
      <li><strong>When you send an enquiry:</strong> your name, email address, phone number, business name, industry, areas of interest, budget range, preferred contact method and message.</li>
      <li><strong>When you request a quotation:</strong> your name, email address, phone number, business name, industry, the services you choose, your answers about them, your project description, timeline and budget range, and your website if you add it.</li>
      <li><strong>When you contact us directly:</strong> the details in your email, call or WhatsApp message, including the number or address you use.</li>
      <li><strong>When you become a client:</strong> the contact, billing and project information we need to do the work.</li>
      <li><strong>When you visit the website:</strong> the company that hosts it may record technical information, such as your IP address, browser and the time of your visit, to keep it secure and working.</li>
      <li><strong>When you accept analytics cookies:</strong> the pages you view, how you reached us, your approximate location, your device and browser, and whether you sent a form. We do not send Google your name, contact details or answers.</li>
    </ul>
    <p>Please do not send us sensitive information, such as health details, identity documents or passwords, through our forms.</p>
  </> },
  { id: "use", title: "Why we use it", body: <>
    <p>The law allows us to use personal information only where we have a valid reason. Ours are:</p>
    <ul>
      <li><strong>To reply to you and prepare a quotation.</strong> You asked us to take these steps before entering into a contract.</li>
      <li><strong>To deliver and bill for our services.</strong> This is necessary for our contract with you.</li>
      <li><strong>To keep tax and business records.</strong> This is a legal obligation.</li>
      <li><strong>To protect the website and our business from misuse.</strong> This is a legitimate interest, which we balance against your rights.</li>
      <li><strong>To learn which pages are useful.</strong> We use Google Analytics for this only with your consent, which you may withdraw at any time.</li>
      <li><strong>To send you news or offers.</strong> We do this only with your consent. You may withdraw it at any time, and every message will tell you how.</li>
    </ul>
    <p>Sending an enquiry does not add you to a marketing list. A person reviews every request, and we do not make decisions about you by automated means alone.</p>
  </> },
  { id: "choice", title: "What you choose to share", body: <>
    <p>Giving us your information is voluntary. Our forms ask for the details we need to understand your request and reply, and optional questions are marked. Without the required details we may be unable to respond or prepare an accurate quotation.</p>
    <p>If you give us information about someone else, such as a colleague, please make sure they know and that you are allowed to share it.</p>
  </> },
  { id: "share", title: "Who receives it", body: <>
    <p>We do not sell or rent personal information. We share only what is needed with:</p>
    <ul>
      <li>providers of the website hosting, email, form delivery and storage that we use to run our business;</li>
      <li>WhatsApp, owned by Meta, when you choose to message us there. Its own privacy policy also applies;</li>
      <li>Google, which provides Google Analytics, if you accept analytics cookies. <a className="link" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">Read how Google uses this information</a>;</li>
      <li>specialists who work with us on your project, under a duty of confidentiality;</li>
      <li>professional advisers, such as accountants and lawyers; and</li>
      <li>public authorities, where the law requires it.</li>
    </ul>
    <p>Providers that handle personal information for us must do so under a written contract, follow our instructions and keep it secure.</p>
  </> },
  { id: "abroad", title: "Information outside Kenya", body: <>
    <p>Some of these providers may store information on servers in other countries. We transfer personal information outside Kenya only where the Data Protection Act allows it: where appropriate safeguards protect it, where the transfer is necessary for a service you have requested, or with your consent.</p>
  </> },
  { id: "keep", title: "How long we keep it", body: <>
    <ul>
      <li><strong>Enquiries and quotations that do not become projects:</strong> up to 12 months after our last contact.</li>
      <li><strong>Client and project records:</strong> for the length of our work together, then for as long as we need them to meet legal duties or resolve disputes.</li>
      <li><strong>Invoices and tax records:</strong> at least five years, as Kenyan tax law requires.</li>
      <li><strong>Analytics:</strong> cookies for up to 12 months. Google deletes detailed visit records after no more than 14 months; we may keep totals that identify nobody.</li>
      <li><strong>Marketing contacts:</strong> until you withdraw your consent.</li>
    </ul>
    <p>We then delete the information or make it anonymous.</p>
  </> },
  { id: "cookies", title: "Cookies and your browser", body: <>
    <p>We use Google Analytics to count visits, and only if you choose Accept. It then sets cookies whose names begin with <strong>_ga</strong>, which recognise your browser for up to 12 months. If you decline, no analytics runs and no cookies are set. We do not use advertising cookies.</p>
    <p>To change your choice, select <strong>Cookie settings</strong> at the bottom of any page. Declining there also removes the cookies. We remember your answer in your browser for 12 months, then ask again.</p>
    <p>While you complete a form, your answers are saved in your own browser so that you do not lose them if you change page. They stay on your device and clear when you close the tab.</p>
    <p>If we introduce advertising tools, we will update this policy first and ask for your consent.</p>
  </> },
  { id: "protect", title: "How we protect it", body: <>
    <p>We limit access to the people who need it, protect our accounts and choose providers with suitable security. No system is completely secure. If a breach puts you at real risk of harm, we will notify the Data Commissioner within 72 hours of becoming aware of it, and tell you as soon as reasonably practical.</p>
  </> },
  { id: "rights", title: "Your rights", body: <>
    <p>Under the Data Protection Act you may ask us to:</p>
    <ul>
      <li>explain how we use your information;</li>
      <li>give you a copy of it, within 7 days;</li>
      <li>correct information that is wrong or misleading, within 14 days;</li>
      <li>delete information we no longer have a right to keep, within 14 days;</li>
      <li>limit or stop how we use it, within 14 days; and</li>
      <li>transfer it to you or another provider, within 30 days.</li>
    </ul>
    <p>Email <a className="link" href={`mailto:${site.email}`}>{site.email}</a> to make a request. We may need to confirm who you are first. Requests are free, except that the law allows a reasonable fee for transferring information to another provider. If we cannot agree to a request, we will explain why.</p>
    <p>You may withdraw consent at any time. This does not affect what we did before you withdrew it.</p>
  </> },
  { id: "clients", title: "When we work for our clients", body: <>
    <p>We sometimes handle personal information that belongs to a client, such as the contacts for an email campaign. In that case the client decides how it is used and we follow their written instructions. If you are a customer of one of our clients, please contact them first. We will help them respond to you.</p>
  </> },
  { id: "children", title: "Children", body: <>
    <p>Our website and services are for businesses, and we do not knowingly collect information from anyone under 18. If you believe a child has sent us their details, please tell us and we will delete them.</p>
  </> },
  { id: "complaints", title: "Complaints", body: <>
    <p>We would like the chance to put things right, so please write to us first if you can. You may also complain at any time to the Office of the Data Protection Commissioner at <a className="link" href="https://www.odpc.go.ke" target="_blank" rel="noreferrer">odpc.go.ke</a>.</p>
  </> },
  { id: "changes", title: "Changes to this policy", body: <>
    <p>We will publish any change on this page with a new date. If a change significantly affects how we use information we already hold about you, we will tell you directly where we can. Our <Link className="link" href="/terms">Website Terms</Link> cover the use of this website.</p>
  </> },
];

export default function Privacy() {
  return <LegalPage title="Privacy Policy" intro="You trust us with your details when you get in touch. This page explains what we do with them and the choices you have." updated="26 December 2026" summary={summary} sections={sections}
    closing={{ title: "A question about your privacy?", text: "Tell us what you need and we will respond personally.", subject: "Privacy request" }} />;
}
