import type { SiteContent } from '../content/en'
import type { SiteMetricKey, SiteMetrics } from '../lib/api'
import { formatMetricValue } from '../lib/api'

const METRIC_ORDER: SiteMetricKey[] = ['units', 'devices', 'rooms', 'portfolios']

export function MetricsStrip({
  content,
  metrics,
  locale,
}: {
  content: SiteContent
  metrics: SiteMetrics | null
  locale: 'en' | 'ar'
}) {
  if (!metrics) return null

  const byKey = new Map(metrics.metrics.map((metric) => [metric.key, metric.value]))
  const items = METRIC_ORDER
    .map((key) => ({ key, value: byKey.get(key) }))
    .filter((item): item is { key: SiteMetricKey; value: number } => item.value !== undefined)

  if (items.length === 0 || !items.some((item) => item.value > 0)) return null

  return (
    <section className="relative border-y border-brand-line bg-white py-10 sm:py-12" aria-labelledby="site-metrics-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-sky">
              {content.metrics.eyebrow}
            </p>
            <h2
              id="site-metrics-title"
              className="mt-1 font-display text-xl font-extrabold tracking-tight text-brand-ink sm:text-2xl"
            >
              {content.metrics.title}
            </h2>
          </div>
          <p className="text-xs font-semibold text-brand-muted">{content.metrics.updated}</p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.key}
              className="rounded-2xl border border-brand-line bg-brand-bg px-4 py-4 sm:px-5"
            >
              <dt className="text-[11px] font-semibold leading-5 text-brand-muted sm:text-xs">
                {content.metrics.labels[item.key]}
              </dt>
              <dd className="mt-1 font-display text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
                {formatMetricValue(item.value, locale)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
