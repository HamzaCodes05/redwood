import { img } from '@/config/site'
import { press } from '@/pages/home/content'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Chef() {
  return (
    <Section className="cream-grad text-red3">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <img src={img('kitchen-plating')} alt="Chef Ivan plating" className="h-96 w-full rounded-t-[12rem] rounded-b-3xl object-cover object-[50%_30%] shadow-2xl" />
        <div>
          <SectionHeading eyebrow="Meet your chef" tone="dark">Chef <em>Ivan Dorvil.</em></SectionHeading>
          <p className="mt-6 text-lg leading-relaxed">
            Born in Haiti and trained at Cordon Bleu, Chef Ivan brings Caribbean cooking and Mediterranean influences to
            Downtown Hollywood. He is a Food Network Chopped champion.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-red1">
            {press.map((p) => (
              <span key={p} className="rounded-full border border-red1/40 px-4 py-2">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
