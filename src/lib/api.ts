import type { ServerPlan } from '../content/plans'
import { fallbackPlans } from '../content/plans'

const API_BASE =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ??
  'https://api-bridge.contech-iot.com'

interface PlansResponse {
  success: boolean
  data?: ServerPlan[]
}

export interface PlansResult {
  plans: ServerPlan[]
  source: 'live' | 'fallback'
}

export async function fetchPlans(): Promise<PlansResult> {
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

    return { plans: payload.data, source: 'live' }
  } catch {
    return { plans: fallbackPlans, source: 'fallback' }
  } finally {
    window.clearTimeout(timeout)
  }
}
