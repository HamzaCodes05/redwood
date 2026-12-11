import { LINKS, img } from '@/config/site'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Bar() {
  return (
    <Section>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="The Redwood bar">Cocktails <em>at the Redwood bar</em></SectionHeading>
          <p className="mt-6 text-lg">Happy hour runs Tuesday through Sunday from 4 to 7 pm. Enjoy $8 bites and drinks, with Margaliters at $25.</p>
          <Button href={LINKS.reserve} variant="ghost" className="mt-8">Reserve for happy hour</Button>
        </div>
        <div className="relative">
          <img src={img('cocktails-at-bar')} alt="Cocktails" className="h-96 w-full rounded-t-3xl rounded-b-[8rem] border-4 border-cream/30 object-cover shadow-2xl" />
          <div className="animate-float absolute -left-4 bottom-10 rounded-2xl bg-cream px-5 py-3 text-red3 shadow-2xl md:-left-8">
            <p className="text-[10px] font-bold uppercase tracking-widest text-red1">Happy hour · Tue to Sun</p>
            <p className="font-serif text-2xl leading-tight">$8 bites &amp; drinks</p>
          </div>
        </div>
      </div>
    </Section>
  )
}
