import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/ui/FadeIn'

export const metadata: Metadata = {
  title: 'Margin Recovery for Wholesale Distributors',
  description:
    'Industrial supply, electrical wholesale, building materials, HVAC, foodservice, jan-san. If you operate $5M–$50M in revenue with rebate-heavy supplier programs and a 500+ SKU catalog, this is built for you.',
  openGraph: {
    title: 'Margin Recovery for Wholesale Distributors | Foundry Pricing & FP&A',
    description:
      'Custom pricing and FP&A consulting for $5M–$50M wholesale distributors. Free 60-day diagnostic surfaces $80K–$300K of recoverable margin.',
  },
}

function IconRebate() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <circle cx="20" cy="14" r="7" />
      <path d="M20 9v10M17.5 11.5h5a1.5 1.5 0 010 3h-5a1.5 1.5 0 000 3h5" />
      <path d="M20 21v4M16 28l4 4 4-4" />
    </svg>
  )
}

function IconMarginDrift() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <path d="M8 30l8-14 6 6 6-10" />
      <path d="M8 20h24" strokeOpacity="0.35" />
      <circle cx="32" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconCustomer() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <circle cx="20" cy="14" r="5" />
      <path d="M10 32c0-5.523 4.477-10 10-10s10 4.477 10 10" />
      <path d="M28 22l4 4M28 26l4-4" />
    </svg>
  )
}

function IconInventory() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <path d="M20 6L34 13v14L20 34 6 27V13L20 6z" />
      <path d="M20 6v28M6 13l14 7 14-7" />
    </svg>
  )
}

const LEAKS = [
  {
    icon: <IconRebate />,
    name: 'Supplier rebate leakage',
    example:
      'An HVACR distributor was $2,000 short of a tier worth $10,000. Their supplier alerted them. Most distributors don\'t get that call — and there are usually 8–15 programs like this running simultaneously.',
    impact: '~$120K/year unclaimed on a $10M business',
  },
  {
    icon: <IconMarginDrift />,
    name: 'Cost-up, price-flat margin compression',
    example:
      'One distributor\'s data showed 5,000 transactions on a single SKU over 12 months where cost moved up but sell price didn\'t budge. Multiply that across 200 SKUs.',
    impact: '200–500 bps of margin quietly compressed',
  },
  {
    icon: <IconCustomer />,
    name: 'Cost-to-serve blind spot',
    example:
      'High-frequency, small-order customers with net-90 terms and above-average returns look fine on a revenue report. Load in freight, pick cost, DSO, and return rate — and they\'re often negative.',
    impact: 'Bottom 20% of customers often consume 60–80% of variable overhead',
  },
  {
    icon: <IconInventory />,
    name: 'Dead inventory trap',
    example:
      'A building materials dealer had 28% of their SKU count classified as dead — no sales in 12 months. Carrying cost alone was running $180K/year on $720K of trapped capital.',
    impact: '$200K–$600K trapped capital per $10M in revenue',
  },
]

const FINDINGS = [
  '8–15 supplier rebate programs trending below tier, worth $40K–$200K in unclaimed margin',
  '30–80 SKUs where supplier cost rose >5% with no proportional sell-price change, worth $80K–$300K of recoverable margin',
  'Bottom 20% of customers consuming 60–80% of variable overhead at near-zero or negative contribution margin',
  '$200K–$600K of trapped capital in dead/slow inventory, approximately 25% of which is bleeding annually in carrying cost',
]

export default function DistributorsPage() {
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
              Custom margin recovery for wholesale distributors
            </h1>
            <p className="font-serif text-lg sm:text-xl text-muted leading-relaxed max-w-2xl mb-10">
              Industrial supply, electrical wholesale, building materials, HVAC and
              plumbing distribution, foodservice, fastener and PT, jan-san. If you
              operate $5M–$50M in revenue with rebate-heavy supplier programs and a
              500+ SKU catalog, this is built for you.
            </p>
            <Link
              href="/diagnostic"
              className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
            >
              Book the 60-day distributor diagnostic →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── The four leaks ────────────────────────────────────────────────── */}
      <section className="bg-cream section-pad border-b border-divider">
        <div className="container-site">
          <FadeIn>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-ink mb-4 text-balance">
              The four leaks distributors miss
            </h2>
            <p className="font-serif text-lg text-secondary mb-14 max-w-2xl">
              These don&rsquo;t surface in standard reporting. They only show up
              when you build a model that loads the right variables.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEAKS.map((leak, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="bg-subtle rounded-lg p-8 border border-divider hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full">
                  <div className="text-secondary mb-5">{leak.icon}</div>
                  <h3 className="font-sans text-lg font-bold text-ink mb-3">
                    {leak.name}
                  </h3>
                  <p className="font-serif text-sm text-secondary leading-relaxed mb-5 italic">
                    &ldquo;{leak.example}&rdquo;
                  </p>
                  <p className="font-sans text-sm font-semibold text-primary">
                    {leak.impact}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Typical findings ──────────────────────────────────────────────── */}
      <section className="bg-ink section-pad">
        <div className="container-site">
          <FadeIn>
            <h2 className="font-sans text-3xl font-bold text-cream mb-12 text-balance">
              What the diagnostic typically surfaces for distributors
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {FINDINGS.map((finding, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="flex items-start gap-4 bg-white/5 rounded-lg p-6 border border-white/10">
                  <span className="font-sans text-2xl font-bold text-primary/50 shrink-0 leading-none">
                    {i + 1}
                  </span>
                  <p className="font-serif text-sm text-muted leading-relaxed">
                    {finding}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works reminder ─────────────────────────────────────────── */}
      <section className="bg-subtle section-pad">
        <div className="container-site">
          <FadeIn>
            <div className="max-w-2xl">
              <h2 className="font-sans text-3xl font-bold text-ink mb-6">
                The process is simple
              </h2>
              <p className="font-serif text-base text-secondary leading-relaxed mb-6">
                Send us a CSV of your trailing 12 months of purchases and sales —
                the standard export from QuickBooks, Sage, or NetSuite. We sign an
                NDA before you send anything. In 5 business days, you have a written
                report showing every dollar of identified margin leakage.
              </p>
              <p className="font-serif text-base text-secondary leading-relaxed mb-10">
                Then a 30-minute call to walk through the findings. No pitch. You
                decide if you want to go further.
              </p>
              <Link
                href="/diagnostic"
                className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
              >
                Book the 60-day distributor diagnostic →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
