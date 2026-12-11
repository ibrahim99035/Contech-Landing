import { useEffect, useState } from 'react'
import { ar } from './content/ar'
import { en } from './content/en'
import { AudienceCards } from './components/AudienceCards'
import { FAQ } from './components/FAQ'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { GetApp } from './components/GetApp'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { MetricsStrip } from './components/MetricsStrip'
import { Plans } from './components/Plans'
import { Products } from './components/Products'
import { Showcase } from './components/Showcase'
import { TrustStrip } from './components/TrustStrip'
import { fetchSiteMetrics, type SiteMetrics } from './lib/api'

type Locale = 'en' | 'ar'

function getInitialLocale(): Locale {
  try {
    const stored = window.localStorage.getItem('contech-locale')
    if (stored === 'en' || stored === 'ar') return stored
  } catch {
    // Storage can be unavailable in private browsing; fall back to the browser language.
  }
  return window.navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en'
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)
  const [metrics, setMetrics] = useState<SiteMetrics | null>(null)
  const content = locale === 'en' ? en : ar

  useEffect(() => {
    let mounted = true

    fetchSiteMetrics()
      .then((next) => {
        if (mounted) setMetrics(next)
      })
      .catch(() => {
        // No hardcoded fallback: the metrics strip stays hidden when the
        // public endpoint is disabled, empty, or unreachable.
        if (mounted) setMetrics(null)
      })

    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.lang = locale
    root.dir = locale === 'ar' ? 'rtl' : 'ltr'
    try {
      window.localStorage.setItem('contech-locale', locale)
    } catch {
      // Ignore storage failures; the language still switches for this session.
    }

    document.title = content.meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.meta.description)
  }, [content, locale])

  function toggleLocale() {
    setLocale((current) => (current === 'en' ? 'ar' : 'en'))
  }

  return (
    <div id="top" className="min-h-screen bg-brand-bg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        {locale === 'en' ? 'Skip to content' : 'انتقل إلى المحتوى'}
      </a>

      <Header content={content} locale={locale} onLocaleChange={toggleLocale} />

      <main id="main">
        <Hero content={content} />
        <TrustStrip content={content} />
        <AudienceCards content={content} />
        <Features content={content} />
        <Showcase content={content} metrics={metrics} locale={locale} />
        <MetricsStrip content={content} metrics={metrics} locale={locale} />
        <HowItWorks content={content} />
        <Products content={content} locale={locale} />
        <Plans content={content} locale={locale} />
        <FAQ content={content} />
        <GetApp content={content} />
      </main>

      <Footer content={content} />
    </div>
  )
}
