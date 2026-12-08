import { CalendarClock, LayoutGrid, Smartphone, Users } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons = [LayoutGrid, CalendarClock, Smartphone, Users]

export function Features({ content }: { content: SiteContent }) {
  return (
    <section id="features" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={content.features.eyebrow}
            title={content.features.title}
            body={content.features.body}
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.features.items.map((item, index) => {
            const Icon = icons[index] ?? LayoutGrid
            return (
              <Reveal key={item.title} delay={index * 80}>
                <article className="group h-full rounded-[1.6rem] border border-brand-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-sky/30 hover:shadow-xl hover:shadow-brand-navy/5 sm:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-bg text-brand-blue transition group-hover:bg-brand-navy group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-extrabold tracking-tight text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-brand-muted">{item.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
