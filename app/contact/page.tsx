import type { Metadata } from 'next'
import Link from 'next/link'
import { FadeIn } from '@/components/ui/FadeIn'
import { ContactForm } from './ContactForm'

export const metadata: Metadata = {
  title: 'Get in Touch',
  description:
    'Book the free 60-day margin diagnostic or send us a message. We respond within 1 business day.',
  openGraph: {
    title: 'Get in Touch | Foundry Pricing & FP&A',
    description:
      'Book the free 60-day margin diagnostic or send us a message.',
  },
}

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-cream border-b border-divider py-16 md:py-20">
        <div className="container-site">
          <FadeIn>
            <h1 className="font-sans text-4xl sm:text-5xl font-bold text-ink leading-tight tracking-tightest mb-4">
              Get in touch
            </h1>
            <p className="font-serif text-lg text-secondary max-w-xl">
              Book the diagnostic directly, or send a message if you have
              questions first. We respond within 1 business day.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Two columns: Calendly + form ──────────────────────────────────── */}
      <section className="bg-subtle section-pad">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            {/* Calendly column */}
            <FadeIn>
              <div>
                <h2 className="font-sans text-2xl font-bold text-ink mb-3">
                  Book the diagnostic
                </h2>
                <p className="font-serif text-sm text-secondary leading-relaxed mb-8">
                  30-minute intake call. We confirm fit, answer your questions,
                  send an NDA, and get you the data template. The diagnostic
                  starts once you send the files.
                </p>

                {/* TODO: Replace the placeholder below with your real Calendly embed URL */}
                {/* Format: https://calendly.com/YOUR_USERNAME/YOUR_EVENT_TYPE */}
                <div className="rounded-lg border border-divider bg-cream overflow-hidden">
                  <div className="p-8 text-center">
                    <p className="font-sans text-sm font-semibold text-secondary mb-2">
                      Calendly Embed — Placeholder
                    </p>
                    <p className="font-serif text-xs text-muted mb-6 max-w-xs mx-auto">
                      Replace the iframe src below with your Calendly URL to activate live booking.
                    </p>
                    {/*
                      TODO: Uncomment and update src with your real Calendly URL:
                      <iframe
                        src="https://calendly.com/REPLACE_WITH_CALENDLY_URL/30min"
                        width="100%"
                        height="600"
                        frameBorder="0"
                        title="Book the 30-min intake call"
                      />
                    */}
                    <Link
                      href="/diagnostic#book"
                      className="inline-flex items-center bg-primary text-white font-sans font-semibold text-sm px-6 py-3 rounded hover:bg-primary-dark transition-colors"
                    >
                      Book the 30-min intake call →
                    </Link>
                  </div>
                </div>

                {/* Direct contact details */}
                <div className="mt-8 space-y-3 font-sans text-sm text-secondary">
                  {/* TODO: Replace with your real email */}
                  <p>
                    <span className="font-semibold text-ink">Email:</span>{' '}
                    <a href="mailto:hello@REPLACE_WITH_EMAIL" className="hover:text-primary transition-colors">
                      hello@REPLACE_WITH_EMAIL
                    </a>
                  </p>
                  {/* TODO: Replace with your LinkedIn URL */}
                  <p>
                    <span className="font-semibold text-ink">LinkedIn:</span>{' '}
                    <a
                      href="https://linkedin.com/company/REPLACE_WITH_LINKEDIN"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      linkedin.com/company/REPLACE_WITH_LINKEDIN
                    </a>
                  </p>
                  {/* TODO: Replace with real mailing address (required for CASL compliance) */}
                  <address className="not-italic pt-3 border-t border-divider leading-relaxed">
                    <span className="font-semibold text-ink">Mailing address:</span><br />
                    REPLACE_WITH_STREET_ADDRESS<br />
                    REPLACE_WITH_CITY, REPLACE_WITH_PROVINCE<br />
                    REPLACE_WITH_POSTAL_CODE, Canada
                  </address>
                </div>
              </div>
            </FadeIn>

            {/* Form column */}
            <FadeIn delay={0.1}>
              <div>
                <h2 className="font-sans text-2xl font-bold text-ink mb-3">
                  Send a message
                </h2>
                <p className="font-serif text-sm text-secondary leading-relaxed mb-8">
                  Not ready to book? Tell us what you&rsquo;re seeing. We&rsquo;ll
                  give you a straight answer on whether the diagnostic makes sense
                  for your situation.
                </p>
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
