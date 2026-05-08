'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const NAV = [
  { label: 'The Diagnostic', href: '/diagnostic' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200',
        scrolled
          ? 'bg-cream/96 backdrop-blur-md shadow-sm border-b border-divider'
          : 'bg-cream/90 backdrop-blur-sm border-b border-divider/60',
      )}
    >
      <div className="container-site">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="font-sans font-bold text-ink tracking-tighter hover:text-primary transition-colors"
          >
            <span className="text-lg">Foundry</span>
            <span className="hidden sm:inline text-sm font-medium text-secondary ml-2">
              Pricing &amp; FP&amp;A
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-sans text-sm font-medium transition-colors',
                  pathname === item.href ? 'text-ink' : 'text-secondary hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/diagnostic"
              className="ml-1 bg-primary text-white font-sans text-sm font-semibold px-4 py-2 rounded hover:bg-primary-dark transition-colors active:scale-[0.98]"
            >
              Book the diagnostic →
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 -mr-2 text-ink rounded"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream border-t border-divider px-4 pb-5 pt-3">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-3 font-sans text-base font-medium text-ink border-b border-divider last:border-0"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/diagnostic"
            className="mt-4 block text-center bg-primary text-white font-sans font-semibold px-4 py-3 rounded hover:bg-primary-dark transition-colors"
          >
            Book the diagnostic →
          </Link>
        </div>
      )}
    </header>
  )
}
