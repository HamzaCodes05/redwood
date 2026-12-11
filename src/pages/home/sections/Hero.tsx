import { Button } from '@/components/ui/Button'
import { PHONE, img } from '@/config/site'

const stats = [
  ['4.6★', 'Google rating'],
  ['Chopped', 'Food Network winner'],
  ['$8', 'Happy hour bites'],
  ['50%', 'Off pizza & pasta Tue'],
]

const perks = ['Free to book', 'Confirmed by text or call', 'Happy hour 4 to 7 pm']

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <img src={img('dining-room')} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-red3/95 to-red2/70" />
      <div className="absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-red1/50 blur-3xl" />
      

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 md:grid-cols-[1.15fr_1fr] md:px-8 md:pb-28 md:pt-40">
        <div>
          <a
            href="https://www.google.com/maps?cid=305736946141936086"
            className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-4 py-2 text-sm backdrop-blur"
          >
            <span className="text-sand">★★★★★</span>
            <b>4.6</b> <span className="opacity-80">· 468 Google reviews</span>
          </a>

          <h1 className="mt-6 font-serif text-5xl leading-[1.05] md:text-7xl">
            Tonight, dinner by a <em className="italic text-sand">Chopped champion.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl">
            Caribbean cooking with Mediterranean influence in Downtown Hollywood. Grilled meats, fresh seafood and
            cocktails, served by Chef Ivan Dorvil.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#reserve" className="px-10 py-5 text-lg">Reserve a table →</Button>
            <Button href={`tel:${PHONE.tel}`} variant="ghost" className="py-5">Call {PHONE.label}</Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sand text-xs font-bold text-red3">✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Photo collage with floating proof cards */}
        <div className="relative mx-auto hidden w-full max-w-md md:block">
          <img
            src={img('lamb-chops')}
            alt="Grilled lamb chops"
            className="aspect-[4/5] w-full rounded-t-[14rem] rounded-b-3xl border-4 border-cream/30 object-cover shadow-2xl"
          />
          <img
            src={img('cocktails-at-bar')}
            alt="Cocktails at the Redwood bar"
            className="absolute -bottom-8 -left-12 h-36 w-36 rounded-full border-4 border-cream object-cover shadow-2xl"
          />
          <div className="animate-float absolute -right-6 top-16 rounded-2xl bg-cream px-4 py-3 text-red3 shadow-2xl">
            <p className="text-[10px] font-bold uppercase tracking-widest text-red1">Food Network</p>
            <p className="font-serif text-xl leading-none">Chopped Winner</p>
          </div>
          <div className="animate-float absolute -right-10 bottom-14 rounded-2xl bg-red1 px-4 py-3 shadow-2xl [animation-delay:2s]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-sand">Every Tuesday</p>
            <p className="font-serif text-xl leading-none">50% off pizza & pasta</p>
          </div>
        </div>

        {/* Mobile: offer strip instead of the collage */}
        <p className="rounded-2xl bg-cream px-5 py-4 text-center text-red3 md:hidden">
          <b className="font-serif text-lg">Tuesdays: 50% off pizza & pasta</b>
          <span className="block text-sm">Chopped winner Chef Ivan Dorvil</span>
        </p>
      </div>

      {/* Proof strip */}
      <div className="relative border-t border-cream/15 bg-ink/80 backdrop-blur">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-4 px-5 py-6 text-center md:grid-cols-4 md:px-8">
          {stats.map(([big, small]) => (
            <div key={small}>
              <dt className="font-serif text-3xl text-sand md:text-4xl">{big}</dt>
              <dd className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">{small}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
