import { useState } from 'react'
import { ArrowUpRight, Globe2, Menu, X } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { Logo } from './Logo'

interface HeaderProps {
  content: SiteContent
  locale: 'en' | 'ar'
  onLocaleChange: () => void
}

export function Header({ content, locale, onLocaleChange }: HeaderProps) {
  const [open, setOpen] = useState(false)

  const links = [
    { label: content.nav.home, href: '#top' },
    { label: content.nav.features, href: '#features' },
    { label: content.nav.howItWorks, href: '#how-it-works' },
    { label: content.nav.products, href: '#products' },
    { label: content.nav.plans, href: '#plans' },
    { label: content.nav.support, href: '#faq' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line/80 bg-brand-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="shrink-0" aria-label="ConTech home">
          <Logo className="h-10 w-auto sm:h-11" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-brand-muted transition hover:bg-white hover:text-brand-blue"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLocaleChange}
            className="hidden items-center gap-2 rounded-full border border-brand-line bg-white px-3.5 py-2 text-sm font-bold text-brand-navy transition hover:border-brand-sky/40 hover:text-brand-blue sm:inline-flex"
            aria-label={`${content.header.language}: ${content.otherLocaleName}`}
          >
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'en' ? 'ع' : 'EN'}</span>
          </button>

          <a
            href="#get-app"
            className="hidden items-center gap-2 rounded-full bg-brand-navy px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-blue sm:inline-flex"
          >
            {content.header.cta}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-line bg-white text-brand-navy transition hover:border-brand-sky/40 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? content.header.close : content.header.menu}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-brand-line bg-brand-bg lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-semibold text-brand-ink transition hover:bg-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onLocaleChange()
                  setOpen(false)
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-brand-line bg-white px-4 py-3 text-sm font-bold text-brand-navy"
              >
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                {content.otherLocaleName}
              </button>
              <a
                href="#get-app"
                onClick={() => setOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-navy px-4 py-3 text-sm font-bold text-white"
              >
                {content.header.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
