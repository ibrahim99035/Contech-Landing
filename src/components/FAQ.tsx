import { ChevronDown, HelpCircle } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function FAQ({ content }: { content: SiteContent }) {
  return (
    <section id="faq" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow={content.faq.eyebrow}
                title={content.faq.title}
                body={content.faq.body}
              />
              <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-yellow/20 text-brand-navy">
                <HelpCircle className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>
          </Reveal>

          <div className="space-y-3">
            {content.faq.items.map((item, index) => (
              <Reveal key={item.question} delay={index * 50}>
                <details className="faq-item group rounded-2xl border border-brand-line bg-white px-5 py-4 transition open:border-brand-sky/30 open:shadow-sm sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-start">
                    <span className="font-display text-sm font-extrabold text-brand-ink sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className="faq-chevron h-5 w-5 shrink-0 text-brand-muted transition-transform duration-300"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-brand-muted">{item.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
