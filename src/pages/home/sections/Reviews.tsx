import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { reviews } from '@/pages/home/content'

const initials = (n: string) => n.split(/[\s-]+/).map((w) => w[0]).slice(0, 2).join('')

export function Reviews() {
  return (
    <Section className="bg-gradient-to-b from-red3 to-ink">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <SectionHeading eyebrow="From our guests">What our <em>guests say</em></SectionHeading>
        </div>
        <a
          href="https://www.google.com/maps?cid=305736946141936086"
          className="rounded-3xl bg-cream px-7 py-4 text-center text-red3 shadow-xl transition hover:scale-105"
        >
          <span className="font-serif text-5xl leading-none">4.6</span>
          <span className="block text-red1">★★★★★</span>
          <span className="text-xs font-bold uppercase tracking-widest">468 Google reviews</span>
        </a>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.author} className="relative overflow-hidden rounded-3xl border border-cream/30 bg-gradient-to-br from-red1 to-red2 p-7">
            <span aria-hidden className="absolute -top-4 right-5 font-serif text-9xl leading-none text-cream/10">”</span>
            <div className="text-sand">★★★★★</div>
            <blockquote className="mt-4 font-serif text-2xl leading-snug">“{r.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-3 text-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/50 text-xs font-bold">{initials(r.author)}</span>
              {r.author}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
