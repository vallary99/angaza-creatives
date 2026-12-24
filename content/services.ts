export type Service = {
  id: string; name: string; description: string; problem: string; receive: string[];
  /** Which calculator service the "Get a quote" button preselects. */
  quote: string;
};
export type ServiceCategory = {
  id: string; name: string; short: string; intro: string; meaning: string; services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "strategy", name: "Strategy & Consulting",
    meaning: "We study your market, your customers and your competitors, then define who you should win, what you should say and where your investment will work hardest.",
    short: "Direction before investment: where to compete, whom to win and what to say.",
    intro: "Every engagement begins with direction. The clearer the strategy, the further every shilling of creative and media travels.",
    services: [
      { id: "positioning", quote: "strategy", name: "Brand strategy and positioning", description: "Define what you stand for, whom you serve and why you are the right choice, expressed in language your whole team can use.", problem: "Customers compare on price when nothing else sets you apart.", receive: ["Positioning statement and value proposition", "Audience profiles", "Messaging framework by audience"] },
      { id: "growth-strategy", quote: "strategy", name: "Digital growth strategy", description: "A clear plan connecting how people discover you, what persuades them and what brings them back.", problem: "Activity across many channels, without a clear line to revenue.", receive: ["Growth roadmap with priorities", "Channel roles and budget split", "KPIs with a measurement plan"] },
      { id: "planning", quote: "strategy", name: "Marketing strategy and planning", description: "Campaigns, content and investment aligned with the commercial calendar of your business.", problem: "Marketing that depends on the moment produces results that are hard to repeat.", receive: ["Six-month marketing plan", "Campaign calendar", "Roles, budget and review dates"] },
      { id: "research", quote: "strategy", name: "Market research and competitor analysis", description: "A considered view of what your market needs, what competitors promise and where the opportunity lies.", problem: "Important decisions on price, product and message deserve more than instinct.", receive: ["Competitor comparison", "Customer insight summary", "Opportunities ranked by effort and value"] },
      { id: "audits", quote: "strategy", name: "Business and brand audits", description: "An independent review of your brand, website, channels and customer journey, with clear priorities for improvement.", problem: "The barriers to growth are often hardest to see from within.", receive: ["Audit report with evidence", "Quick wins and longer fixes", "A walkthrough session with your team"] },
    ],
  },
  {
    id: "branding", name: "Branding & Creative",
    meaning: "We shape how people recognise, remember and value you: the identity, the voice and the materials that carry them, held to one standard wherever you appear.",
    short: "Distinctive identities, and creative work that carries them everywhere.",
    intro: "A considered brand earns trust before a word is spoken. We design identities with the same presence on a storefront, a screen and a boardroom table.",
    services: [
      { id: "identity", quote: "branding", name: "Brand identity development", description: "A complete visual and verbal system: logo, colour, typography, imagery and tone of voice.", problem: "Your business has grown, and its image has yet to reflect it.", receive: ["Full identity system", "Application examples", "Source and export files"] },
      { id: "logo", quote: "branding", name: "Logo design and brand guidelines", description: "A mark designed to perform at every size, supported by clear standards for its use.", problem: "Inconsistent use of a logo quietly weakens recognition.", receive: ["Logo suite in all formats", "Brand guidelines", "Two rounds of revision"] },
      { id: "graphic", quote: "branding", name: "Graphic design", description: "Presentations, reports, advertising and everyday materials, designed to one consistent standard.", problem: "Strong ideas lose authority when they are poorly presented.", receive: ["Designed, ready-to-use files", "Editable templates where useful", "Print and digital versions"] },
      { id: "direction", quote: "branding", name: "Creative direction", description: "One creative lead across shoots, campaigns and suppliers, so every expression feels unmistakably yours.", problem: "Several suppliers can mean several interpretations of one brand.", receive: ["Campaign concept", "Visual direction and shot lists", "Review of supplier work"] },
      { id: "collateral", quote: "branding", name: "Marketing collateral", description: "Company profiles, brochures, packaging and signage that strengthen every sales conversation.", problem: "A good meeting deserves something equally good to leave behind.", receive: ["Collateral designed to your identity", "Print-ready artwork", "Printer specifications"] },
      { id: "social-creative", quote: "content", name: "Social media creatives", description: "Posts, carousels, stories and short films designed for the way each platform is used.", problem: "Without a consistent look, good content goes unrecognised.", receive: ["Monthly creative set", "Captions and calls to action", "Reusable templates"] },
    ],
  },
  {
    id: "growth", name: "Digital Marketing & Growth",
    meaning: "We bring search, social, advertising, content and email together in one plan, so the right audiences discover you, choose you and return.",
    short: "Reach the right audiences, earn their business and keep it.",
    intro: "Visibility, conversion and retention work as one system. Managed together, each channel makes the others stronger.",
    services: [
      { id: "seo", quote: "seo", name: "Search Engine Optimisation (SEO)", description: "Technical health, content and authority that place you before people already searching, including in AI-generated answers.", problem: "Buyers are searching for what you offer, and finding others first.", receive: ["Technical and content audit", "Keyword and content plan", "Monthly ranking, traffic and enquiry report"] },
      { id: "paid", quote: "ads", name: "Google Ads and paid social advertising", description: "Campaigns across Google, Meta, TikTok and LinkedIn, with tracking that shows the cost of every enquiry. Media is paid directly to the platforms, separate from our fee.", problem: "Clicks are easy to buy. Knowing which became customers is what matters.", receive: ["Campaign strategy and setup", "Ad creative and copy", "Conversion tracking and monthly report"] },
      { id: "social", quote: "social", name: "Social media strategy and management", description: "Content direction, publishing and community management built around a defined business goal.", problem: "A regular presence has value only when it serves a purpose.", receive: ["Monthly content calendar", "Publishing and community replies", "Performance report with next steps"] },
      { id: "content", quote: "content", name: "Content marketing", description: "Articles, guides and video that answer buyers’ questions before the first conversation.", problem: "Your expertise is persuasive, but only to those who have already met you.", receive: ["Content strategy and topics", "Written and edited content", "Distribution plan"] },
      { id: "email", quote: "email", name: "Email marketing and automation", description: "Newsletters and automated journeys that welcome, nurture and bring customers back.", problem: "An existing customer list is often the most overlooked source of growth.", receive: ["Platform setup and templates", "Automated sequences", "List segments and monthly report"] },
      { id: "leads", quote: "ads", name: "Lead generation and conversion optimisation", description: "Offers, landing pages and follow-up refined so more of your existing audience becomes qualified enquiries.", problem: "Interest is there. The path from interest to enquiry needs attention.", receive: ["Funnel review", "Landing page and form improvements", "Test plan with results"] },
    ],
  },
  {
    id: "technology", name: "Web & Technology",
    meaning: "We design, build and care for websites, online stores and digital products that are quick, intuitive and a pleasure to use.",
    short: "Digital experiences that perform as well as they present.",
    intro: "Your website is where strategy, brand and marketing meet a decision. We build it to make that decision an easy one.",
    services: [
      { id: "web", quote: "website", name: "Website design and development", description: "A fast, accessible website designed around what your customers need to know and do.", problem: "Many websites describe a company. Few help a customer choose it.", receive: ["Site structure and copy guidance", "Custom design and build", "Analytics, search setup and training"] },
      { id: "landing", quote: "website", name: "Landing page development", description: "Focused pages for one audience, one offer and one decision.", problem: "Campaign visitors need a destination as specific as the message that brought them.", receive: ["Page design, copy and build", "Form and tracking setup", "A second version for testing"] },
      { id: "ecommerce", quote: "website", name: "E-commerce website development", description: "Online stores with clear product pages, effortless checkout and the payment methods your customers use, including M-Pesa.", problem: "Sales handled by message can grow only as far as your team can reply.", receive: ["Shop design and build", "Payment and delivery setup", "Order and stock training"] },
      { id: "optimisation", quote: "website", name: "Website optimisation", description: "Improvements to the speed, search performance and usability of your existing website.", problem: "Slow or unclear pages cost you visitors you have already earned.", receive: ["Speed and usability review", "Prioritised fixes, implemented", "Before and after measurements"] },
      { id: "uiux", quote: "uiux", name: "UI/UX design", description: "Interfaces for websites and products, planned around real user journeys and tested before they are built.", problem: "A good product should never need explaining.", receive: ["User journeys and wireframes", "Interface design and prototype", "Design files ready for developers"] },
      { id: "maintenance", quote: "website", name: "Website maintenance", description: "Updates, backups, monitoring and refinements, handled every month.", problem: "A website performs at its best when someone is responsible for it.", receive: ["Software updates and backups", "Uptime and security checks", "Monthly time for small edits"] },
    ],
  },
];
