const API_BASE =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ??
  'https://api-bridge.contech-iot.com'

export interface PlanLimit {
  owned?: number
  memberships?: number
  perApartment?: number
  perRoom?: number
  perDevice?: number
  totalPerUser?: number
}

export interface PlanLimits {
  apartments?: PlanLimit
  rooms?: PlanLimit
  devices?: PlanLimit
  members?: PlanLimit
  tasks?: PlanLimit
}

export interface ServerPlan {
  _id?: string
  name: string
  description?: string
  descriptionAr?: string
  price: number
  currency?: string
  billingCycle: 'monthly' | 'yearly'
  features: string[]
  trialPeriod?: number
  status?: string
  isPublic?: boolean
  badge?: string
  limits?: PlanLimits
}

interface PlansResponse {
  success: boolean
  data?: ServerPlan[]
}

export type SiteMetricKey = 'units' | 'devices' | 'rooms' | 'portfolios'

export interface SiteMetric {
  key: SiteMetricKey
  value: number
}

export interface SiteMetrics {
  metrics: SiteMetric[]
  updatedAt: string
}

interface SiteMetricsResponse {
  success: boolean
  data?: SiteMetrics
}

export async function fetchPlans(): Promise<ServerPlan[]> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 6000)

  try {
    const response = await fetch(`${API_BASE}/api/subscription/plans`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) {
      throw new Error(`Plan request failed with ${response.status}`)
    }

    const payload = (await response.json()) as PlansResponse
    if (!payload.success || !Array.isArray(payload.data) || payload.data.length === 0) {
      throw new Error('Plan response was empty')
    }

    return payload.data
  } catch {
    throw new Error('Unable to load plans from the server')
  } finally {
    window.clearTimeout(timeout)
  }
}

export async function fetchSiteMetrics(): Promise<SiteMetrics> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 6000)

  try {
    const response = await fetch(`${API_BASE}/api/public/site-metrics`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) {
      throw new Error(`Metrics request failed with ${response.status}`)
    }

    const payload = (await response.json()) as SiteMetricsResponse
    if (!payload.success || !payload.data || !Array.isArray(payload.data.metrics)) {
      throw new Error('Metrics response was empty')
    }

    return payload.data
  } catch {
    throw new Error('Unable to load site metrics from the server')
  } finally {
    window.clearTimeout(timeout)
  }
}

export function formatPrice(price: number, currency = 'USD'): string {
  const code = currency || 'USD'
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: code,
      minimumFractionDigits: price % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(price)
  } catch {
    return `${code} ${price.toFixed(price % 1 === 0 ? 0 : 2)}`
  }
}

export function formatMetricValue(value: number, locale: 'en' | 'ar'): string {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
    notation: value >= 1000 ? 'compact' : 'standard',
    maximumFractionDigits: 1,
  }).format(value)
}
