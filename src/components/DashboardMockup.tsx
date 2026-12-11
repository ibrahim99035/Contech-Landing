import {
  AlertCircle,
  Bell,
  Building2,
  CheckCircle2,
  Gauge,
  LayoutDashboard,
  Users,
} from 'lucide-react'

export interface DashboardVisual {
  header: string
  units: { name: string; status: string; devices: string }[]
}

export interface DashboardLabels {
  unitsHeading: string
  viewAll: string
  admin: string
  sample: string
}

interface DashboardMockupProps {
  visual: DashboardVisual
  subtitle?: string
  stats: { label: string; value: string }[]
  labels: DashboardLabels
  footer: string
}

export function DashboardMockup({ visual, subtitle, stats, labels, footer }: DashboardMockupProps) {
  return (
    <div className="w-full max-w-[560px]" aria-hidden="true">
      <div className="card-shadow overflow-hidden rounded-[1.8rem] border border-brand-line bg-white">
        <div className="flex items-center gap-2 border-b border-brand-line bg-slate-50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <div className="mx-auto flex w-40 items-center justify-center rounded-full bg-white px-3 py-1 text-[9px] font-semibold text-slate-400">
            admin.contech-iot.com
          </div>
        </div>

        <div className="flex">
          <div className="hidden w-14 flex-col items-center gap-3 border-e border-brand-line bg-brand-navy py-5 sm:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 text-white">
              <Building2 className="h-4 w-4" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl text-blue-200/70">
              <LayoutDashboard className="h-4 w-4" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl text-blue-200/70">
              <Users className="h-4 w-4" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl text-blue-200/70">
              <Gauge className="h-4 w-4" />
            </span>
            <span className="mt-auto flex h-8 w-8 items-center justify-center rounded-xl text-blue-200/70">
              <Bell className="h-4 w-4" />
            </span>
          </div>

          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                {subtitle ? (
                  <p className="text-[11px] font-semibold text-slate-500">{subtitle}</p>
                ) : null}
                <h3 className="mt-0.5 text-lg font-extrabold tracking-tight text-brand-ink">
                  {visual.header}
                </h3>
              </div>
              <span className="rounded-full bg-brand-yellow/25 px-2.5 py-1 text-[10px] font-bold text-brand-navy">
                {labels.admin}
              </span>
            </div>

            {stats.length > 0 ? (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-brand-line bg-brand-bg p-2.5">
                    <p className="text-[9px] font-semibold text-slate-500">{stat.label}</p>
                    <p className="mt-1 text-base font-extrabold text-brand-navy">{stat.value}</p>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="mt-4 overflow-hidden rounded-2xl border border-brand-line">
              <div className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-2">
                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  {labels.unitsHeading}
                  <span className="rounded-full bg-brand-yellow/25 px-2 py-0.5 text-[8px] font-extrabold normal-case tracking-normal text-brand-navy">
                    {labels.sample}
                  </span>
                </span>
                <span className="text-[10px] font-semibold text-brand-blue">{labels.viewAll}</span>
              </div>
              <div className="divide-y divide-brand-line bg-white">
                {visual.units.map((unit) => (
                  <div key={unit.name} className="flex items-center gap-3 px-3 py-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-bg text-brand-blue">
                      <Building2 className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-bold text-brand-ink">{unit.name}</p>
                      <p className="text-[9px] text-slate-500">{unit.devices}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold ${
                        unit.status === 'Online' || unit.status === 'متصلة'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {unit.status === 'Online' || unit.status === 'متصلة' ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <AlertCircle className="h-3 w-3" />
                      )}
                      {unit.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-3 text-[10px] font-medium text-slate-400">{footer}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
