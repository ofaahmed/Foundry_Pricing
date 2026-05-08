import Link from 'next/link'

const LINKS = [
  { label: 'The Diagnostic', href: '/diagnostic' },
  { label: 'Contact', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="font-sans font-bold text-xl text-cream mb-1 tracking-tighter">
              Foundry
            </div>
            <div className="font-sans text-sm font-medium text-muted mb-5">
              Pricing &amp; FP&amp;A
            </div>
            <p className="font-serif text-sm text-muted leading-relaxed">
              Fortune 500 pricing capability for $5M–$50M wholesale distributors
              in Canada and the United States.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-muted mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-muted hover:text-cream transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-muted mb-5">
              Contact
            </h4>
            <div className="space-y-3 font-sans text-sm text-muted">
              {/* TODO: Replace with your real email address */}
              <p>
                <a
                  href="mailto:hello@REPLACE_WITH_EMAIL"
                  className="hover:text-cream transition-colors"
                >
                  hello@REPLACE_WITH_EMAIL
                </a>
              </p>
              {/* TODO: Replace with your LinkedIn company page URL */}
              <p>
                <a
                  href="https://linkedin.com/company/REPLACE_WITH_LINKEDIN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream transition-colors"
                >
                  LinkedIn
                </a>
              </p>
              {/* TODO: Replace with real mailing address — required for CASL compliance */}
              <address className="not-italic pt-2 border-t border-white/10 leading-relaxed">
                REPLACE_WITH_STREET_ADDRESS<br />
                REPLACE_WITH_CITY, REPLACE_WITH_PROVINCE<br />
                REPLACE_WITH_POSTAL_CODE<br />
                Canada
              </address>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-sans text-xs text-muted">
            © 2026 Foundry Pricing &amp; FP&amp;A. All rights reserved. Available
            across Canada and the United States.
          </p>
          <p className="font-sans text-xs text-muted max-w-xs sm:text-right">
            {/* CASL unsubscribe notice */}
            To unsubscribe from our communications, email{' '}
            <a
              href="mailto:hello@REPLACE_WITH_EMAIL?subject=unsubscribe"
              className="hover:text-cream transition-colors underline"
            >
              hello@REPLACE_WITH_EMAIL
            </a>{' '}
            with &ldquo;unsubscribe&rdquo; in the subject.
          </p>
        </div>
      </div>
    </footer>
  )
}
