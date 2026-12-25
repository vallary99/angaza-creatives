import { z } from "zod";
import { budgetRanges, contactMethods, industries } from "@/content/site";
import { activeQuoteServices, pricing } from "@/content/pricing";

const oneOf = (values: readonly string[], message: string) => z.string().refine((v) => values.includes(v), message);

const phone = z.string().trim()
  .regex(/^\+?[\d\s()-]+$/, "Use digits only, for example +254 712 345 678")
  .refine((v) => { const d = v.replace(/\D/g, "").length; return d >= 9 && d <= 15; }, "Enter a full phone number, for example +254 712 345 678");
const name = z.string().trim().min(2, "Enter your full name").max(120);
const email = z.string().trim().email("Enter an email address like name@company.com").max(200);
const url = z.string().trim().max(300);

export const projectSchema = z.object({
  business: z.string().trim().min(2, "Enter your business name").max(160),
  industry: oneOf(industries, "Choose your industry"),
  description: z.string().trim().min(1, "Describe your project").max(2000, "Keep this under 2,000 characters"),
  timeline: oneOf(pricing.timelines.map((t) => t.value), "Choose a timeline"),
  budget: oneOf(budgetRanges.map((b) => b.value), "Choose a budget range"),
});
export const personSchema = z.object({
  name, email, phone,
  company: z.string().trim().min(2, "Enter your company name").max(160),
  website: url,
});
export const contactSchema = z.object({
  name, email, phone,
  company: z.string().trim().min(2, "Enter your company or business name").max(160),
  industry: oneOf(industries, "Choose your industry"),
  interests: z.array(oneOf(activeQuoteServices.map((s) => s.name), "Choose from the list")).min(1, "Choose at least one"),
  budget: oneOf(budgetRanges.map((b) => b.value), "Choose a budget range"),
  method: oneOf(contactMethods, "Choose how we should reply"),
  message: z.string().trim().min(1, "Enter your message").max(2000, "Keep this under 2,000 characters"),
});
export const quoteRequestSchema = z.object({
  services: z.array(z.string()).min(1),
  answers: z.record(z.string(), z.record(z.string(), z.union([z.string().max(2000), z.number(), z.array(z.string())]))),
  project: projectSchema,
  person: personSchema,
});

export type Project = z.infer<typeof projectSchema>;
export type Person = z.infer<typeof personSchema>;
export type ContactRequest = z.infer<typeof contactSchema>;
export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
