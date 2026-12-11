import { LINKS } from '@/config/site'

export const ways = [
  { title: 'Dine in', sub: 'Reserve a table', href: LINKS.reserve, primary: true },
  { title: 'Pickup', sub: 'Order with Toast', href: LINKS.pickup },
  { title: 'Delivery', sub: 'Order with DoorDash', href: LINKS.delivery },
]

export const occasions = [
  { image: 'dining-room', title: 'Dinner & date nights', cta: 'Book a table' },
  { image: 'evening-room', title: 'Live music & comedy', cta: 'See what’s on' },
  { image: 'sharing-table', title: 'Birthdays & private dining', cta: 'Plan a celebration' },
]

export const reviews = [
  { quote: 'Exceptional service from beginning to end.', author: 'Tania Celestin-Obas' },
  { quote: 'Everything was amazing!!!', author: 'Gabrielle Coelho' },
  { quote: 'Loved the food and the service!', author: 'Jianna Francois' },
]

export const hours = [
  { day: 'Monday', time: 'Closed' },
  { day: 'Tuesday to Thursday', time: '10 am to 10 pm' },
  { day: 'Friday to Saturday', time: '10 am to 11 pm' },
  { day: 'Sunday', time: '10 am to 10 pm' },
]

export const press = ['Food Network', 'CBS Miami', 'Eater Miami']

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?fm=jpg&q=70&w=900&auto=format&fit=crop`

// Names and prices are from the Redwood dinner menu. Lamb chops uses the restaurant's own photo;
// the other two are Unsplash stock photos (swap for real photos of the dishes when available).
export const dishes = [
  { name: 'Lamb Chops', note: 'Three pieces, our signature', price: '$38', src: 'lamb-chops', own: true },
  { name: 'Curry Chicken', note: 'Basmati rice and roasted plantains', price: '$24', src: unsplash('1742599361574-6fb156181466') },
  { name: 'Shrimp Scampi', note: 'Lemon butter sauce', price: '$27', src: unsplash('1625943555419-56a2cb596640') },
]
