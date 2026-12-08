import {
  CalendarClock,
  Lightbulb,
  ShieldCheck,
  Smartphone,
  Thermometer,
  Wifi,
} from 'lucide-react'

export interface PhoneVisualItem {
  label: string
  value: string
  icon: string
}

export interface PhoneVisual {
  header: string
  subtitle: string
  status: string
  temperature: string
  items: PhoneVisualItem[]
  scene: string
  sceneDetail: string
}

function ItemIcon({ icon }: { icon: string }) {
  const className = 'h-5 w-5'
  if (icon === 'light') return <Lightbulb className={className} aria-hidden="true" />
  if (icon === 'climate') return <Thermometer className={className} aria-hidden="true" />
  if (icon === 'shield') return <ShieldCheck className={className} aria-hidden="true" />
  return <CalendarClock className={className} aria-hidden="true" />
}

export function PhoneMockup({ visual }: { visual: PhoneVisual }) {
  return (
    <div className="relative mx-auto w-[278px] sm:w-[318px]" aria-hidden="true">
      <div className="phone-shadow rounded-[3rem] border border-slate-700/40 bg-slate-950 p-[9px]">
        <div className="relative overflow-hidden rounded-[2.45rem] bg-[#f7f9fc]">
          <div className="absolute left-1/2 top-2.5 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-950" />

          <div className="flex items-center justify-between px-5 pt-9 text-[10px] font-semibold text-slate-500">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <Wifi className="h-3 w-3" aria-hidden="true" />
              <Smartphone className="h-3 w-3" aria-hidden="true" />
              100%
            </span>
          </div>

          <div className="px-5 pb-5 pt-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-slate-500">{visual.header}</p>
                <h3 className="mt-0.5 text-xl font-extrabold tracking-tight text-brand-ink">
                  {visual.subtitle}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {visual.status}
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-[1.6rem] brand-gradient p-4 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-100/80">
                    {visual.scene}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white/95">{visual.sceneDetail}</p>
                </div>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white">
                  {visual.temperature}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-1.5">
                <span className="h-1.5 flex-1 rounded-full bg-white/30" />
                <span className="h-1.5 flex-1 rounded-full bg-brand-yellow" />
                <span className="h-1.5 flex-1 rounded-full bg-white/30" />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {visual.items.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-brand-line bg-white p-3 shadow-sm"
                >
                  <div className="flex items-center gap-2 text-brand-blue">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-bg">
                      <ItemIcon icon={item.icon} />
                    </span>
                    <span className="text-[11px] font-bold text-brand-ink">{item.label}</span>
                  </div>
                  <p className="mt-2 text-sm font-extrabold text-brand-navy">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-brand-line bg-white px-3.5 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-yellow/20 text-brand-navy">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold text-slate-500">{visual.scene}</p>
                  <p className="text-xs font-bold text-brand-ink">{visual.sceneDetail}</p>
                </div>
              </div>
              <span className="h-5 w-9 rounded-full bg-brand-navy p-0.5">
                <span className="block h-4 w-4 translate-x-4 rounded-full bg-white" />
              </span>
            </div>
          </div>

          <div className="flex items-center justify-around border-t border-brand-line bg-white px-4 py-3 text-slate-400">
            <span className="h-5 w-5 rounded-lg bg-brand-navy/10" />
            <span className="h-5 w-5 rounded-lg bg-brand-navy/10" />
            <span className="h-5 w-5 rounded-lg bg-brand-navy/10" />
            <span className="h-5 w-5 rounded-lg bg-brand-navy/10" />
          </div>
        </div>
      </div>
    </div>
  )
}
