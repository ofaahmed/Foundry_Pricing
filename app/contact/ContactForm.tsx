'use client'

import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      // TODO: Replace REPLACE_WITH_FORMSPREE_ID with your actual Formspree form ID
      // Sign up at https://formspree.io — the form ID is in the endpoint URL
      const res = await fetch('https://formspree.io/f/REPLACE_WITH_FORMSPREE_ID', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-subtle border border-divider rounded-lg p-10 text-center">
        <div className="text-primary mb-4" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 mx-auto">
            <circle cx="24" cy="24" r="20" />
            <path d="M16 24l6 6 10-12" />
          </svg>
        </div>
        <h3 className="font-sans text-xl font-bold text-ink mb-3">Message sent</h3>
        <p className="font-serif text-sm text-secondary leading-relaxed">
          We&rsquo;ll get back to you within 1 business day. If this is time-sensitive,{' '}
          book a call directly via the diagnostic page.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block font-sans text-sm font-semibold text-ink mb-2">
            Name <span className="text-primary" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full border border-divider rounded px-4 py-3 font-serif text-sm text-ink bg-cream placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="company" className="block font-sans text-sm font-semibold text-ink mb-2">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className="w-full border border-divider rounded px-4 py-3 font-serif text-sm text-ink bg-cream placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
            placeholder="Business name"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block font-sans text-sm font-semibold text-ink mb-2">
          Email <span className="text-primary" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full border border-divider rounded px-4 py-3 font-serif text-sm text-ink bg-cream placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label htmlFor="revenue" className="block font-sans text-sm font-semibold text-ink mb-2">
          Annual revenue (approximate)
        </label>
        <select
          id="revenue"
          name="revenue"
          className="w-full border border-divider rounded px-4 py-3 font-serif text-sm text-ink bg-cream focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
        >
          <option value="">Select range</option>
          <option value="$2M–$5M">$2M–$5M</option>
          <option value="$5M–$15M">$5M–$15M</option>
          <option value="$15M–$30M">$15M–$30M</option>
          <option value="$30M–$50M">$30M–$50M</option>
          <option value="$50M+">$50M+</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block font-sans text-sm font-semibold text-ink mb-2">
          What&rsquo;s going on? <span className="text-primary" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full border border-divider rounded px-4 py-3 font-serif text-sm text-ink bg-cream placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition resize-none"
          placeholder="Briefly describe what you're seeing — margin slip, rebate confusion, inventory issues, or just 'not sure where to start' is fine."
        />
      </div>

      {/* Hidden field for Formspree spam protection */}
      <input type="text" name="_gotcha" className="hidden" aria-hidden="true" />

      {status === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 rounded text-sm font-serif text-red-800" role="alert">
          Something went wrong. Please try again or email us directly.
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full sm:w-auto bg-primary text-white font-sans font-semibold text-base px-8 py-4 rounded hover:bg-primary-dark transition-colors active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none"
        >
          {status === 'loading' ? 'Sending…' : 'Send message →'}
        </button>
      </div>

      <p className="font-sans text-xs text-muted leading-relaxed">
        By submitting this form, you agree to be contacted about our services. You can
        unsubscribe at any time by emailing hello@REPLACE_WITH_EMAIL with
        &ldquo;unsubscribe&rdquo; in the subject line.{' '}
        {/* TODO: Replace email above */}
      </p>
    </form>
  )
}
