import { LINKS, img } from '@/config/site'
import { occasions } from '@/pages/home/content'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Occasions() {
  return (
    <Section className="cream-grad text-red3">
      <SectionHeading eyebrow="Dining and entertainment" tone="dark">Dinner, music <em>and comedy</em></SectionHeading>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {occasions.map((o) => (
          <a key={o.title} href={LINKS.reserve} className="group overflow-hidden rounded-3xl border border-red1/20 bg-white/40 transition hover:shadow-xl">
            <img src={img(o.image)} alt={o.title} className="h-56 w-full object-cover transition group-hover:scale-105" />
            <div className="p-6">
              <h3 className="font-serif text-2xl">{o.title}</h3>
              <span className="mt-4 inline-block font-semibold text-red1">{o.cta} →</span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  )
}
