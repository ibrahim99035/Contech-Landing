import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Cloud, LoaderCircle } from 'lucide-react'
import type { SiteContent } from '../content/en'
import {
  fallbackPlans,
  formatPrice,
  isPlanKey,
  planFeatureTranslations,
  planLimits,
  planOrder,
  type PlanKey,
  type ServerPlan,
} from '../content/plans'
import { fetchPlans, type PlansResult } from '../lib/api'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Plans({ content, locale }: { content: SiteContent; locale: 'en' | 'ar' }) {
  const [result, setResult] = useState<PlansResult>({
    plans: fallbackPlans,
    source: 'fallback',
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    fetchPlans().then((next) => {
      if (!mounted) return
      setResult(next)
      setLoading(false)
    })

    return () => {
      mounted = false
    }
  }, [])

  const planMap = new Map<string, ServerPlan>()
  for (const plan of result.plans) {
    if (isPlanKey(plan.name)) planMap.set(plan.name, plan)
  }

  const plans = planOrder.map((key) => {
    const plan = planMap.get(key) ?? fallbackPlans.find((item) => item.name === key) ?? fallbackPlans[0]
    return { key, plan }
  })

  const status = loading ? (
    <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-2 text-xs font-semibold text-brand-muted">
      <LoaderCircle className="h-3.5 w-3.5 animate-spin text-brand-sky" aria-hidden="true" />
      {content.plans.loading}
    </span>
  ) : result.source === 'fallback' ? (
    <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
      <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
      {content.plans.fallback}
    </span>
  ) : (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
      <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
      {content.plans.body}
    </span>
  )

  return (
    <section id="plans" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={content.plans.eyebrow}
            title={content.plans.title}
            body={content.plans.note}
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-5" aria-live="polite">
            {status}
          </div>
        </Reveal>

        <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map(({ key, plan }, index) => {
            const popular = key === 'gold'
            const limits = planLimits[key]
            const trialPeriod = plan.trialPeriod ?? 0
            const features = plan.features.length > 0 ? plan.features : fallbackPlans.find((item) => item.name === key)?.features ?? []
            const limitItems = [
              { label: content.plans.limits.apartments, value: limits.apartments },
              { label: content.plans.limits.rooms, value: limits.rooms },
              { label: content.plans.limits.devices, value: limits.devices },
              { label: content.plans.limits.members, value: limits.members },
            ]

            return (
              <Reveal key={key} delay={index * 90}>
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-6 sm:p-7 ${
                    popular
                      ? 'border-brand-yellow/70 bg-brand-navy text-white shadow-2xl shadow-brand-navy/25 ring-2 ring-brand-yellow/60'
                      : 'border-brand-line bg-white text-brand-ink card-shadow'
                  }`}
                >
                  {popular ? (
                    <span
                      className={`absolute end-4 top-4 rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-extrabold text-brand-ink shadow-sm ${
                        locale === 'ar' ? '' : 'uppercase tracking-[0.12em]'
                      }`}
                    >
                      {content.plans.popular}
                    </span>
                  ) : null}

                  <div className={`flex items-start justify-between gap-3 ${popular ? 'pe-24' : ''}`}>
                    <div>
                      <p
                        className={`text-xs font-bold uppercase tracking-[0.18em] ${
                          popular ? 'text-brand-yellow-soft' : 'text-brand-sky'
                        }`}
                      >
                        {content.plans.names[key as PlanKey]}
                      </p>
                      <p
                        className={`mt-2 min-h-[3rem] max-w-[15rem] text-sm leading-6 ${
                          popular ? 'text-blue-100/75' : 'text-brand-muted'
                        }`}
                      >
                        {content.plans.descriptions[key as PlanKey]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                        popular ? 'text-blue-100/60' : 'text-brand-muted'
                      }`}
                    >
                      {content.plans.usd}
                    </p>
                    <div className="mt-1 flex items-end gap-2">
                      <span className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                        {formatPrice(plan.price)}
                      </span>
                      <span
                        className={`pb-1 text-sm font-semibold ${
                          popular ? 'text-blue-100/70' : 'text-brand-muted'
                        }`}
                      >
                        {content.plans.perMonth}
                      </span>
                    </div>
                    <div className="mt-2 min-h-[1.75rem]">
                      {trialPeriod > 0 ? (
                        <p
                          className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            popular ? 'bg-white/10 text-brand-yellow-soft' : 'bg-brand-yellow/20 text-brand-navy'
                          }`}
                        >
                          {locale === 'en'
                            ? `${trialPeriod}-${content.plans.trial}`
                            : `${trialPeriod} ${content.plans.trial}`}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2">
                    {limitItems.map((item) => (
                      <div
                        key={item.label}
                        className={`rounded-xl px-3 py-2 ${
                          popular ? 'bg-white/10' : 'bg-brand-bg'
                        }`}
                      >
                        <p className="text-lg font-extrabold leading-none">{item.value}</p>
                        <p
                          className={`mt-1 text-[10px] font-semibold leading-4 ${
                            popular ? 'text-blue-100/65' : 'text-brand-muted'
                          }`}
                        >
                          {item.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-6 flex-1 space-y-2.5">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm font-semibold">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            popular ? 'bg-brand-yellow text-brand-navy' : 'bg-brand-sky/10 text-brand-sky'
                          }`}
                        >
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className={popular ? 'text-white/90' : 'text-brand-ink'}>
                          {locale === 'ar' ? planFeatureTranslations[feature] ?? feature : feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#get-app"
                    className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${
                      popular
                        ? 'bg-brand-yellow text-brand-navy hover:bg-brand-yellow-soft'
                        : 'bg-brand-navy text-white hover:bg-brand-blue'
                    }`}
                  >
                    {content.plans.cta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
