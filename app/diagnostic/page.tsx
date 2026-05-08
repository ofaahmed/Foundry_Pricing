import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/ui/FadeIn'

export const metadata: Metadata = {
  title: 'The 60-Day Margin Leak Diagnostic — Free',
  description:
    'The same diagnostic Fortune 500 pricing teams run on their own businesses every quarter — tools, methodology, senior interpretation — applied to yours. No charge. No pitch. If there\'s nothing to find, you walk with a clean audit.',
  openGraph: {
    title: 'The 60-Day Margin Leak Diagnostic — Free | Foundry Pricing & FP&A',
    description:
      'Fortune 500-grade margin diagnostic applied to your business. Written report in 5 business days. No charge. No pitch.',
  },
}

const DELIVERABLES = [
  {
    name: 'Rebate Tier Tracker',
    what: 'Every supplier rebate program ranked by $ at risk; which tiers you\'ll miss in the next 90 days; top renegotiation candidates',
  },
  {
    name: 'Margin Drift Map',
    what: 'Top 50 SKUs where supplier cost moved up >5% with no proportional sell-price change, ranked by margin-dollar leakage',
  },
  {
    name: 'Dead Stock Heat Map',
    what: 'Trapped capital by SKU class (A/B/C/Dead); liquidation priority list ranked by cash freed per transaction',
  },
  {
    name: 'Customer P&L Quadrant',
    what: 'Revenue vs. true contribution margin for every customer; bottom 20 flagged with specific action recommendations',
  },
  {
    name: '30-min walkthrough call',
    what: 'Our team walks you through the findings. You ask questions. You decide if you want to engage further — no pressure either way.',
  },
]

const DATA_NEEDED = [
  'Trailing 12 months of purchase line items — PO date, supplier, SKU, qty, landed cost — CSV from QuickBooks, Sage, or NetSuite',
  'Trailing 12 months of sales line items — invoice date, customer, SKU, qty, sell price — same source',
  'A list of your active supplier rebate programs (we provide a simple fill-in template)',
]

const FOR_ITEMS = [
  'You do $5M–$50M in annual revenue',
  'You\'re in wholesale distribution, food/foodservice, building materials, ag inputs, industrial supply, electrical/HVAC, or similar',
  'You\'ve watched gross margin slip over the last 12–24 months and aren\'t sure exactly where',
  'You\'re owner-operated or family-owned — we don\'t take PE-rolled clients',
]

const NOT_FOR_ITEMS = [
  'Sub-$2M businesses — the tool economics don\'t work at that scale',
  'Pure retail without supplier rebate exposure',
  'SaaS, services, or non-physical-goods businesses',
]

export default function DiagnosticPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-ink dot-grid section-pad">
        <div className="container-site">
          <FadeIn>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-5">
              The Offer
            </p>
            <h1 className="font-sans text-4xl sm:text-5xl font-bold text-cream leading-tight tracking-tightest text-balance max-w-3xl mb-7">
              The 60-Day Margin Leak Diagnostic
            </h1>
            <p className="font-serif text-lg sm:text-xl text-muted leading-relaxed max-w-2xl mb-10">
              The same diagnostic Fortune 500 pricing teams run on their own
              businesses every quarter — tools, methodology, senior interpretation
              — applied to yours. Send us your purchase and sales export. In 5
              business days we deliver a written report showing every dollar of
              identified leak across rebates, pricing, customer profitability, and
              working capital.{' '}
              <strong className="text-cream font-semibold">
                No charge. No pitch. If there&rsquo;s nothing to find, you walk
                with a clean audit.
              </strong>
            </p>
            <Link
              href="#book"
              className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
            >
              Book the 30-min intake call →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── What you get ──────────────────────────────────────────────────── */}
      <section className="bg-cream section-pad border-b border-divider">
        <div className="container-site">
          <FadeIn>
            <h2 className="font-sans text-3xl font-bold text-ink mb-12">
              What you get
            </h2>
          </FadeIn>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th className="font-sans text-sm font-bold text-ink pb-4 pr-8 w-64">
                    Deliverable
                  </th>
                  <th className="font-sans text-sm font-bold text-ink pb-4">
                    What it shows
                  </th>
                </tr>
              </thead>
              <tbody>
                {DELIVERABLES.map((row, i) => (
                  <tr key={i} className="border-b border-divider">
                      <td className="font-sans text-sm font-semibold text-ink py-5 pr-8 align-top">
                        {row.name}
                      </td>
                      <td className="font-serif text-sm text-secondary leading-relaxed py-5 align-top">
                        {row.what}
                      </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── What we need ──────────────────────────────────────────────────── */}
      <section className="bg-subtle section-pad border-b border-divider">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="font-sans text-3xl font-bold text-ink mb-8">
                What we need from you
              </h2>
              <ol className="space-y-6">
                {DATA_NEEDED.map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-sans text-sm font-bold text-primary shrink-0 w-6 pt-0.5">
                      {i + 1}.
                    </span>
                    <p className="font-serif text-sm text-secondary leading-relaxed">{item}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-8 p-5 bg-cream rounded-lg border border-divider">
                <p className="font-sans text-sm font-semibold text-ink mb-1">
                  Data security
                </p>
                <p className="font-serif text-sm text-secondary leading-relaxed">
                  All data stays under NDA. We sign before you send anything. Your
                  data is used solely for the diagnostic and is never shared.
                </p>
              </div>
            </FadeIn>

            {/* Who it's for / not for */}
            <FadeIn delay={0.1}>
              <div className="space-y-10">
                <div>
                  <h3 className="font-sans text-xl font-bold text-ink mb-6">
                    This diagnostic works best if:
                  </h3>
                  <ul className="space-y-4">
                    {FOR_ITEMS.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-primary mt-1 shrink-0" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                            <path d="M13.5 3.5L6 11 2.5 7.5l-1 1L6 13l8.5-8.5z" />
                          </svg>
                        </span>
                        <p className="font-serif text-sm text-secondary leading-relaxed">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-sans text-xl font-bold text-ink mb-6">
                    This is NOT for:
                  </h3>
                  <ul className="space-y-4">
                    {NOT_FOR_ITEMS.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-secondary mt-1 shrink-0" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                            <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                          </svg>
                        </span>
                        <p className="font-serif text-sm text-secondary leading-relaxed">
                          {item}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Calendly booking ──────────────────────────────────────────────── */}
      <section id="book" className="bg-cream section-pad">
        <div className="container-site">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-sans text-3xl font-bold text-ink mb-4">
                Book the 30-min intake call
              </h2>
              <p className="font-serif text-lg text-secondary max-w-xl mx-auto">
                We&rsquo;ll confirm fit, answer any questions about the process, and
                send you the NDA and data template. The diagnostic starts the moment
                you send the files.
              </p>
            </div>

            {/* TODO: Replace the src below with your real Calendly URL */}
            {/* Format: https://calendly.com/YOUR_USERNAME/YOUR_EVENT_TYPE */}
            <div className="max-w-3xl mx-auto rounded-xl overflow-hidden border border-divider bg-subtle">
              <div className="p-10 text-center">
                <p className="font-sans text-sm font-semibold text-secondary mb-2">
                  Calendly Embed — Placeholder
                </p>
                <p className="font-serif text-sm text-muted mb-6">
                  In production: replace the src in the iframe below with your
                  Calendly scheduling link.
                </p>
                {/*
                  TODO: Uncomment and update the iframe below with your Calendly URL.
                  <iframe
                    src="https://calendly.com/REPLACE_WITH_CALENDLY_URL/30min"
                    width="100%"
                    height="700"
                    frameBorder="0"
                    title="Book a 30-min intake call"
                  />
                */}
                <Link
                  href="/contact"
                  className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors"
                >
                  Book the 30-min intake call →
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
