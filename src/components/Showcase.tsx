import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import type { SiteContent } from '../content/en'
import type { SiteMetricKey, SiteMetrics } from '../lib/api'
import { formatMetricValue } from '../lib/api'
import { DashboardMockup } from './DashboardMockup'
import { PhoneMockup } from './PhoneMockup'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Showcase({
  content,
  metrics,
  locale,
}: {
  content: SiteContent
  metrics: SiteMetrics | null
  locale: 'en' | 'ar'
}) {
  const app = content.showcase.app
  const property = content.showcase.property

  const byKey = new Map((metrics?.metrics ?? []).map((metric) => [metric.key, metric.value]))
  const value = (key: SiteMetricKey) => byKey.get(key)
  const units = value('units')
  const devices = value('devices')
  const rooms = value('rooms')
  const hasLiveTotals = [units, devices, rooms].some((count) => count !== undefined && count > 0)

  const stats: { label: string; value: string }[] = []
  if (hasLiveTotals && units !== undefined && devices !== undefined && rooms !== undefined) {
    stats.push(
      { label: content.metrics.labels.units, value: formatMetricValue(units, locale) },
      { label: content.metrics.labels.devices, value: formatMetricValue(devices, locale) },
      { label: content.metrics.labels.rooms, value: formatMetricValue(rooms, locale) },
    )
  }

  const subtitle = hasLiveTotals && units !== undefined && devices !== undefined
    ? `${formatMetricValue(units, locale)} ${content.metrics.short.units} · ${formatMetricValue(devices, locale)} ${content.metrics.short.devices}`
    : undefined

  return (
    <section id="showcase" className="relative overflow-hidden bg-brand-navy py-16 sm:py-24">
      <div className="pattern-fade pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="pointer-events-none absolute -end-40 top-0 h-[30rem] w-[30rem] rounded-full bg-brand-sky/20 blur-3xl" />
      <div className="pointer-events-none absolute -start-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-brand-yellow/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={content.showcase.eyebrow}
            title={content.showcase.title}
            body={content.showcase.body}
            invert
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="max-w-lg">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {app.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-blue-100/75">{app.body}</p>
              <ul className="mt-6 space-y-3">
                {app.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-3 text-sm font-semibold text-white/90">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-yellow/20 text-brand-yellow">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
              <a
                href="#get-app"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-brand-navy transition hover:bg-brand-yellow"
              >
                {content.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="soft-float">
                <PhoneMockup visual={app.mockup} />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-16 lg:mt-20 grid gap-10 lg:grid-cols-2 lg:gap-14 border-t border-white/10 pt-12 lg:pt-0">
            <div className="flex justify-center lg:justify-start">
              <div className="soft-float">
                <DashboardMockup
                  visual={property.mockup}
                  subtitle={subtitle}
                  stats={stats}
                  labels={{
                    unitsHeading: content.metrics.unitsHeading,
                    viewAll: content.metrics.viewAll,
                    admin: content.metrics.adminLabel,
                    sample: content.metrics.sampleUnits,
                  }}
                  footer={content.metrics.sampleFooter}
                />
              </div>
            </div>

            <div className="max-w-lg">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {property.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-blue-100/75">{property.body}</p>
              <ul className="mt-6 space-y-3">
                {property.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-3 text-sm font-semibold text-white/90">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-yellow/20 text-brand-yellow">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
              <a
                href="#get-app"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-brand-navy transition hover:bg-brand-yellow"
              >
                {content.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
