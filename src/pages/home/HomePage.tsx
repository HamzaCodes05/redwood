import { Bar } from './sections/Bar'
import { Chef } from './sections/Chef'
import { Dishes } from './sections/Dishes'
import { Hero } from './sections/Hero'
import { Occasions } from './sections/Occasions'
import { Reviews } from './sections/Reviews'
import { Visit } from './sections/Visit'
import { Ways } from './sections/Ways'

export function HomePage() {
  return (
    <main>
      <Hero />
      <Ways />
      <Dishes />
      <Chef />
      <Bar />
      <Occasions />
      <Reviews />
      <Visit />
    </main>
  )
}
