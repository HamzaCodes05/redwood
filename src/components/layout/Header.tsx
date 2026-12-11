import { PHONE, img } from '@/config/site'

/** Floating pill nav. No site links on purpose: ad traffic should stay on the page. */
export function Header() {
  return (
    <header className="fixed inset-x-0 top-3 z-30 px-3 md:top-5">
      <div className="cream-grad mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 shadow-xl md:px-6 md:py-3">
        <img src={img('redwood-logo')} alt="Redwood Bar & Kitchen" className="h-10 md:h-14" />
        <div className="flex items-center gap-2 md:gap-4">
          <a href={`tel:${PHONE.tel}`} className="hidden px-3 font-semibold text-red3 md:block">
            {PHONE.label}
          </a>
          <a href="#reserve" className="rounded-full bg-red1 px-5 py-2.5 font-semibold text-cream shadow-lg md:px-7 md:py-3">
            Reserve
          </a>
        </div>
      </div>
    </header>
  )
}
