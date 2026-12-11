export const SITE_URL = 'https://www.redwoodbarandkitchen.com'

export const LINKS = {
  reserve: '#reserve', // on-page form
  pickup: 'https://order.toasttab.com/online/redwoodkitchen',
  delivery: 'https://www.doordash.com/store/redwood-bar-&-kitchen-25097226',
} as const

export const PHONE = { tel: '+19543627152', label: '(954) 362-7152' } as const

export const ADDRESS = '2009 Harrison St, Hollywood, FL 33020'

// TODO: copy these into /public/images and point here for production
export const img = (name: string) => `${SITE_URL}/images/${name}.webp`
