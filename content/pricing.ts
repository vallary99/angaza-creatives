/**
 * PRICING CONFIGURATION
 * ---------------------------------------------------------------------------
 * The only file to edit when prices, add-ons, questions or rules change.
 * The calculator, the homepage estimator, the PDF and the API all read it.
 *
 * All amounts are in KES. They are ILLUSTRATIVE SAMPLES, set inside the
 * indicative Kenyan market ranges in the Digital Marketing & Strategy
 * department proposal. Confirm them with Finance before launch.
 *
 * How a price is built
 *   option.price        added when the option is chosen
 *   option.per          multiplies option.price by the number given in that count question
 *   option.when         the option only adds its price if another answer matches
 *   multi.included      how many choices are covered before `extra` is charged for each further one
 *   count.included      how many units are covered before `unit` is charged for each further one
 *   unitBy / extraBy    use a different rate depending on another answer
 *   showIf              only ask the question if another answer matches
 */
export type Money = { once?: number; monthly?: number };
export type Match = { question: string; in: string[] };
export type RateBy = { question: string; rates: Record<string, Money> };

export type Option = {
  value: string; label: string; hint?: string;
  price?: Money; per?: string; when?: Match;
};
type Base = { id: string; label: string; help?: string; optional?: boolean; showIf?: Match; line?: string };
export type SingleQuestion = Base & { type: "single"; options: Option[] };
export type MultiQuestion = Base & { type: "multi"; options: Option[]; included?: number; extra?: Money; extraBy?: RateBy };
export type CountQuestion = Base & {
  type: "count"; min: number; max: number; step?: number; start: number;
  included?: number; unit?: Money; unitBy?: RateBy; noun: string;
};
export type TextQuestion = Base & { type: "text"; placeholder?: string };
export type Question = SingleQuestion | MultiQuestion | CountQuestion | TextQuestion;

export type QuoteService = {
  id: string; name: string; summary: string;
  /** Set false to take a service out of the calculator without deleting it. */
  active: boolean;
  questions: Question[];
  /** Services without a formula are priced after a conversation. */
  custom?: boolean;
  note?: string;
};

const yesNo = (yes: Partial<Option>, no: Partial<Option> = {}): Option[] => [
  { value: "yes", label: "Yes", ...yes },
  { value: "no", label: "No", ...no },
];

export const pricing = {
  currency: "KES",
  /** Shown to visitors wherever prices appear. Set to false once prices are approved. */
  isSample: true,
  /** Master switch. False hides every price, the homepage estimator, totals and the PDF. The quotation page then collects requirements only. */
  showPrices: false,
  /** KES per 1 USD. Review this regularly. */
  usdRate: 129,

  timelines: [
    { value: "flexible", label: "Flexible", onceSurcharge: 0 },
    { value: "quarter", label: "Within 2 to 3 months", onceSurcharge: 0 },
    { value: "month", label: "Within a month", onceSurcharge: 0 },
    { value: "urgent", label: "Urgent, under 2 weeks", onceSurcharge: 0.2 },
  ],

  disclaimer:
    "This estimate is indicative. We confirm the final price after reviewing your requirements. It excludes VAT, advertising spend paid to platforms, and third-party costs such as software licences, hosting and printing.",
} as const;

export const quoteServices: QuoteService[] = [
  {
    id: "branding", name: "Branding & Identity", active: true,
    summary: "Logo, identity system, guidelines and collateral",
    questions: [
      { id: "scope", type: "single", label: "Do you require a logo or a complete brand identity?", options: [
        { value: "logo", label: "Logo only", hint: "Primary logo and variations", price: { once: 35000 } },
        { value: "identity", label: "Complete identity", hint: "Logo, colour, type, imagery and voice", price: { once: 120000 } },
      ] },
      { id: "existing", type: "single", label: "Do you have an existing brand?", line: "Existing brand review", options: [
        { value: "new", label: "No, this is a new brand" },
        { value: "refresh", label: "Yes, and it needs refreshing", hint: "Adds a review of what to keep", price: { once: 20000 } },
      ] },
      { id: "guidelines", type: "single", label: "Do you need brand guidelines?", line: "Brand guidelines", options: [
        { value: "none", label: "No" },
        { value: "short", label: "Essentials", hint: "A short guide to logo, colour and type", price: { once: 20000 } },
        { value: "full", label: "Full guidelines", hint: "Detailed rules with worked examples", price: { once: 55000 } },
      ] },
      { id: "collateral", type: "multi", optional: true, label: "Do you need additional marketing collateral?", help: "Choose any that apply, or skip.", line: "Collateral", extra: { once: 15000 }, options: [
        { value: "stationery", label: "Business cards & stationery" }, { value: "profile", label: "Company profile" },
        { value: "brochure", label: "Brochure or flyer" }, { value: "packaging", label: "Packaging" },
        { value: "signage", label: "Signage" }, { value: "social", label: "Social media templates" },
      ] },
    ],
  },
  {
    id: "website", name: "Website Design & Development", active: true,
    summary: "Business sites, online shops, landing pages and web apps",
    questions: [
      { id: "type", type: "single", label: "What type of website do you need?", options: [
        { value: "business", label: "Business website", price: { once: 95000 } },
        { value: "ecommerce", label: "E-commerce", price: { once: 180000 } },
        { value: "portfolio", label: "Portfolio", price: { once: 75000 } },
        { value: "landing", label: "Landing page", price: { once: 45000 } },
        { value: "webapp", label: "Web application", price: { once: 350000 } },
      ] },
      { id: "pages", type: "count", label: "How many pages do you anticipate?", help: "The first 5 are included.", noun: "page", min: 1, max: 60, start: 5, included: 5, unit: { once: 6000 }, showIf: { question: "type", in: ["business", "ecommerce", "portfolio", "webapp"] } },
      { id: "copy", type: "single", label: "Do you need copywriting?", line: "Copywriting", options: yesNo({ hint: "Charged per page", price: { once: 3500 }, per: "pages" }, { hint: "You supply the words" }) },
      { id: "payments", type: "single", label: "Do you need payment integration?", line: "Payment integration", options: yesNo({ hint: "M-Pesa, cards or both", price: { once: 35000 } }) },
      { id: "care", type: "single", label: "Do you need ongoing maintenance?", line: "Website maintenance", options: yesNo({ hint: "Updates, backups and small edits", price: { monthly: 12000 } }) },
    ],
  },
  {
    id: "seo", name: "SEO", active: true,
    summary: "Audits, local search and ongoing organic growth",
    questions: [
      { id: "site", type: "single", label: "Is this a new website or an existing website?", options: [
        { value: "new", label: "New website" }, { value: "existing", label: "Existing website" },
      ] },
      { id: "goal", type: "single", label: "What is your primary objective?", options: [
        { value: "traffic", label: "Traffic" }, { value: "rankings", label: "Rankings" }, { value: "leads", label: "Leads" },
        { value: "sales", label: "Sales" }, { value: "international", label: "International visibility" },
      ] },
      { id: "mode", type: "single", label: "Do you need a one-time audit or ongoing SEO management?", options: [
        { value: "audit", label: "One-time SEO audit", hint: "Technical, content and keyword audit", price: { once: 45000 } },
        { value: "local", label: "Ongoing: Local SEO", hint: "Google Business Profile and local search", price: { monthly: 25000 } },
        { value: "growth", label: "Ongoing: SEO Growth", hint: "Technical work, content and tracking", price: { monthly: 55000 } },
        { value: "authority", label: "Ongoing: SEO Authority", hint: "Adds content strategy, links and competitor analysis", price: { monthly: 95000 } },
      ] },
      { id: "pages", type: "count", label: "How many website pages or sections need optimisation?", help: "The first 10 are included.", noun: "page", min: 5, max: 200, step: 5, start: 10, included: 10, unitBy: { question: "mode", rates: { audit: { once: 1000 }, local: { monthly: 600 }, growth: { monthly: 600 }, authority: { monthly: 600 } } } },
      { id: "ai", type: "single", label: "Do you want to be cited in AI answers too (AEO and GEO)?", line: "AI search visibility (AEO and GEO)", showIf: { question: "mode", in: ["growth", "authority"] }, options: yesNo({ hint: "Google AI Overviews, ChatGPT and similar", price: { monthly: 15000 } }) },
    ],
  },
  {
    id: "social", name: "Social Media Marketing", active: true,
    summary: "Strategy, content calendars and community management",
    questions: [
      { id: "mode", type: "single", label: "Do you need strategy only or full management?", options: [
        { value: "strategy", label: "Strategy only", hint: "Audit, pillars, calendar framework", price: { once: 40000 } },
        { value: "manage", label: "Full management", hint: "Planning, publishing, community, reporting", price: { monthly: 18000 } },
      ] },
      { id: "platforms", type: "multi", label: "Which platforms do you need?", help: "The first platform is included.", line: "Additional platforms", included: 1, extraBy: { question: "mode", rates: { strategy: { once: 5000 }, manage: { monthly: 7000 } } }, options: [
        { value: "instagram", label: "Instagram" }, { value: "facebook", label: "Facebook" }, { value: "tiktok", label: "TikTok" },
        { value: "linkedin", label: "LinkedIn" }, { value: "x", label: "X" }, { value: "youtube", label: "YouTube" },
      ] },
      { id: "posts", type: "count", label: "How many posts per month?", help: "The first 8 are included. A carousel counts as one post.", noun: "post", min: 4, max: 40, step: 4, start: 12, included: 8, unit: { monthly: 1200 }, showIf: { question: "mode", in: ["manage"] } },
      { id: "content", type: "single", label: "Do you need video and graphic content creation?", line: "Content creation", showIf: { question: "mode", in: ["manage"] }, options: [
        { value: "none", label: "No, we supply content" },
        { value: "graphics", label: "Graphics", price: { monthly: 10000 } },
        { value: "both", label: "Graphics and video", hint: "Edited from footage you provide", price: { monthly: 28000 } },
      ] },
    ],
  },
  {
    id: "ads", name: "Paid Advertising", active: true,
    summary: "Meta, Google, TikTok and LinkedIn campaigns",
    note: "This is our fee only. You pay your advertising budget directly to the platforms.",
    questions: [
      { id: "scope", type: "single", label: "Do you need campaign setup, management or both?", line: "Campaign setup", options: [
        { value: "setup", label: "Setup only", hint: "Structure, audiences, tracking and launch", price: { once: 30000 } },
        { value: "manage", label: "Management only", hint: "We run campaigns that already exist" },
        { value: "both", label: "Setup and management", price: { once: 30000 } },
      ] },
      { id: "platforms", type: "multi", label: "Which platforms?", help: "The first platform is included.", line: "Additional platforms", included: 1, extraBy: { question: "scope", rates: { setup: { once: 10000 }, manage: { monthly: 12000 }, both: { once: 10000, monthly: 12000 } } }, options: [
        { value: "meta", label: "Meta (Facebook, Instagram)" }, { value: "google", label: "Google Search & Display" }, { value: "youtube", label: "YouTube" },
        { value: "tiktok", label: "TikTok" }, { value: "linkedin", label: "LinkedIn" },
      ] },
      { id: "budget", type: "single", label: "What is your estimated monthly advertising budget?", help: "Larger budgets need more campaigns, creative and checking, so the management fee follows the budget.", line: "Campaign management", options: [
        { value: "s", label: "Under KES 50,000", price: { monthly: 20000 }, when: { question: "scope", in: ["manage", "both"] } },
        { value: "m", label: "KES 50,000 to 150,000", price: { monthly: 35000 }, when: { question: "scope", in: ["manage", "both"] } },
        { value: "l", label: "KES 150,000 to 500,000", price: { monthly: 60000 }, when: { question: "scope", in: ["manage", "both"] } },
        { value: "xl", label: "Over KES 500,000", price: { monthly: 90000 }, when: { question: "scope", in: ["manage", "both"] } },
      ] },
    ],
  },
  {
    id: "content", name: "Content Creation", active: true,
    summary: "Articles, web copy, short-form video and photography",
    questions: [
      { id: "articles", type: "count", label: "How many blog posts or articles per month?", noun: "article", min: 0, max: 16, start: 2, unit: { monthly: 6000 } },
      { id: "videos", type: "count", label: "How many short-form videos per month?", help: "Up to 90 seconds each, edited from your footage.", noun: "video", min: 0, max: 20, start: 0, unit: { monthly: 5000 } },
      { id: "webcopy", type: "count", label: "How many website pages need copy?", noun: "page of copy", min: 0, max: 60, start: 0, unit: { once: 3500 } },
      { id: "shoot", type: "single", label: "Do you need a photo or video shoot?", line: "Shoot day", options: yesNo({ hint: "One day on location", price: { once: 35000 } }) },
    ],
  },
  {
    id: "email", name: "Email Marketing & Automation", active: true,
    summary: "Newsletters, automated journeys and retention",
    questions: [
      { id: "scope", type: "single", label: "Do you need campaign management, automation or both?", options: [
        { value: "campaigns", label: "Campaign management", hint: "Regular newsletters and promotions", price: { monthly: 20000 } },
        { value: "automation", label: "Automation", hint: "Welcome, nurture and follow-up sequences", price: { once: 45000 } },
        { value: "both", label: "Both", price: { once: 45000, monthly: 20000 } },
      ] },
      { id: "sends", type: "count", label: "How many campaigns per month?", help: "The first 4 are included.", noun: "campaign", min: 1, max: 16, start: 4, included: 4, unit: { monthly: 4000 }, showIf: { question: "scope", in: ["campaigns", "both"] } },
      { id: "platform", type: "single", label: "Which email marketing platform do you use?", line: "Platform setup", options: [
        { value: "none", label: "None yet", hint: "Adds platform setup and templates", price: { once: 15000 } },
        { value: "mailchimp", label: "Mailchimp" }, { value: "brevo", label: "Brevo" }, { value: "hubspot", label: "HubSpot" },
        { value: "klaviyo", label: "Klaviyo" }, { value: "other", label: "Something else" },
      ] },
      { id: "lifecycle", type: "single", label: "Do you need audience segmentation and lifecycle strategy?", line: "Segmentation and lifecycle strategy", options: yesNo({ price: { once: 25000 } }) },
    ],
  },
  {
    id: "strategy", name: "Digital Marketing Strategy", active: true,
    summary: "Audits, research and a plan your team can follow",
    questions: [
      { id: "scope", type: "single", label: "What level of strategy do you require?", options: [
        { value: "audit", label: "Marketing audit", hint: "Performance, gaps and priorities", price: { once: 40000 } },
        { value: "plan", label: "Audit and 6-month plan", hint: "Adds audience, channels, KPIs and budget", price: { once: 90000 } },
        { value: "full", label: "Research, positioning and plan", hint: "Adds market and competitor research", price: { once: 150000 } },
      ] },
      { id: "advisory", type: "single", label: "Would you like monthly advisory after the plan?", line: "Monthly advisory", options: yesNo({ hint: "A working session and written priorities", price: { monthly: 30000 } }) },
    ],
  },
  {
    id: "uiux", name: "UI/UX Design", active: true,
    summary: "Interface design, prototypes and usability testing",
    questions: [
      { id: "scope", type: "single", label: "What would you like us to design?", options: [
        { value: "audit", label: "UX audit of an existing product", price: { once: 40000 } },
        { value: "website", label: "Website interface", price: { once: 80000 } },
        { value: "app", label: "Mobile or web app", price: { once: 160000 } },
      ] },
      { id: "screens", type: "count", label: "How many unique screens?", help: "The first 8 are included.", noun: "screen", min: 1, max: 80, start: 8, included: 8, unit: { once: 5000 }, showIf: { question: "scope", in: ["website", "app"] } },
      { id: "testing", type: "single", label: "Would you like usability testing with real users?", line: "Usability testing", options: yesNo({ hint: "Five moderated sessions and findings", price: { once: 30000 } }) },
    ],
  },
  {
    id: "other", name: "Other", active: true, custom: true,
    summary: "A requirement not listed here",
    questions: [{ id: "need", type: "text", label: "What do you need?", placeholder: "Describe it in a sentence or two" }],
  },
];

export const activeQuoteServices = quoteServices.filter((s) => s.active);

/** Leaves out guidance that only makes sense beside a price. */
export const publicNote = (text?: string) => (pricing.showPrices || !text || !/\b(included|fee|charged)\b/i.test(text) ? text : undefined);
