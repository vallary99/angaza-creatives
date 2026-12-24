import type { Answers, Currency } from "@/lib/quote-engine";
import type { Person, Project } from "@/lib/schemas";

/** The company on the quotation is the business named in the project, so it is asked once. */
export type QuoteFields = Project & Omit<Person, "company">;
export type QuoteDraft = { services: string[]; answers: Record<string, Answers>; fields: QuoteFields; currency: Currency };

export const emptyQuote: QuoteDraft = {
  services: [], answers: {}, currency: "KES",
  fields: { business: "", industry: "", description: "", timeline: "", budget: "", name: "", email: "", phone: "", website: "" },
};
/** The shape the API, email and PDF use. */
export const toRequest = ({ services, answers, fields: { name, email, phone, website, ...project } }: Pick<QuoteDraft, "services" | "answers" | "fields">) =>
  ({ services, answers, project, person: { name, email, phone, website, company: project.business } });
