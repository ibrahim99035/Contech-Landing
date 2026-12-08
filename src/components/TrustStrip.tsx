import { Languages, ShieldCheck, Wifi, Wrench } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { Reveal } from './Reveal'

const icons = [Wrench, ShieldCheck, Wifi, Languages]

export function TrustStrip({ content }: { content: SiteContent }) {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-8 sm:py-10">
      <div className="pattern-fade pointer-events-none absolute inset-0 opacity-[0.06]" />
      <div className="relative mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {content.trustStrip.items.map((item, index) => {
          const Icon = icons[index] ?? ShieldCheck
          return (
            <Reveal key={item.title} delay={index * 70}>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-brand-yellow">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-blue-100/70">{item.body}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
