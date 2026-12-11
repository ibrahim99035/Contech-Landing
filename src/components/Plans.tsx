import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Cloud, LoaderCircle } from 'lucide-react'
import type { SiteContent } from '../content/en'
import type { ServerPlan } from '../lib/api'
import { fetchPlans, formatPrice } from '../lib/api'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Plans({ content, locale }: { content: SiteContent; locale: 'en' | 'ar' }) {
  const [plans, setPlans] = useState<ServerPlan[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    fetchPlans()
      .then((next) => {
        if (!mounted) return
        setPlans(next)
        setLoading(false)
      })
      .catch((err) => {
        if (!mounted) return
        setError(err.message)
        setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  const publicPlans = (plans ?? [])
    .filter((plan) => plan.status !== 'inactive' && plan.isPublic !== false)
    .sort((a, b) => a.price - b.price)

  const status = loading ? (
    <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-2 text-xs font-semibold text-brand-muted">
      <LoaderCircle className="h-3.5 w-3.5 animate-spin text-brand-sky" aria-hidden="true" />
      {content.plans.loading}
    </span>
  ) : error ? (
    <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
      <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
      {content.plans.error}
    </span>
  ) : (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
      <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
      {content.plans.body}
    </span>
  )

  const limitLabels = {
    apartments: content.plans.limits.apartments,
    rooms: content.plans.limits.rooms,
    devices: content.plans.limits.devices,
    members: content.plans.limits.members,
  }

  const featureTranslations = content.plans.features

  // The server decides which plan is highlighted (`badge: "most_popular"`);
  // the landing only localises the label.
  const badgeLabel = (badge?: string) =>
    badge === 'most_popular' ? content.plans.popular : badge

  const displayName = (name: string) =>
    name.charAt(0).toUpperCase() + name.slice(1)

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

        {error || loading ? null : (
          <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-3">
            {publicPlans.map((plan, index) => {
              const popular = plan.badge === 'most_popular'
              const badge = badgeLabel(plan.badge)
              const limits = plan.limits ?? {}
              const trialPeriod = plan.trialPeriod ?? 0
              const features = plan.features?.length > 0 ? plan.features : []
              const currency = plan.currency?.toUpperCase() || 'USD'
              const description = locale === 'ar'
                ? plan.descriptionAr ?? plan.description
                : plan.description
              const billingLabel = plan.billingCycle === 'yearly'
                ? content.plans.perYear
                : content.plans.perMonth
              const limitItems = [
                {
                  label: limitLabels.apartments,
                  value: limits.apartments?.owned ?? '—',
                },
                {
                  label: limitLabels.rooms,
                  value: limits.rooms?.perApartment ?? '—',
                },
                {
                  label: limitLabels.devices,
                  value: limits.devices?.perRoom ?? '—',
                },
                {
                  label: limitLabels.members,
                  value: limits.members?.perApartment ?? '—',
                },
              ]

              return (
                <Reveal key={plan.name} delay={index * 90}>
                  <article
                    className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-6 sm:p-7 ${
                      popular
                        ? 'border-brand-yellow/70 bg-brand-navy text-white shadow-2xl shadow-brand-navy/25 ring-2 ring-brand-yellow/60'
                        : 'border-brand-line bg-white text-brand-ink card-shadow'
                    }`}
                  >
                    {badge ? (
                      <span
                        className={`absolute end-4 top-4 rounded-full px-3 py-1 text-[10px] font-extrabold shadow-sm ${
                          popular
                            ? 'bg-brand-yellow text-brand-ink'
                            : 'bg-brand-yellow/20 text-brand-navy'
                        } ${locale === 'ar' ? '' : 'uppercase tracking-[0.12em]'}`}
                      >
                        {badge}
                      </span>
                    ) : null}

                    <div className={`flex items-start justify-between gap-3 ${badge ? 'pe-24' : ''}`}>
                      <div>
                        <p
                          className={`text-xs font-bold uppercase tracking-[0.18em] ${
                            popular ? 'text-brand-yellow-soft' : 'text-brand-sky'
                          }`}
                        >
                          {displayName(plan.name)}
                        </p>
                        <p
                          className={`mt-2 min-h-[3rem] max-w-[15rem] text-sm leading-6 ${
                            popular ? 'text-blue-100/75' : 'text-brand-muted'
                          }`}
                        >
                          {description ?? content.plans.body}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p
                        className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                          popular ? 'text-blue-100/60' : 'text-brand-muted'
                        }`}
                      >
                        {currency}
                      </p>
                      <div className="mt-1 flex items-end gap-2">
                        <span className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                          {formatPrice(plan.price, currency)}
                        </span>
                        <span
                          className={`pb-1 text-sm font-semibold ${
                            popular ? 'text-blue-100/70' : 'text-brand-muted'
                          }`}
                        >
                          {billingLabel}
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
                            {locale === 'ar'
                              ? (featureTranslations as Record<string, string>)[feature] ?? feature
                              : feature}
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
        )}
      </div>
    </section>
  )
}
