import { ArrowUpRight, Link2, SlidersHorizontal, Wrench } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons = [Wrench, Link2, SlidersHorizontal]

export function HowItWorks({ content }: { content: SiteContent }) {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={content.howItWorks.eyebrow}
            title={content.howItWorks.title}
            body={content.howItWorks.body}
            align="center"
          />
        </Reveal>

        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          <div className="pointer-events-none absolute inset-x-[16%] top-12 hidden border-t border-dashed border-brand-line md:block" />
          {content.howItWorks.steps.map((step, index) => {
            const Icon = icons[index] ?? Wrench
            return (
              <Reveal key={step.title} delay={index * 100}>
                <article className="relative h-full rounded-[1.8rem] border border-brand-line bg-white p-6 text-center shadow-sm sm:p-8">
                  <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy text-white shadow-lg shadow-brand-navy/20">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                    <span className="absolute -end-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-yellow text-[11px] font-extrabold text-brand-ink">
                      {index + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-brand-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">{step.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#get-app"
            className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-navy/15 transition hover:-translate-y-0.5 hover:bg-brand-blue"
          >
            {content.howItWorks.cta}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
