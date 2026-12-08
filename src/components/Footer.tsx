import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { Logo } from './Logo'

export function Footer({ content }: { content: SiteContent }) {
  return (
    <footer className="relative overflow-hidden bg-brand-navy text-white">
      <div className="pattern-fade pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" aria-label="ConTech home">
              <Logo variant="white" className="h-11 w-auto" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100/70">{content.footer.tagline}</p>
            <div className="mt-5 space-y-2.5 text-sm text-blue-100/75">
              <a
                href={`mailto:${content.footer.email}`}
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                {content.footer.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                {content.footer.location}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-yellow-soft">
              {content.footer.productHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/75">
              <li>
                <a href="#features" className="transition hover:text-white">
                  {content.footer.productLinks.features}
                </a>
              </li>
              <li>
                <a href="#products" className="transition hover:text-white">
                  {content.footer.productLinks.products}
                </a>
              </li>
              <li>
                <a href="#plans" className="transition hover:text-white">
                  {content.footer.productLinks.plans}
                </a>
              </li>
              <li>
                <a href="#get-app" className="transition hover:text-white">
                  {content.footer.productLinks.getApp}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-yellow-soft">
              {content.footer.companyHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/75">
              <li>
                <a href="#audiences" className="transition hover:text-white">
                  {content.footer.companyLinks.about}
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-white">
                  {content.footer.companyLinks.support}
                </a>
              </li>
              <li>
                <a href="#get-app" className="transition hover:text-white">
                  {content.footer.companyLinks.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-yellow-soft">
              {content.footer.legalHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/75">
              <li>
                <a href="#" className="transition hover:text-white">
                  {content.footer.legalLinks.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-white">
                  {content.footer.legalLinks.terms}
                </a>
              </li>
            </ul>
            <a
              href="#get-app"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white transition hover:border-brand-yellow hover:text-brand-yellow"
            >
              {content.header.cta}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-blue-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>{content.footer.copyright}</p>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-blue-100/80">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
            {content.footer.builtInEgypt}
          </span>
        </div>
      </div>
    </footer>
  )
}
