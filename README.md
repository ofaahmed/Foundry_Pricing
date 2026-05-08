# Foundry Pricing & FP&A — Marketing Website

Next.js 16 (App Router) marketing site positioning Foundry as the provider of Fortune 500-grade pricing and FP&A capability for $5M–$50M wholesale distributors.

---

## Strategic positioning (as of this build)

The central argument of the site is the **capability gap**: Fortune 500 distributors have run dedicated pricing teams for 30 years to recover 2–5 points of margin. Mid-market operators couldn't afford the same team. AI eliminated that cost wall.

This framing is durable — it works for the first client and for the 100th. The comparison table ("What enterprises pay for. What we deliver in one retainer.") is the centrepiece of the homepage and should remain permanent as the firm scales.

**When to add client outcomes:** Once 3–5 completed diagnostics produce real findings, add a narrow anonymised findings strip *below* the comparison table in the Capability Gap section. Keep the table itself in place. A good format for that strip: three stat cards with format "$X of margin identified in a [sector] distributor at $XM revenue". No client names, no case study links at this stage.

---

## Quick start

```bash
cd margin-recovery-site
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Placeholder values — replace before going live

All placeholders are marked with `TODO` comments in the source.

### 1. Domain
Search `REPLACE_WITH_DOMAIN` — replace with your real domain (e.g. `foundrypricing.com`).

Files: `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`

### 2. Email address
Search `REPLACE_WITH_EMAIL`.

Files: `components/layout/Footer.tsx`, `app/contact/page.tsx`, `app/contact/ContactForm.tsx`

### 3. LinkedIn URL
Search `REPLACE_WITH_LINKEDIN`.

Files: `components/layout/Footer.tsx`, `app/contact/page.tsx`

### 4. Mailing address (CASL required)
Search `REPLACE_WITH_STREET_ADDRESS`, `REPLACE_WITH_CITY`, `REPLACE_WITH_PROVINCE`, `REPLACE_WITH_POSTAL_CODE`.

Files: `components/layout/Footer.tsx`, `app/contact/page.tsx`

### 5. Calendly embed URL
Two files have a commented-out `<iframe>` block. Uncomment and replace `src`:

```
src="https://calendly.com/YOUR_USERNAME/YOUR_EVENT_TYPE"
```

Files: `app/diagnostic/page.tsx` (section `#book`), `app/contact/page.tsx`

### 6. Formspree form ID
In `app/contact/ContactForm.tsx`, replace `REPLACE_WITH_FORMSPREE_ID`.

1. Sign up at [formspree.io](https://formspree.io)
2. Create a form — endpoint is `https://formspree.io/f/YOURID`
3. Paste the ID into the fetch URL

### 7. RB2B pixel key
`app/layout.tsx` — find the commented RB2B block. Paste key, uncomment.

### 8. Leadfeeder tracker ID
`app/layout.tsx` — find the commented Leadfeeder block. Paste ID, uncomment.

### 9. OG image
Add a `1200×630` PNG at `public/og-image.png`.

---

## Site map

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Homepage — 9 sections |
| `/diagnostic` | `app/diagnostic/page.tsx` | Core offer page |
| `/contact` | `app/contact/page.tsx` | Contact + Calendly |
| `/robots.txt` | `app/robots.ts` | Auto-generated |
| `/sitemap.xml` | `app/sitemap.ts` | Auto-generated |

Note: `/distributors` and `/ag` pages still exist in the codebase but are not in the primary navigation. They are accessible via direct URL and indexed by search engines. Keep or remove as needed.

---

## Homepage section order

1. **Hero** — Fortune 500 capability, AI-affordable
2. **Capability Gap** — 2-column table: enterprise playbook cost vs. Foundry equivalent. The Math section was consolidated into this section (cost is folded into each enterprise row description). Tagline: *"The strategy work has always been the value. AI just made it affordable."*
3. **Built For You** — qualification filter: 8 FOR checklist items + 6 NOT FOR cross-mark items + centered CTA. Helps self-select the right prospects before they contact.
4. **10 Problems** — 10 specific leaks with icons, descriptions, impact estimates
5. **Why Now** — AI eliminated the cost wall; $600K+ team → single retainer
6. **How It Works** — 3-step engagement (diagnostic → build → retainer)
7. **Who We Are** — operator credibility (~50 words), no employer names or headshots
8. **Why We're Different** — 3 differentiator cards vs. generic fractional CFO firm
9. **Final CTA** — diagnostic offer

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion (subtle scroll-triggered) |
| Fonts | Inter (headlines) + Source Serif 4 (body) |
| Contact form | Formspree |
| Booking | Calendly embed |
| Hosting | Vercel |
| Intent data | RB2B + Leadfeeder (pixel placeholders) |

---

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo at [vercel.com/new](https://vercel.com/new) — Next.js is auto-detected. No environment variables required for the base build.

---

## Design tokens

| Token | Value | Usage |
|---|---|---|
| `ink` | `#0A0A0A` | Dark backgrounds, body text |
| `cream` | `#FAFAF7` | Page background |
| `primary` | `#C9302C` | CTAs, accents |
| `primary-dark` | `#A52420` | CTA hover |
| `secondary` | `#475569` | Secondary text |
| `muted` | `#94A3B8` | Subdued text on dark |
| `subtle` | `#F1F0ED` | Alternate section bg |
| `divider` | `#E2E8F0` | Borders |

---

## CASL compliance

1. Physical mailing address present in footer — replace placeholder
2. Unsubscribe mechanism present in footer and contact form copy
3. Identity disclosed via firm name in footer

If email marketing is added (Mailchimp, ActiveCampaign, etc.), ensure templates include the same address and unsubscribe link.
