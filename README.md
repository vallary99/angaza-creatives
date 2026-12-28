# Angaza Creatives website

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, React Hook Form and Zod.

## Run it

    npm install
    cp .env.example .env.local
    npm run dev        # http://localhost:3000
    npm test           # pricing rules
    npm run build      # production build

## What to edit

| To change | Edit |
| --- | --- |
| Service category pages: copy, FAQs, search titles, descriptions, addresses | `content/service-pages.ts` |
| Prices, add-ons, questions, surcharge, USD rate, disclaimer | `content/pricing.ts` |
| Email, phone, WhatsApp, social links, budget ranges, industries | `content/site.ts` |
| Services and their descriptions | `content/services.ts` |
| Portfolio projects | `content/projects.ts`, images in `public/images` |
| Colours and type | `app/globals.css`, the `@theme` block |

Prices are hidden for now: `showPrices: false` in `content/pricing.ts`. Set it to `true` to bring back the
homepage estimator, live totals, itemised quotation and PDF. They and the API all read `content/pricing.ts`. To hide a service
from the calculator, set `active: false`. Once Finance approves the prices, set `isSample: false`.

## Before launch

1. Contact details live in `content/site.ts`. Add social links there when the profiles exist.
2. Set `NEXT_PUBLIC_SITE_URL` to the live address.
3. Connect submissions. Verify the domain in Resend and set `RESEND_API_KEY`, set `SUBMISSIONS_WEBHOOK_URL`, or both.
   Until then the forms ask visitors to send their completed request by WhatsApp or email.
4. Add real projects to `content/projects.ts`. While the list is empty, the Work page and its
   menu links stay hidden. Add `outcomes` only when the figures are real and approved.
5. Check `app/privacy/page.tsx` and `app/terms/page.tsx` against how the business really works
   (registered name, providers, retention periods) and have a Kenyan advocate review them.
   Update them before adding advertising tags or a mailing list.
6. `lib/guard.ts` limits each visitor to five requests in ten minutes. Add a rate limit at the host for firmer protection.

## How submissions work

`components` -> `lib/submit.ts` -> `app/api/*` (validates, recalculates the price) ->
`lib/integrations` (`email.ts`, `storage.ts`). Add a channel by writing a function that returns
`"sent"` or `"off"` and listing it in `lib/integrations/index.ts`. Once an enquiry is delivered, the visitor
receives a confirmation. Both emails are written in `lib/emails.ts`.

## Analytics

Set `NEXT_PUBLIC_GA_ID` to turn on Google Analytics (`lib/analytics.ts`). It loads only after a visitor chooses Accept,
and a delivered form is counted as a `generate_lead` event with `form` set to `enquiry` or `quotation`.

## Navigation

Computers show the page links at the top (`components/layout/Header.tsx`). Phones and tablets show Home, About,
Services and Contact in a bar at the bottom (`components/layout/BottomNav.tsx`), with Get a Quote beside the logo
and the WhatsApp icon just above the bar.

## Look

White carries the pages. Soft creme (#F8F4EF) supports it; burgundy (#5A0F1F) is for text, buttons and
pictures; dusty pink (#C8A49F) is for lines and pictures. Playfair Display Regular sets the
hero and section headings. DM Sans sets everything else: Medium for subheadings and navigation, Regular for
body text, SemiBold for buttons, and Medium in capitals for labels and captions (the `.label` class). The logo is the
ANGAZA CREATIVES lettering whose first A interlocks with a C, in its own burgundy (#5A0F1F):
`public/images/angaza-logo.svg`, `angaza-logo-light.svg` for dark surfaces and `angaza-email-logo.png` for emails.
The interlocking A and C stand alone at small sizes: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` and the
About icon. All come from the vector artwork in the Option B logo PDF. `email-logo.png` stays for emails already sent. Nothing moves by
itself. Every page opens and closes in the same daylight (`components/ui/Daylight.tsx`). Images, in `public/images`:
`light-*.webp` (the wall), `portrait.webp` (the homepage figure, enlarged from the mock-up; replace it with a cut-out
from the original photo, 1600px or wider) and `strategy-2`, `branding-2` and `butterfly` (the fold-out butterfly card), `growth-2`, `technology-2`, `studio-2`, `lamp` and `table-2` `.jpg`.
Browsers keep images for up to a month, so give a changed picture a new file name.
These are computer-generated scenes of the agency's own materials, not photographs of client work.
