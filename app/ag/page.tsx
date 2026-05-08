import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/ui/FadeIn'

export const metadata: Metadata = {
  title: 'Margin Recovery for Agricultural Distributors & Farm Businesses',
  description:
    'Ag input distribution, farm supply, food and beverage processing, specialty produce. Tariff exposure, input cost volatility, complex rebate programs — the strategic pricing problems in ag are different, and we know them.',
  openGraph: {
    title: 'Margin Recovery for Ag Distributors | Foundry Pricing & FP&A',
    description:
      'Fertilizer and chemical rebate programs, prepay analysis, volatile input cost cycles — purpose-built pricing analysis for ag and farm businesses.',
  },
}

const AG_DIAGNOSTICS = [
  {
    heading: 'Fertilizer & chemical rebate program leakage',
    body: 'Major ag-input suppliers run multi-tier, multi-product rebate structures that are among the most complex in any industry. We map every program against your actual purchase volume, identify tier gaps, and quantify unclaimed margin by supplier.',
  },
  {
    heading: 'Prepay program structure analysis',
    body: 'Prepay programs lock in volume but often give away margin disguised as discounts or financing terms. We model the actual cost of capital against the rebate value to tell you whether the prepay is working for you or against you.',
  },
  {
    heading: 'Customer profitability with ag-specific drivers',
    body: 'Delivery routes, custom application services, seasonal payment terms, and grower credit risk all affect true customer profitability in ways a standard P&L won\'t show. We load those variables in.',
  },
  {
    heading: 'Input cost vs. retail price tracking through volatile cycles',
    body: 'Fertilizer, chemical, and seed prices move fast. We build a SKU-level margin drift tracker that flags every instance where cost moved without proportional price action — across every commodity cycle in your trailing 12 months.',
  },
]

export default function AgPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-ink dot-grid section-pad">
        <div className="container-site">
          <FadeIn>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-5">
              Who We Help
            </p>
            <h1 className="font-sans text-4xl sm:text-5xl font-bold text-cream leading-tight tracking-tightest text-balance max-w-3xl mb-7">
              Margin recovery for agricultural distributors and farm businesses
            </h1>
            <p className="font-serif text-lg sm:text-xl text-muted leading-relaxed max-w-2xl mb-10">
              Ag input distribution, farm supply, food and beverage processing,
              specialty produce. Tariff exposure, input cost volatility, complex
              supplier rebate programs, prepay programs — the strategic pricing
              problems are different in ag, and we know them.
            </p>
            <Link
              href="/diagnostic"
              className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
            >
              Book the 60-day ag diagnostic →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── Why ag is different ───────────────────────────────────────────── */}
      <section className="bg-cream section-pad border-b border-divider">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <h2 className="font-sans text-3xl font-bold text-ink mb-6 text-balance">
                Why ag is different — and why we get it
              </h2>
              <div className="space-y-5 font-serif text-base text-secondary leading-relaxed">
                <p>
                  Our team has spent years inside one of the largest private
                  agricultural commodities firms in the world. The complexity of
                  fertilizer rebate structures, prepay programs, the impact of input
                  cost swings on grower margins, and the unique pricing problems of
                  ag distribution aren&rsquo;t a side specialty — they&rsquo;re a
                  core part of how we built our playbook.
                </p>
                <p>
                  The $1.7M revenue increment we delivered at a global ag commodities
                  firm came from exactly this work: pricing guardrails, rebate
                  tracking discipline, and a margin-reporting system that showed
                  leadership where they were giving away margin they didn&rsquo;t
                  have to.
                </p>
                <p>
                  We bring that same level of specificity to $5M–$50M ag
                  distributors and input businesses.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="bg-subtle rounded-lg border border-divider p-8">
                <h3 className="font-sans text-lg font-bold text-ink mb-6">
                  Ag businesses we work with
                </h3>
                <ul className="space-y-4">
                  {[
                    'Fertilizer, chemical, and seed distributors',
                    'Farm supply and co-op distribution',
                    'Food and beverage processors with commodity input exposure',
                    'Specialty produce and fresh distribution',
                    'Custom application service businesses',
                    'Agricultural equipment dealers with parts/consumables',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-primary shrink-0 mt-1" aria-hidden="true">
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
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── What the diagnostic surfaces ──────────────────────────────────── */}
      <section className="bg-subtle section-pad border-b border-divider">
        <div className="container-site">
          <FadeIn>
            <h2 className="font-sans text-3xl font-bold text-ink mb-12 text-balance">
              What the diagnostic surfaces for ag businesses
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AG_DIAGNOSTICS.map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="bg-cream rounded-lg p-8 border border-divider hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full">
                  <div className="w-8 h-1 bg-primary rounded-full mb-5" />
                  <h3 className="font-sans text-base font-bold text-ink mb-3">
                    {item.heading}
                  </h3>
                  <p className="font-serif text-sm text-secondary leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── The broader context: tariffs & volatility ─────────────────────── */}
      <section className="bg-ink section-pad">
        <div className="container-site">
          <FadeIn>
            <div className="max-w-3xl">
              <h2 className="font-sans text-3xl font-bold text-cream mb-6 text-balance">
                Tariff exposure and input cost volatility require a live pricing operation, not an annual review
              </h2>
              <p className="font-serif text-base text-muted leading-relaxed mb-6">
                The businesses that got hurt the most in recent commodity and tariff
                cycles were the ones running static sell-price lists against a
                cost base that moved weekly. The ones that held margin had a system:
                cost triggers, price-action workflows, and customer-level margin
                floors.
              </p>
              <p className="font-serif text-base text-muted leading-relaxed mb-10">
                That system is exactly what we build. The diagnostic shows you where
                the gaps are. The engagement builds the infrastructure to close them.
              </p>
              <Link
                href="/diagnostic"
                className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
              >
                Book the 60-day ag diagnostic →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
