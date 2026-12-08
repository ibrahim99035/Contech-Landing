export type PlanKey = 'free' | 'gold' | 'platinum'

export interface ServerPlan {
  _id?: string
  name: string
  description?: string
  price: number
  billingCycle: 'monthly' | 'yearly'
  features: string[]
  trialPeriod?: number
  status?: string
}

export interface PlanLimits {
  apartments: number
  rooms: number
  devices: number
  members: number
}

/**
 * Fallback snapshot of the current server seed. The plans section fetches
 * `GET /api/subscription/plans` first and only uses this if the request fails.
 */
export const fallbackPlans: ServerPlan[] = [
  {
    name: 'free',
    description: 'Basic plan with essential features',
    price: 0,
    billingCycle: 'monthly',
    features: ['Basic Support'],
    trialPeriod: 0,
    status: 'active',
  },
  {
    name: 'gold',
    description: 'Advanced plan for power users',
    price: 29.99,
    billingCycle: 'monthly',
    features: ['Premium Support', 'Advanced Analytics', 'Multi-user Access'],
    trialPeriod: 14,
    status: 'active',
  },
  {
    name: 'platinum',
    description: 'Premium plan with maximum features',
    price: 99.99,
    billingCycle: 'monthly',
    features: [
      'Premium Support',
      'Advanced Analytics',
      'Custom Integrations',
      'Multi-user Access',
      'API Access',
      'White-label Options',
      'Advanced Security',
    ],
    trialPeriod: 30,
    status: 'active',
  },
]

export const planLimits: Record<PlanKey, PlanLimits> = {
  free: {
    apartments: 1,
    rooms: 3,
    devices: 2,
    members: 3,
  },
  gold: {
    apartments: 3,
    rooms: 8,
    devices: 6,
    members: 6,
  },
  platinum: {
    apartments: 10,
    rooms: 20,
    devices: 15,
    members: 20,
  },
}

export const planFeatureTranslations: Record<string, string> = {
  'Basic Support': 'دعم أساسي',
  'Premium Support': 'دعم مميز',
  'Advanced Analytics': 'تحليلات متقدمة',
  'Custom Integrations': 'تكاملات مخصصة',
  'Multi-user Access': 'وصول متعدد المستخدمين',
  'API Access': 'وصول إلى API',
  'White-label Options': 'خيارات العلامة البيضاء',
  'Advanced Security': 'أمان متقدم',
}

export const planOrder: PlanKey[] = ['free', 'gold', 'platinum']

export function isPlanKey(name: string): name is PlanKey {
  return name === 'free' || name === 'gold' || name === 'platinum'
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: price % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price)
}
