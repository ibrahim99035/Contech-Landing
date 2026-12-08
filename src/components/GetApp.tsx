import { useState, type FormEvent } from 'react'
import { Apple, ArrowUpRight, CheckCircle2, MapPin, Play, ShieldCheck, Smartphone } from 'lucide-react'
import type { SiteContent } from '../content/en'
import { Reveal } from './Reveal'

export function GetApp({ content }: { content: SiteContent }) {
  const [submitted, setSubmitted] = useState(false)
  const form = content.getApp.form

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <section id="get-app" className="relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] brand-gradient p-6 text-white shadow-2xl shadow-brand-navy/20 sm:p-10 lg:p-14">
            <div className="pattern-fade pointer-events-none absolute inset-0 opacity-[0.07]" />
            <div className="pointer-events-none absolute -end-20 -top-20 h-72 w-72 rounded-full bg-brand-yellow/20 blur-3xl" />
            <div className="pointer-events-none absolute -start-20 bottom-0 h-72 w-72 rounded-full bg-brand-sky/30 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-yellow-soft">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  {content.getApp.eyebrow}
                </span>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                  {content.getApp.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-blue-100/80">{content.getApp.body}</p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled
                    className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-start opacity-80"
                    title={content.getApp.comingSoon}
                  >
                    <Apple className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/70">
                        {content.getApp.comingSoon}
                      </span>
                      <span className="block text-sm font-bold text-white">{content.getApp.appStore}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    disabled
                    className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-start opacity-80"
                    title={content.getApp.comingSoon}
                  >
                    <Play className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/70">
                        {content.getApp.comingSoon}
                      </span>
                      <span className="block text-sm font-bold text-white">{content.getApp.playStore}</span>
                    </span>
                  </button>
                </div>

                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-blue-100/75">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                    {content.hero.trust[2]}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                    {content.footer.location}
                  </span>
                </div>
              </div>

              <div className="rounded-[1.8rem] border border-white/20 bg-white p-5 text-brand-ink shadow-xl sm:p-7">
                {submitted ? (
                  <div className="flex min-h-[26rem] flex-col items-center justify-center text-center" aria-live="polite">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-extrabold">{form.successTitle}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-brand-muted">{form.success}</p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white"
                    >
                      {form.backToForm}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold text-brand-ink">{form.name}</span>
                        <input
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          className="w-full rounded-xl border border-brand-line bg-brand-bg px-3.5 py-3 text-sm outline-none transition focus:border-brand-sky focus:bg-white"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold text-brand-ink">{form.phone}</span>
                        <input
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          className="w-full rounded-xl border border-brand-line bg-brand-bg px-3.5 py-3 text-sm outline-none transition focus:border-brand-sky focus:bg-white"
                        />
                      </label>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold text-brand-ink">{form.city}</span>
                        <input
                          name="city"
                          type="text"
                          required
                          autoComplete="address-level2"
                          className="w-full rounded-xl border border-brand-line bg-brand-bg px-3.5 py-3 text-sm outline-none transition focus:border-brand-sky focus:bg-white"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold text-brand-ink">{form.propertyType}</span>
                        <select
                          name="propertyType"
                          required
                          defaultValue=""
                          className="w-full rounded-xl border border-brand-line bg-brand-bg px-3.5 py-3 text-sm outline-none transition focus:border-brand-sky focus:bg-white"
                        >
                          <option value="" disabled>
                            {form.propertyType}
                          </option>
                          {form.propertyOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold text-brand-ink">{form.message}</span>
                      <textarea
                        name="message"
                        rows={3}
                        className="w-full resize-none rounded-xl border border-brand-line bg-brand-bg px-3.5 py-3 text-sm outline-none transition focus:border-brand-sky focus:bg-white"
                      />
                    </label>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-blue"
                    >
                      {form.submit}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-[11px] leading-5 text-brand-muted">{form.privacy}</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
