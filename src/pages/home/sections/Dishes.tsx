import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { LINKS, img } from '@/config/site'
import { dishes } from '@/pages/home/content'

export function Dishes() {
  return (
    <Section className="bg-gradient-to-b from-ink to-red3">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionHeading eyebrow="Signature dishes">From <em>Chef Ivan’s kitchen</em></SectionHeading>
        </div>
        <Button href={LINKS.reserve} variant="ghost">Reserve to taste them →</Button>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 md:grid-rows-2">
        {dishes.map((d, i) => (
          <figure
            key={d.name}
            className={`group relative overflow-hidden rounded-3xl border border-cream/40 ${i === 0 ? 'h-80 md:row-span-2 md:h-auto' : 'h-64'}`}
          >
            <img
              src={'own' in d ? img(d.src) : d.src}
              alt={d.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-red3/90 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <span>
                <span className="block font-serif text-2xl md:text-3xl">{d.name}</span>
                <span className="text-sm opacity-85">{d.note}</span>
              </span>
              <span className="rounded-full bg-cream px-4 py-1.5 font-semibold text-red3">{d.price}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
