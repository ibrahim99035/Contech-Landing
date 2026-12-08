import { ArrowUpRight, CheckCircle2, PlayCircle, ShieldCheck, Sparkles, Wrench } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { PhoneMockup, type PhoneVisual } from './PhoneMockup'
import { Reveal } from './Reveal'

export function Hero({ content }: { content: SiteContent }) {
  const visual: PhoneVisual = {
    header: content.hero.visual.homeName,
    subtitle: content.hero.visual.roomLabel,
    status: content.hero.visual.online,
    temperature: content.hero.visual.temperature,
    items: content.hero.visual.items,
    scene: content.hero.visual.scene,
    sceneDetail: content.hero.visual.sceneDetail,
  }

  return (
    <section className="relative overflow-hidden pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 brand-gradient-soft" />
      <div className="pattern-fade pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 end-[-8rem] h-[28rem] w-[28rem] rounded-full bg-brand-sky/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-12rem] start-[-8rem] h-[26rem] w-[26rem] rounded-full bg-brand-yellow/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky/20 bg-white/80 px-4 py-2 text-xs font-bold text-brand-blue shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-brand-sky" aria-hidden="true" />
              {content.hero.badge}
            </span>

            <h1 className="mt-6 font-display text-[2.9rem] font-extrabold leading-[0.98] tracking-[-0.055em] text-brand-ink sm:text-6xl lg:text-[4.45rem]">
              <span className="block">{content.hero.titleLine1}</span>
              <span className="block bg-gradient-to-r from-brand-navy via-brand-blue to-brand-sky bg-clip-text text-transparent">
                {content.hero.titleLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-brand-muted sm:text-lg sm:leading-8">
              {content.hero.body}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#get-app"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-navy/20 transition hover:-translate-y-0.5 hover:bg-brand-blue"
              >
                {content.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-line bg-white px-6 py-3.5 text-sm font-bold text-brand-navy transition hover:-translate-y-0.5 hover:border-brand-sky/40 hover:text-brand-blue"
              >
                <PlayCircle className="h-4 w-4 text-brand-sky" aria-hidden="true" />
                {content.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {content.hero.trust.map((item) => (
                <span key={item} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted">
                  <CheckCircle2 className="h-4 w-4 text-brand-sky" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto flex max-w-[520px] items-center justify-center py-6">
            <div className="soft-float">
              <PhoneMockup visual={visual} />
            </div>

            <div className="absolute -start-3 top-10 hidden items-center gap-2 rounded-2xl border border-brand-line bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex lg:-start-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-yellow/25 text-brand-navy">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                  ConTech
                </p>
                <p className="text-xs font-bold text-brand-ink">{content.trustStrip.items[0].title}</p>
              </div>
            </div>

            <div className="absolute -end-3 bottom-12 hidden items-center gap-2 rounded-2xl border border-brand-line bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex lg:-end-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                  ConTech
                </p>
                <p className="text-xs font-bold text-brand-ink">{content.trustStrip.items[1].title}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
