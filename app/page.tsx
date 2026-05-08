import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/ui/FadeIn'

export const metadata: Metadata = {
  title:
    'Fortune 500 Pricing Capability for $5–50M Distributors — Foundry Pricing & FP&A',
  description:
    'Fortune 500 distributors have run dedicated pricing teams for 30 years to recover 2–5 points of margin. AI now makes the same capability affordable for $10M operators. Free 60-day diagnostic surfaces $80K–$500K of recoverable margin before you pay us.',
  openGraph: {
    title:
      'Fortune 500 Pricing Capability for $5–50M Distributors — Foundry Pricing & FP&A',
    description:
      'The same pricing and FP&A capability Fortune 500 distributors have used for 30 years — now affordable for $10M operators. Free 60-day diagnostic.',
  },
}

// ─── Icons — problem grid ──────────────────────────────────────────────────────

function IconRebate() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <circle cx="20" cy="14" r="7" />
      <path d="M20 9v10M17.5 11.5h5a1.5 1.5 0 010 3h-5a1.5 1.5 0 000 3h5" />
      <path d="M20 21v5M16 29l4 4 4-4" />
    </svg>
  )
}

function IconCostFlat() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <path d="M6 30l9-14 7 7 7-11" />
      <path d="M6 20h28" strokeOpacity="0.35" />
      <circle cx="29" cy="12" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconBlindSpot() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <path d="M5 20s6-10 15-10 15 10 15 10-6 10-15 10S5 20 5 20z" />
      <circle cx="20" cy="20" r="4" />
      <path d="M7 7l26 26" strokeOpacity="0.55" />
    </svg>
  )
}

function IconDeadStock() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <path d="M20 5L35 13v14L20 35 5 27V13L20 5z" />
      <path d="M20 5v30M5 13l15 8 15-8" />
      <path d="M14 24l12 4M14 28l12-4" strokeOpacity="0.45" />
    </svg>
  )
}

function IconAuthority() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <rect x="8" y="12" width="24" height="18" rx="2" />
      <path d="M14 12V9a6 6 0 0112 0v3" />
      <path d="M20 22v-4M18 22h4" />
    </svg>
  )
}

function IconMinOrder() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <rect x="8" y="16" width="14" height="16" rx="1" />
      <path d="M10 16v-4a4 4 0 018 0v4" />
      <path d="M26 20h6M26 26h4M26 32h2" strokeOpacity="0.6" />
    </svg>
  )
}

function IconMixShift() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <circle cx="20" cy="20" r="14" />
      <path d="M20 6v14l10 10" />
      <path d="M20 20L6 20" strokeOpacity="0.4" />
    </svg>
  )
}

function IconFreight() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <rect x="2" y="14" width="22" height="14" rx="1" />
      <path d="M24 20h8l4 6v4H24V20z" />
      <circle cx="9" cy="31" r="3" />
      <circle cx="29" cy="31" r="3" />
      <path d="M12 20l4-6M16 14l4 6" strokeOpacity="0.5" />
    </svg>
  )
}

function IconContract() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <rect x="8" y="5" width="24" height="30" rx="2" />
      <path d="M14 14h12M14 20h12M14 26h8" />
      <path d="M27 27l6 6M27 33l6-6" />
    </svg>
  )
}

function IconDSO() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-8 h-8">
      <circle cx="20" cy="20" r="14" />
      <path d="M20 10v10l6 4" />
      <path d="M10 34l4-4M30 34l-4-4" strokeOpacity="0.5" />
    </svg>
  )
}

// ─── Icons — Built For You ─────────────────────────────────────────────────────

function IconCheck() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5 text-primary">
      <path d="M13.5 3.5L6 11 2.5 7.5l-1 1L6 13l8.5-8.5z" />
    </svg>
  )
}

function IconX() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="w-4 h-4 shrink-0 mt-0.5 text-secondary">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const CAPABILITY_ROWS = [
  {
    enterprise: 'Senior Pricing Manager — $180–220K/yr fully loaded',
    foundry: 'Included in retainer',
  },
  {
    enterprise: 'FP&A Manager — $150–200K/yr fully loaded',
    foundry: 'Included in retainer',
  },
  {
    enterprise: 'Big-4 working capital diagnostic — $50–200K per project',
    foundry: 'Free in 60-day diagnostic',
  },
  {
    enterprise: 'Custom pricing & margin tools — $200K+ build, 6 months',
    foundry: 'Built for your business in weeks',
  },
  {
    enterprise: 'Inventory optimization consultant — $50–150K per engagement',
    foundry: 'Included in retainer',
  },
  {
    enterprise: 'Quarterly pricing strategy reviews — $25–75K per quarter',
    foundry: 'Included in retainer',
  },
]

const FOR_ITEMS = [
  'A wholesale distribution, building materials, foodservice/specialty food, industrial/MRO supply, electrical wholesale, HVAC/plumbing distribution, fastener, jan-san, automotive parts, or paper/packaging business',
  '$5M to $50M in annual revenue (sweet spot: $10–$25M)',
  'An owner-operated or family-owned business — not PE-rolled, not a corporate division',
  '500+ active SKUs across multiple suppliers',
  '50+ active customers, with the top 10 driving 30–60% of revenue',
  '3+ supplier rebate or growth-incentive programs',
  'QuickBooks, Sage 50/300, NetSuite, Epicor, or similar — not SAP, not Oracle ERP',
  'A gross margin that has slipped 1–3 points over the last 12–24 months without you being able to pinpoint exactly why',
]

const NOT_FOR_ITEMS = [
  "You're below $2M in annual revenue",
  "You're a pure retailer with no supplier rebate exposure",
  "You're a SaaS, services, or non-physical-goods business",
  "You've been acquired by a private equity platform",
  "You already have a full-time pricing manager and FP&A lead in-house",
  "You're looking for tax compliance, audit, or bookkeeping work — that's not what we do",
]

const PROBLEMS = [
  {
    icon: <IconRebate />,
    name: 'Supplier rebate leakage',
    description: "Distributors typically leave 4% of margin on supplier rebates unclaimed — missed tiers, wrong accrual tracking, no early-warning system.",
    impact: '~$120K/year on a $10M business',
  },
  {
    icon: <IconCostFlat />,
    name: 'Cost-up, price-flat',
    description: "Suppliers raise costs on hundreds of SKUs. Sell prices don't follow. Margin quietly compresses 200–500 bps with no alert in QuickBooks.",
    impact: '2–5 pts of margin lost silently',
  },
  {
    icon: <IconBlindSpot />,
    name: 'Cost-to-serve blind spot',
    description: "Some of your top customers by revenue are losing you money once freight, returns, DSO, and order frequency are loaded into their P&L.",
    impact: 'Bottom 20% often consume 60–80% of variable overhead',
  },
  {
    icon: <IconDeadStock />,
    name: 'Dead inventory trap',
    description: "20–30% of inventory in well-run distributors is dead or slow. It costs roughly 25% of its own value per year to keep on the shelf.",
    impact: '$200K–$600K of trapped capital in a $10M business',
  },
  {
    icon: <IconAuthority />,
    name: 'Price authority leakage',
    description: "Sales reps discount without governance. At Fortune 500 distributors, pricing floors and approval workflows are standard. At most $10M operators, they don't exist.",
    impact: 'Unmanaged discounting costs 1–3% of margin on affected accounts',
  },
  {
    icon: <IconMinOrder />,
    name: 'Minimum order economics',
    description: "Orders below profitable minimums are fulfilled anyway. Pick cost, handling, and admin overhead bleed margin on transactions that look fine on the invoice.",
    impact: '15–25% of transactions in many distributors fall below profitable minimums',
  },
  {
    icon: <IconMixShift />,
    name: 'Product mix deterioration',
    description: "Revenue grows but higher-margin SKU categories shrink as a share. The mix shift is invisible without SKU-level margin tracking across periods.",
    impact: 'Mix shift can compress blended margin 100–200 bps with no single visible event',
  },
  {
    icon: <IconFreight />,
    name: 'Freight absorption creep',
    description: "Freight charges not passed through, or inconsistently applied. Especially acute in delivered-price markets where carrier costs are rising quarterly.",
    impact: 'Unrecovered freight typically runs 0.5–1.5% of revenue in distribution businesses',
  },
  {
    icon: <IconContract />,
    name: 'Contract price staleness',
    description: "Customer contracts set at one cost level but input prices change quarterly. Contracts aren't updated on schedule. The gap compounds.",
    impact: 'Stale contracts are among the fastest sources of erosion in rebate-heavy businesses',
  },
  {
    icon: <IconDSO />,
    name: 'DSO & payment terms drag',
    description: "Extended terms granted without margin pricing. Net-60 has a real cost-of-capital impact that doesn't appear in gross margin but destroys net contribution.",
    impact: 'Net-60 vs. net-30 represents 0.5–1% of effective margin on affected accounts',
  },
]

const STEPS = [
  {
    number: '01',
    title: 'The Diagnostic',
    flag: '60 days · Free',
    description:
      'Send us your trailing 12-month purchase and sales CSVs. We run the same analysis Fortune 500 pricing teams run on their own businesses every quarter — across rebate programs, SKU margin drift, customer profitability, and inventory health. Written report in 5 business days.',
  },
  {
    number: '02',
    title: 'The Custom Tool Build',
    flag: '$15K–$25K · One-time',
    description:
      'We build a dashboard tied directly to your data — rebate tier tracker, margin-drift watch, customer P&L matrix, dead-stock heat map. Built once, owned by you. Not a SaaS subscription.',
  },
  {
    number: '03',
    title: 'The Strategic Layer',
    flag: '$5K–$7.5K/month',
    description:
      'Our pricing and FP&A team interprets the data, recommends specific moves, and holds the strategy with you monthly. The equivalent of a pricing director and FP&A lead — without the full-time headcount.',
  },
]

const DIFFS = [
  {
    heading: "We're not accountants. We're operators.",
    body: 'Our team ran pricing and FP&A inside Fortune 500 distributors. The methodology comes from inside the largest distribution businesses in North America — now custom-built for yours.',
  },
  {
    heading: "We replace the team you couldn't afford.",
    body: 'Pricing manager + FP&A lead + working capital specialist + inventory optimization — historically $600K–$1M of fully loaded headcount. One retainer.',
  },
  {
    heading: 'You own the tools.',
    body: 'The dashboards, the data models, the playbooks — all yours. No SaaS subscription holding your data hostage. When the engagement ends, the work stays.',
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/* ── 1. Hero ───────────────────────────────────────────────────────── */}
      <section className="relative bg-ink dot-grid overflow-hidden">
        <div className="container-site py-28 md:py-36 lg:py-40 relative z-10">
          <FadeIn direction="none" delay={0}>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-6">
              For $5M–$50M Wholesale Distributors
            </p>
          </FadeIn>
          <FadeIn delay={0.07}>
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold text-cream leading-[1.1] tracking-tightest text-balance max-w-3xl mb-7">
              Your gross margin is bleeding 1–3 points a year.{' '}
              <span className="text-primary">We find where.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.14}>
            <p className="font-serif text-lg sm:text-xl text-muted leading-relaxed max-w-2xl mb-10">
              Fortune 500 distributors have been running dedicated pricing and FP&amp;A
              teams for 30 years to find 2–5 points of margin. AI now makes the same
              capability affordable for $10M operators. We build the tools, run the
              diagnostic, and bring the senior advisory — for less than the cost of a
              single pricing analyst.
            </p>
          </FadeIn>
          <FadeIn delay={0.21}>
            <Link
              href="/diagnostic"
              className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
            >
              Book the free 60-day diagnostic →
            </Link>
            <p className="mt-4 font-sans text-sm text-muted">
              No credit card. No pitch. Walk with a clean P&amp;L review either way.
            </p>
          </FadeIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cream to-transparent" />
      </section>

      {/* ── 2. Capability Gap ─────────────────────────────────────────────── */}
      <section className="bg-cream section-pad border-b border-divider">
        <div className="container-site">
          <FadeIn>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-4">
              Why Mid-Market Leaks Margin
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-ink mb-6 max-w-3xl text-balance">
              Fortune 500 distributors recover 2–5 points of margin every year.
              They&rsquo;ve been doing it for 30 years. Until now, you couldn&rsquo;t
              afford the team.
            </h2>
            <p className="font-serif text-base text-secondary leading-relaxed max-w-2xl mb-12">
              The Fortune 500 has run dedicated pricing teams, FP&amp;A teams, and
              Big-4 working capital consultants for decades because the math works at
              scale: 1 point of margin on $500M is $5M, easily justifying $1M+ in
              fully loaded headcount. The same point on $10M is $100K — real money,
              but never enough to justify the team. AI fixed that.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="rounded-xl border border-divider overflow-hidden">
              {/* Table header */}
              <div className="grid grid-cols-2 bg-ink px-6 py-4">
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-muted">
                  Enterprise Playbook
                </span>
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-primary">
                  Foundry Equivalent
                </span>
              </div>

              {/* Rows */}
              {CAPABILITY_ROWS.map((row, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-2 px-6 py-4 gap-6 ${
                    i % 2 === 0 ? 'bg-cream' : 'bg-subtle'
                  }`}
                >
                  <p className="font-sans text-sm text-ink">{row.enterprise}</p>
                  <p className="font-sans text-sm text-secondary font-medium">
                    {row.foundry}
                  </p>
                </div>
              ))}

              {/* Total row */}
              <div className="grid grid-cols-2 px-6 py-5 gap-6 bg-ink">
                <p className="font-sans text-sm font-bold text-cream">
                  Annual enterprise spend: $655K – $1.04M+
                </p>
                <p className="font-sans text-sm font-bold text-primary">
                  Foundry retainer: from $5,000/month
                </p>
              </div>
            </div>

            <p className="mt-6 font-serif text-sm text-primary italic">
              The strategy work has always been the value. AI just made it
              affordable.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── 3. Built For You ──────────────────────────────────────────────── */}
      <section className="bg-subtle section-pad">
        <div className="container-site">
          <FadeIn>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-4">
              Built For You If
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-ink mb-12 max-w-2xl text-balance">
              You probably know in 30 seconds whether this is built for you.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
            {/* Left — FOR */}
            <FadeIn delay={0.06}>
              <div className="bg-cream rounded-xl border border-divider p-7 h-full">
                <h3 className="font-sans text-sm font-bold text-ink uppercase tracking-widest mb-6">
                  This is built for you if you run:
                </h3>
                <ul className="space-y-4">
                  {FOR_ITEMS.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <IconCheck />
                      <p className="font-serif text-sm text-secondary leading-relaxed">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Right — NOT FOR */}
            <FadeIn delay={0.1}>
              <div className="bg-cream rounded-xl border border-divider p-7 h-full">
                <h3 className="font-sans text-sm font-bold text-secondary uppercase tracking-widest mb-6">
                  This is not built for you if:
                </h3>
                <ul className="space-y-4">
                  {NOT_FOR_ITEMS.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <IconX />
                      <p className="font-serif text-sm text-muted leading-relaxed">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.12}>
            <div className="text-center">
              <p className="font-serif text-base text-secondary mb-8">
                If most of the left column describes you, the diagnostic was built
                for your situation specifically.
              </p>
              <Link
                href="/diagnostic"
                className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
              >
                Book the 60-day diagnostic →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 4. 10 Problems ────────────────────────────────────────────────── */}
      <section className="bg-subtle dot-grid-light section-pad">
        <div className="container-site">
          <FadeIn>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-4">
              What We Solve
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-ink mb-4 max-w-2xl text-balance">
              10 specific leaks Fortune 500 pricing teams have been fixing for 30
              years.
            </h2>
            <p className="font-serif text-lg text-secondary mb-14 max-w-xl">
              Each one is findable in your data. Each one is fixable. Together
              they&rsquo;re the 2–5 margin points you&rsquo;ve been quietly losing.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PROBLEMS.map((p, i) => (
              <FadeIn key={i} delay={Math.min(i * 0.05, 0.35)}>
                <div className="bg-cream rounded-lg p-7 border border-divider hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full flex gap-5">
                  <div className="text-secondary shrink-0 mt-0.5">{p.icon}</div>
                  <div>
                    <div className="font-sans text-xs font-bold text-primary uppercase tracking-wider mb-1">
                      #{i + 1}
                    </div>
                    <h3 className="font-sans text-base font-bold text-ink mb-2">
                      {p.name}
                    </h3>
                    <p className="font-serif text-sm text-secondary leading-relaxed mb-3">
                      {p.description}
                    </p>
                    <p className="font-sans text-xs font-semibold text-primary">
                      {p.impact}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Why Now ────────────────────────────────────────────────────── */}
      <section className="bg-ink section-pad">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <p className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-4">
                Why Now
              </p>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-cream mb-8 text-balance">
                The capability that used to require hiring 3–5 specialists. Now a
                single retainer.
              </h2>
              <div className="space-y-5 font-serif text-base text-muted leading-relaxed">
                <p>
                  For decades, finding 2–5 points of margin in a distribution
                  business required a dedicated team: a pricing manager, an FP&amp;A
                  lead, a working capital consultant, an inventory specialist. The
                  fully loaded cost ran $600K to $1M+ annually. That math worked at
                  Fortune 500 scale. It never worked at $10M.
                </p>
                <p className="text-cream font-semibold font-sans">
                  AI eliminated the cost wall.
                </p>
                <p>
                  We now build the custom pricing and FP&amp;A tools that historically
                  cost $200,000 to develop — in weeks, custom for your business, at
                  less than 5% of historic cost. The senior team that interprets the
                  data and recommends the moves operates fractionally across multiple
                  clients, bringing operator-grade depth without the enterprise
                  headcount. What was once a $1M+ annual capability is now a single
                  $5–7.5K/month retainer.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} direction="left">
              <div className="space-y-5 mt-12 lg:mt-14">
                {[
                  {
                    stat: '$200K+',
                    label: 'Historic cost to build a custom pricing tool',
                    now: 'Built in weeks at <5% of that cost',
                  },
                  {
                    stat: '$600K–$1M',
                    label: 'Historic annual cost of a full pricing & FP&A team',
                    now: 'From $5K/month as a single retainer',
                  },
                  {
                    stat: '6 months',
                    label: 'Historic build and deployment timeline',
                    now: 'Weeks, custom for your business',
                  },
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <div className="font-sans text-3xl font-bold text-primary tracking-tightest mb-1">
                      {item.stat}
                    </div>
                    <p className="font-serif text-sm text-muted mb-2">{item.label}</p>
                    <p className="font-sans text-xs font-semibold text-cream/70 uppercase tracking-wider">
                      Now: {item.now}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 6. How it works ───────────────────────────────────────────────── */}
      <section className="bg-cream section-pad border-b border-divider">
        <div className="container-site">
          <FadeIn>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-ink mb-16 max-w-xl text-balance">
              How it works
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {STEPS.map((step, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div>
                  <div className="font-sans text-5xl font-bold text-primary/20 mb-4 tracking-tightest">
                    {step.number}
                  </div>
                  <h3 className="font-sans text-xl font-bold text-ink mb-2">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs font-semibold text-primary uppercase tracking-wider mb-4">
                    {step.flag}
                  </p>
                  <p className="font-serif text-sm text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Who We Are ─────────────────────────────────────────────────── */}
      <section className="bg-subtle section-pad">
        <div className="container-site">
          <FadeIn>
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-4">
                Who We Are
              </p>
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-ink mb-6 text-balance">
                An operator team — not a generalist consultancy.
              </h3>
              <p className="font-serif text-base text-secondary leading-relaxed mb-8">
                Foundry&rsquo;s team has spent careers running pricing functions,
                building margin-recovery tools, and conducting institutional finance
                work inside enterprise distributors. Same playbooks, same
                methodologies, now AI-augmented and custom-built for $5–50M
                operators. We&rsquo;ve shipped this work at Fortune 500 scale. We
                now ship it at yours.
              </p>
              <Link
                href="/diagnostic"
                className="inline-flex items-center bg-primary text-white font-sans font-semibold text-base px-7 py-3.5 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
              >
                Start with the free diagnostic →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 8. Why We're Different ────────────────────────────────────────── */}
      <section className="bg-cream section-pad border-b border-divider">
        <div className="container-site">
          <FadeIn>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold text-ink mb-14 max-w-xl text-balance">
              Why we&rsquo;re different from a generic fractional CFO firm
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DIFFS.map((d, i) => (
              <FadeIn key={i} delay={i * 0.09}>
                <div className="bg-subtle rounded-lg p-8 border border-divider h-full">
                  <div className="w-8 h-1 bg-primary mb-6 rounded-full" />
                  <h3 className="font-sans text-base font-bold text-ink mb-3">
                    {d.heading}
                  </h3>
                  <p className="font-serif text-sm text-secondary leading-relaxed">
                    {d.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. Final CTA ──────────────────────────────────────────────────── */}
      <section className="bg-ink dot-grid section-pad">
        <div className="container-site text-center">
          <FadeIn>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-6 max-w-3xl mx-auto text-balance leading-tight">
              If your margin has slipped over the last 18 months, the diagnostic is
              free.
            </h2>
            <p className="font-serif text-lg text-muted mb-10 max-w-xl mx-auto">
              We work with $5M–$50M wholesale distributors in Canada and the United
              States. Send us your data and we&rsquo;ll show you exactly where the
              margin went — before you decide whether to engage.
            </p>
            <Link
              href="/diagnostic"
              className="inline-flex items-center bg-primary text-white font-sans font-semibold text-lg px-10 py-5 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
            >
              Book the diagnostic →
            </Link>
            <p className="mt-5 font-sans text-sm text-muted">
              No charge. No pitch. If there&rsquo;s nothing to find, you walk with a
              clean audit.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
