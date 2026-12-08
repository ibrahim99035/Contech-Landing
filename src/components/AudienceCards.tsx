import { ArrowRight, Building2, CheckCircle2, Home } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function AudienceCards({ content }: { content: SiteContent }) {
  const cards = [
    {
      ...content.audiences.home,
      href: '#get-app',
      icon: Home,
      accent: 'from-brand-sky/15 via-white to-white',
      iconClass: 'bg-brand-sky/10 text-brand-sky',
    },
    {
      ...content.audiences.property,
      href: '#get-app',
      icon: Building2,
      accent: 'from-brand-yellow/20 via-white to-white',
      iconClass: 'bg-brand-yellow/20 text-brand-navy',
    },
  ]

  return (
    <section id="audiences" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={content.audiences.eyebrow}
            title={content.audiences.title}
            body={content.audiences.body}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <Reveal key={card.title} delay={index * 100}>
                <article className="group relative h-full overflow-hidden rounded-[2rem] border border-brand-line bg-white p-6 card-shadow sm:p-8">
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.accent}`} />
                  <div className="relative">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.iconClass}`}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-brand-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-brand-muted">{card.body}</p>
                    <ul className="mt-5 space-y-2.5">
                      {card.points.map((point) => (
                        <li key={point} className="flex items-center gap-2 text-sm font-semibold text-brand-ink">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-sky" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={card.href}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-blue transition group-hover:gap-3"
                    >
                      {card.cta}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
