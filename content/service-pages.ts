/**
 * Copy for the four service category pages. Names, short descriptions and deliverables come from `services.ts`.
 * `title` and `description` are what search engines show: keep them under about 40 and 155 characters.
 */
export type CategoryPageContent = {
  slug: string; title: string; description: string;
  h1: string; lead: string; servicesTitle: string;
  overview: { heading: string; paragraphs: string[] };
  fit: string[];
  steps: { name: string; text: string }[];
  faqs: { q: string; a: string }[];
  closing: { title: string; text: string };
};

export const categoryPages: Record<string, CategoryPageContent> = {
  strategy: {
    slug: "brand-strategy",
    title: "Brand Strategy & Consulting in Nairobi",
    description: "Brand strategy, positioning, market research and marketing planning from Angaza Creatives in Nairobi. Know who to win, what to say and where to invest.",
    h1: "Brand strategy that gives growth a direction",
    lead: "Brand strategy and marketing consulting in Nairobi for businesses ready to compete on more than price.",
    servicesTitle: "Our strategy and consulting services",
    overview: {
      heading: "Decide where you are going before you pay to get there",
      paragraphs: [
        "Design, advertising and content all cost more when nobody has agreed what they are for. Brand strategy settles that first. It defines the customers you want, the position you can own in their minds and the message that will move them.",
        "Our consulting combines market research, brand positioning and marketing planning. You leave with decisions your whole team can act on, written plainly, and with a clear order of priorities.",
      ],
    },
    fit: ["You are launching a business, product or service", "Customers compare you mainly on price", "Your marketing is busy, yet results are hard to explain", "You are entering a new market or rebranding"],
    steps: [
      { name: "Listen", text: "We learn your goals, your numbers and how your team sees the business today." },
      { name: "Research", text: "We study your customers, your competitors and the demand in your market." },
      { name: "Decide", text: "We agree your position, your message and the priorities that matter most." },
      { name: "Plan", text: "We turn those decisions into a roadmap with owners, budgets and measures." },
    ],
    faqs: [
      { q: "What is brand strategy?", a: "Brand strategy is the plan for how your business wants to be known and chosen. It covers who you serve, what you promise them, why they should believe you and how you express it. Your logo, website and campaigns are then designed to carry that strategy." },
      { q: "What is the difference between brand strategy and marketing strategy?", a: "Brand strategy defines what you stand for and why customers should choose you. Marketing strategy sets out how you will reach those customers, through which channels, with what budget and by when. The first gives the second something worth saying." },
      { q: "Does a small business need a brand strategy?", a: "Yes, and it can be simple. A smaller budget has less room for waste, so knowing exactly who you want to reach and what to tell them is especially valuable. We match the depth of the work to the size of the decision." },
      { q: "Do we need strategy before branding or a new website?", a: "It helps to agree the essentials first. A designer needs to know who the work must persuade and what it should say. If you already have a clear strategy we will build on it, and if you do not, we can cover the essentials as the first stage of your project." },
      { q: "How much does brand strategy cost?", a: "The cost depends on how much research is needed, how many audiences you serve and whether you want continued advisory support. Tell us what you are deciding and we will prepare a quotation for that scope." },
    ],
    closing: { title: "Ready for a clearer direction?", text: "Tell us about the decision in front of you. We will recommend the right depth of strategy to make it well." },
  },
  branding: {
    slug: "branding",
    title: "Branding Agency in Nairobi, Kenya",
    description: "Brand identity, logo design, brand guidelines, graphic design and marketing collateral from Angaza Creatives, a branding agency in Nairobi, Kenya.",
    h1: "Branding that people recognise and remember",
    lead: "Brand identity, logo design and creative work from a branding agency in Nairobi, held to one standard wherever customers meet you.",
    servicesTitle: "Our branding and creative services",
    overview: {
      heading: "Look as good as the business you have built",
      paragraphs: [
        "People form an impression long before they speak to you. A strong brand identity makes that impression accurate. It tells customers what kind of business you are, what level of quality to expect and why you are worth their attention.",
        "We design the complete picture: logo, colour, typography, tone of voice and the materials that carry them. Everything is built as a system, so your signage, website, proposals and social media all belong to the same business.",
      ],
    },
    fit: ["Your business has outgrown its logo or image", "Your materials look as if they come from different companies", "You are launching and want to begin with a strong identity", "You need reliable creative work, month after month"],
    steps: [
      { name: "Understand", text: "We learn what your brand must communicate, to whom and in what settings." },
      { name: "Explore", text: "We develop creative directions and show them in real situations." },
      { name: "Refine", text: "We perfect the chosen direction with your feedback, down to the details." },
      { name: "Deliver", text: "You receive organised files and clear guidance your team can use at once." },
    ],
    faqs: [
      { q: "What is included in a brand identity?", a: "A complete brand identity usually includes a logo and its variations, a colour palette, typography, an image style and a tone of voice, with examples showing how they work together. Brand guidelines then explain how to use each part correctly." },
      { q: "What is the difference between a logo and a brand identity?", a: "A logo is one mark that identifies you. A brand identity is the whole system around it, including colour, type, imagery and language. A logo alone can work for a very small start. A full identity keeps you consistent as you add products, people and places to appear." },
      { q: "How much does branding cost in Kenya?", a: "It depends on the scope. A logo on its own costs less than a full identity with guidelines, packaging and stationery. The clearest route is to list what you need and request a quotation, so you are comparing like with like." },
      { q: "Can you refresh our existing brand and keep what works?", a: "Yes. Many businesses need refinement, and changing everything can cost you recognition you have already earned. We review what customers know you for, keep it, and improve the parts that hold you back." },
      { q: "Do you handle printing?", a: "We prepare print-ready artwork and specifications for your printer, covering sizes, materials and finishes, so that what is printed matches what was designed." },
    ],
    closing: { title: "Ready to be recognised?", text: "Show us where your brand stands today. We will recommend what to keep, what to refine and what to create." },
  },
  growth: {
    slug: "digital-marketing",
    title: "Digital Marketing Agency in Nairobi",
    description: "SEO, Google Ads, social media management, content and email marketing from Angaza Creatives, a digital marketing agency in Nairobi, Kenya.",
    h1: "Digital marketing that turns attention into growth",
    lead: "SEO, paid advertising, social media, content and email from a digital marketing agency in Nairobi, planned together and measured by results.",
    servicesTitle: "Our digital marketing services",
    overview: {
      heading: "Every channel working towards the same goal",
      paragraphs: [
        "A customer might find you on Google, follow you on Instagram, read an article and only then get in touch. When each channel is run separately, that journey breaks. We plan digital marketing as one system, so every step leads naturally to the next.",
        "We focus on three things: helping the right people find you, giving them good reasons to enquire or buy, and bringing them back. Each month you see what the work produced, what we learned and what we will do next.",
      ],
    },
    fit: ["Competitors appear in search results and you do not", "You post regularly, and few enquiries follow", "You spend on adverts without knowing which ones work", "You want one team accountable for growth across channels"],
    steps: [
      { name: "Audit", text: "We review your website, channels, data and competitors to find the strongest opportunities." },
      { name: "Plan", text: "We choose the channels, set the targets and agree the budget with you." },
      { name: "Launch", text: "We create, publish and run the work, with tracking in place from the first day." },
      { name: "Improve", text: "We report every month and move effort towards what performs." },
    ],
    faqs: [
      { q: "What does a digital marketing agency do?", a: "A digital marketing agency helps a business attract, win and keep customers online. That includes search engine optimisation, paid advertising, social media, content, email and the reporting that connects them. The purpose is commercial: more qualified enquiries, more sales and stronger customer loyalty." },
      { q: "How long does SEO take to show results?", a: "Many websites see early movement within three to six months, and competitive searches take longer. The pace depends on the condition of your website, the strength of your competitors and how consistently content is published. Nobody can guarantee a particular position on Google, so treat such promises with caution." },
      { q: "Should we invest in SEO or Google Ads first?", a: "Google Ads can bring visitors as soon as campaigns are approved, and they stop when the budget stops. SEO takes longer and keeps working for longer. If you need enquiries soon, begin with a focused advertising campaign while SEO builds in the background." },
      { q: "Is the advertising budget included in your fee?", a: "No. You pay the advertising budget directly to platforms such as Google and Meta, and our fee covers strategy, creative, management and reporting. Your spending stays visible to you at all times." },
      { q: "Which social media platforms should our business use?", a: "Choose the platforms where your customers already spend time and where you can keep a high standard. For many consumer brands that means Instagram, TikTok or Facebook, while LinkedIn suits companies selling to other businesses. Two platforms managed well are worth more than five managed occasionally." },
      { q: "How will we know that the marketing is working?", a: "We agree the measures before we begin, such as enquiries, sales, cost per enquiry or returning customers. Your monthly report shows progress against them in plain language, with the actions that follow." },
    ],
    closing: { title: "Ready to grow with purpose?", text: "Tell us where your customers come from today and where you would like to be. We will suggest where to focus first." },
  },
  technology: {
    slug: "web-design",
    title: "Website Design & Development in Kenya",
    description: "Website design, e-commerce with M-Pesa, landing pages, UI/UX design and website maintenance from Angaza Creatives in Nairobi, Kenya.",
    h1: "Website design that makes choosing you easy",
    lead: "Website design and development in Nairobi: business websites, online stores and digital products that are fast, clear and ready for search.",
    servicesTitle: "Our web design and technology services",
    overview: {
      heading: "Your website should do some of the selling",
      paragraphs: [
        "Most customers will visit your website before they contact you. In a few moments they decide whether you understand their need, whether they trust you and what to do next. We design every page around those three decisions.",
        "Our websites are built to load quickly, work beautifully on a phone and be understood by search engines from the first day. Strategy, writing, design and development happen in one team, so nothing is lost between them.",
      ],
    },
    fit: ["Your website is slow, dated or difficult to update", "Visitors arrive and leave without getting in touch", "You are ready to sell online and accept M-Pesa or cards", "You have a digital product that needs a clearer experience"],
    steps: [
      { name: "Define", text: "We agree what the website must achieve and what each visitor needs to find." },
      { name: "Design", text: "We plan the structure, shape the words and design each key page." },
      { name: "Build", text: "We develop, connect and test everything on real phones and computers." },
      { name: "Launch", text: "We go live with tracking and search setup in place, and train your team." },
    ],
    faqs: [
      { q: "How much does a website cost in Kenya?", a: "It depends on the number of pages, the features you need and whether you want copywriting, payments or ongoing care. A single landing page and an online store are very different projects. Tell us what your website must do and we will prepare an itemised quotation." },
      { q: "How long does it take to build a website?", a: "The timeline depends on size, features and how quickly content and approvals are ready. We agree a schedule with you before work begins, and we recommend gathering text, photographs and product details early, since these are the most common cause of delay." },
      { q: "Can our online store accept M-Pesa?", a: "Yes. We can set up M-Pesa, card payments or both, so customers can pay in the way they prefer. You will need the relevant business account with the payment provider, and we will guide you through what is required." },
      { q: "Will our new website appear on Google?", a: "We build every website with sound technical foundations for search: clear structure, fast pages, proper titles and descriptions, and a sitemap submitted to Google. Ranking well for competitive searches also needs useful content and continued SEO, which we can provide." },
      { q: "Can you improve our current website without rebuilding it?", a: "Often, yes. We begin with a review of speed, usability and search performance, then recommend targeted improvements or a rebuild, depending on which offers better value." },
      { q: "Do you maintain websites after launch?", a: "Yes. Our monthly maintenance covers updates, backups, security checks and time for small edits, so your website stays safe, current and accurate." },
    ],
    closing: { title: "Ready for a website that works harder?", text: "Tell us what your website should achieve. We will recommend the simplest way to get there." },
  },
};

/** The full description of every service, shown on its category page. */
export const serviceDetails: Record<string, string> = {
  positioning: "Positioning is the reason a customer remembers you and chooses you over a similar business. We speak with your team, study how competitors present themselves and find the place in the market you can credibly own. The result is a clear brand strategy: who you serve, what you promise, why people should believe it and how to say it. Your sales team, designers and marketers then work from the same foundation, and every proposal, page and campaign tells one story.",
  "growth-strategy": "A digital growth strategy shows how strangers become customers and how customers come back. We map that journey for your business, find where people are lost and decide which channels deserve your investment. You receive a practical roadmap that sets the role of your website, search, social media, advertising and email, with a budget split and measures for each. It gives your team a clear order of work, and gives leadership a clear way to judge progress.",
  planning: "Good marketing follows the rhythm of your business: your seasons, launches, sales targets and budget. We build a marketing plan around that calendar, so campaigns are prepared in time and each one has a purpose. The plan covers themes, channels, content, responsibilities and review dates for the next six months. Your team knows what is coming, your suppliers get proper briefs, and results become easier to repeat.",
  research: "Before you set a price, launch a product or enter a market, it pays to know what you are walking into. We look at what your customers want, how they search and buy, what competitors promise and where they fall short. You receive a clear comparison and a ranked list of opportunities, explained in plain language. It is research designed to help you make a decision, with every finding connected to an action.",
  audits: "An audit gives you an honest outside view of how your business appears to customers. We review your brand, website, search visibility, social media, advertising and customer journey, and support each finding with evidence. You receive a report that separates quick wins from larger projects, and a session with your team to discuss what to do first. It is a sensible starting point when growth has slowed and the cause is not obvious.",

  identity: "Your brand identity is everything people see, read and feel when they meet your business. We develop the complete system: logo, colour palette, typography, imagery and tone of voice, all drawn from a clear idea of who you are. You see it applied to real items such as signage, packaging, social media and documents before anything is final. The outcome is an identity that feels unmistakably yours and stays consistent as your business grows.",
  logo: "A good logo is simple enough to remember and strong enough to work on a phone screen, a uniform or a billboard. We design logos with those uses in mind and test them at every size. You receive the full set of versions and file formats, together with brand guidelines that explain spacing, colours, typefaces and common mistakes to avoid. Anyone who works with your brand, inside or outside the business, can then use it correctly.",
  graphic: "Everyday design shapes how professional your business looks. We design presentations, reports, posters, advertisements, invitations and internal documents to the same standard as your main brand materials. Each piece is planned around what the reader needs to understand or do. Where your team will reuse something, we prepare editable templates, so good design continues between projects.",
  direction: "When photographers, videographers, designers and printers all interpret your brand in their own way, the result can feel scattered. Creative direction gives the work one lead. We develop the campaign idea, set the visual direction, prepare shot lists and guide suppliers from first brief to final approval. Your campaign arrives with one clear idea, expressed consistently in every format.",
  collateral: "Marketing collateral continues the conversation after a meeting ends. We design company profiles, brochures, catalogues, packaging, signage, business cards and event materials that explain your value clearly and feel good to hold. Every item follows your brand identity and is supplied as print-ready artwork, with specifications your printer can follow. Your sales team gets materials it is proud to hand over.",
  "social-creative": "People decide within a moment whether to stop scrolling. We create posts, carousels, stories and short films designed for the way each platform is used, with a consistent look that followers learn to recognise. Each monthly set comes with captions and calls to action, ready to publish. Reusable templates let your team respond quickly to news and offers without losing quality.",

  seo: "Search engine optimisation helps customers find you at the moment they are looking for what you sell. We begin with a technical and content audit of your website, then research the words your customers in Kenya actually use. From there we improve page speed and structure, strengthen existing pages, create new content and build your local presence, including your Google Business Profile. We also prepare your content to be understood and cited by AI search tools. A monthly report shows rankings, traffic and the enquiries they lead to.",
  paid: "Paid advertising puts your offer in front of the right people quickly, provided it is targeted and measured with care. We plan, create and manage campaigns on Google, Facebook, Instagram, TikTok and LinkedIn, choosing platforms according to how your customers buy. Conversion tracking is set up before launch, so you can see what each enquiry costs. We test audiences and creative throughout, and move budget towards what performs. Your media budget is paid directly to the platforms, separate from our fee.",
  social: "Social media builds familiarity and trust, long before a customer is ready to buy. We set a clear role for each platform, plan a monthly content calendar, publish consistently and reply to your community in your brand’s voice. Content is balanced between being useful, showing your work and inviting action. Every month we review what your audience responded to and what it contributed to the business, then use it to shape the next calendar.",
  content: "Customers research before they buy, and the business that answers their questions earns their trust. We plan and produce articles, guides, case studies, web copy and video based on what your customers ask and search for. Each piece has a purpose, whether that is to be found on Google, support a sales conversation or explain a complex service. We also plan how it will be shared, so good content continues to work long after it is published.",
  email: "Email reaches people who have already chosen to hear from you, which makes it one of the most dependable channels you own. We set up your platform, organise your contacts and design templates that match your brand. Automated sequences then welcome new subscribers, follow up enquiries and invite past customers back at the right time. Regular newsletters keep the relationship warm, and a monthly report shows what was opened, clicked and bought.",
  leads: "If people visit your website and few of them enquire, more traffic is an expensive answer. We study the path from first visit to first conversation and find where people hesitate or leave. Then we improve the offer, the landing page, the form and the follow-up, and test the changes against real behaviour. Conversion optimisation helps you earn more qualified leads from the audience you already have, which makes every other channel more profitable.",

  web: "We design and develop business websites that explain your value quickly and make the next step obvious. The work begins with structure and message: who visits, what they need to know and what you would like them to do. Design and development follow, with every page built to be fast, accessible and comfortable to use on a phone. Search foundations, analytics and enquiry tracking are included, and your team is trained to make everyday updates with confidence.",
  landing: "A landing page has one job: to turn a campaign visitor into an enquiry, a booking or a sale. We write, design and build pages that continue the promise of the advert or email that brought the visitor, with no distractions along the way. Forms and conversion tracking are connected from the start. You also receive a second version to test, so you can learn which message performs better and improve with evidence.",
  ecommerce: "An online store should make buying feel effortless. We design and build e-commerce websites with clear categories, persuasive product pages and a short, simple checkout. Customers can pay by M-Pesa, by card or both, and delivery options are set out before they commit. We help you organise your products and train your team to manage orders and stock, so the store is as easy to run as it is to shop.",
  optimisation: "A website can lose customers without anyone noticing: a slow page, a confusing menu, a form that fails on a phone. We measure speed, usability and search performance, then rank the problems by their effect on your business. Our team carries out the improvements too, so you are not left with only a report. You receive measurements from before and after, showing clearly what has changed.",
  uiux: "UI/UX design shapes how a website, app or internal system feels to use. We map what people are trying to do, sketch the simplest route and turn it into a prototype you can click through. Testing with users at this stage reveals problems while they are still inexpensive to fix. Once the experience is right, we design the finished interface and prepare organised files, so your developers can build it accurately.",
  maintenance: "Websites need regular care to stay fast, secure and accurate. Our monthly maintenance covers software updates, backups, uptime monitoring and security checks, with time set aside for small edits such as new prices, team changes or photographs. If something goes wrong, there is a team that already knows your website. You are free to concentrate on your business while it is looked after.",
};

export const categoryPath = (id: string) => `/services/${categoryPages[id].slug}`;
