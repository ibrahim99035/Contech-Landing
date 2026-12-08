import {
  ArrowRight,
  Camera,
  Lightbulb,
  Lock,
  Radar,
  Thermometer,
  ToggleLeft,
  type LucideIcon,
} from 'lucide-react'
import type { SiteContent } from '../content/en'
import { products, type ProductIconKey } from '../content/products'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons: Record<ProductIconKey, LucideIcon> = {
  switch: ToggleLeft,
  bulb: Lightbulb,
  thermostat: Thermometer,
  camera: Camera,
  lock: Lock,
  motion: Radar,
}

export function Products({ content, locale }: { content: SiteContent; locale: 'en' | 'ar' }) {
  return (
    <section id="products" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={content.products.eyebrow}
              title={content.products.title}
              body={content.products.body}
            />
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-yellow/40 bg-brand-yellow/15 px-4 py-2 text-xs font-bold text-brand-navy">
              <span className="h-2 w-2 rounded-full bg-brand-yellow" />
              {content.products.note}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const Icon = icons[product.icon]
            return (
              <Reveal key={product.id} delay={index * 60}>
                <article className="group flex h-full flex-col rounded-[1.6rem] border border-brand-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-sky/30 hover:shadow-xl hover:shadow-brand-navy/5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-bg text-brand-blue transition group-hover:bg-brand-navy group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-brand-bg px-2.5 py-1 text-[11px] font-bold text-brand-muted">
                      {product.tag[locale]}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-brand-ink">
                    {product.name[locale]}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-brand-muted">{product.description[locale]}</p>
                  <div className="mt-5 border-t border-brand-line pt-4">
                    <p className="text-sm font-extrabold text-brand-navy">{product.price[locale]}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#get-app"
            className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-6 py-3.5 text-sm font-bold text-brand-navy transition hover:border-brand-sky/40 hover:text-brand-blue"
          >
            {content.products.cta}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
