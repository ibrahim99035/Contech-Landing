import { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { DashboardMockup } from './DashboardMockup'
import { PhoneMockup } from './PhoneMockup'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type Tab = 'app' | 'property'

export function Showcase({ content }: { content: SiteContent }) {
  const [tab, setTab] = useState<Tab>('app')
  const app = content.showcase.app
  const property = content.showcase.property
  const active = tab === 'app' ? app : property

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
          <div className="mt-8 inline-flex rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur" role="tablist" aria-label={content.showcase.eyebrow}>
            <button
              type="button"
              role="tab"
              id="showcase-tab-app"
              aria-controls="showcase-panel"
              aria-selected={tab === 'app'}
              onClick={() => setTab('app')}
              className={`rounded-full px-4 py-2 text-sm font-bold transition sm:px-5 ${
                tab === 'app' ? 'bg-white text-brand-navy shadow-sm' : 'text-blue-100/80 hover:text-white'
              }`}
            >
              {content.showcase.appTab}
            </button>
            <button
              type="button"
              role="tab"
              id="showcase-tab-property"
              aria-controls="showcase-panel"
              aria-selected={tab === 'property'}
              onClick={() => setTab('property')}
              className={`rounded-full px-4 py-2 text-sm font-bold transition sm:px-5 ${
                tab === 'property'
                  ? 'bg-white text-brand-navy shadow-sm'
                  : 'text-blue-100/80 hover:text-white'
              }`}
            >
              {content.showcase.propertyTab}
            </button>
          </div>
        </Reveal>

        <div
          id="showcase-panel"
          role="tabpanel"
          aria-labelledby={tab === 'app' ? 'showcase-tab-app' : 'showcase-tab-property'}
          className="mt-10 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <Reveal>
            <div key={tab} className="max-w-lg">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-blue-100/75">{active.body}</p>
              <ul className="mt-6 space-y-3">
                {active.bullets.map((bullet) => (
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
          </Reveal>

          <Reveal delay={120}>
            <div className="flex justify-center lg:justify-end">
              {tab === 'app' ? (
                <div className="soft-float">
                  <PhoneMockup visual={app.mockup} />
                </div>
              ) : (
                <DashboardMockup visual={property.mockup} />
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
