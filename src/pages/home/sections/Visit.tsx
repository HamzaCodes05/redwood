import { ADDRESS, LINKS, PHONE } from '@/config/site'
import { hours } from '@/pages/home/content'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Visit() {
  return (
    <section className="bg-gradient-to-b from-red1 to-red3 px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Find us on Harrison Street">Visit <em>Redwood.</em></SectionHeading>
          <p className="mt-4">{ADDRESS}</p>
          <iframe
            title="Map"
            loading="lazy"
            className="mt-6 h-72 w-full rounded-3xl border border-cream/40"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
          />
        </div>
        <div className="rounded-3xl border border-cream/40 p-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">Main dining hours</p>
          {hours.map((h) => (
            <div key={h.day} className="flex justify-between border-b border-cream/20 py-4 last:border-0">
              <span>{h.day}</span><span>{h.time}</span>
            </div>
          ))}
          <Button href={LINKS.reserve} className="mt-4 w-full">Reserve a table →</Button>
          <Button href={`tel:${PHONE.tel}`} variant="ghost" className="mt-3 w-full">Call {PHONE.label}</Button>
        </div>
      </div>
    </section>
  )
}
