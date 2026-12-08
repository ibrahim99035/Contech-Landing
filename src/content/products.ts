export type ProductIconKey =
  | 'switch'
  | 'bulb'
  | 'thermostat'
  | 'camera'
  | 'lock'
  | 'motion'

export interface Product {
  id: string
  icon: ProductIconKey
  name: { en: string; ar: string }
  description: { en: string; ar: string }
  tag: { en: string; ar: string }
  price: { en: string; ar: string }
}

export const products: Product[] = [
  {
    id: 'smart-switch',
    icon: 'switch',
    name: { en: 'Smart Switch', ar: 'مفتاح ذكي' },
    description: {
      en: 'Control lights from the app or the wall switch.',
      ar: 'تحكم في الإضاءة من التطبيق أو المفتاح.',
    },
    tag: { en: 'Lighting', ar: 'إضاءة' },
    price: { en: 'From EGP 850', ar: 'يبدأ من 850 جنيه' },
  },
  {
    id: 'smart-bulb',
    icon: 'bulb',
    name: { en: 'Smart Bulb', ar: 'لمبة ذكية' },
    description: {
      en: 'Dimmable, tunable lighting for any room.',
      ar: 'إضاءة قابلة للتعتيم وتغيير اللون لأي غرفة.',
    },
    tag: { en: 'Lighting', ar: 'إضاءة' },
    price: { en: 'From EGP 450', ar: 'يبدأ من 450 جنيه' },
  },
  {
    id: 'smart-thermostat',
    icon: 'thermostat',
    name: { en: 'Smart Thermostat', ar: 'ترموستات ذكي' },
    description: {
      en: 'Keep every room at the right temperature.',
      ar: 'حافظ على درجة الحرارة المناسبة في كل غرفة.',
    },
    tag: { en: 'Climate', ar: 'مناخ' },
    price: { en: 'From EGP 2,900', ar: 'يبدأ من 2,900 جنيه' },
  },
  {
    id: 'smart-camera',
    icon: 'camera',
    name: { en: 'Smart Camera', ar: 'كاميرا ذكية' },
    description: {
      en: 'Check in on your home when you are away.',
      ar: 'تابع بيتك وأنت بعيد.',
    },
    tag: { en: 'Security', ar: 'أمان' },
    price: { en: 'From EGP 1,750', ar: 'يبدأ من 1,750 جنيه' },
  },
  {
    id: 'smart-lock',
    icon: 'lock',
    name: { en: 'Smart Lock', ar: 'قفل ذكي' },
    description: {
      en: 'Give family and guests secure access.',
      ar: 'امنح العائلة والضيوف وصولًا آمنًا.',
    },
    tag: { en: 'Access', ar: 'وصول' },
    price: { en: 'From EGP 3,200', ar: 'يبدأ من 3,200 جنيه' },
  },
  {
    id: 'motion-sensor',
    icon: 'motion',
    name: { en: 'Motion Sensor', ar: 'حساس حركة' },
    description: {
      en: 'Trigger lights and alerts when someone moves.',
      ar: 'شغّل الإضاءة أو التنبيهات عند الحركة.',
    },
    tag: { en: 'Automation', ar: 'أتمتة' },
    price: { en: 'From EGP 650', ar: 'يبدأ من 650 جنيه' },
  },
]
