import { useEffect, useRef } from 'react'
import { PHONE, img } from '@/config/site'
import { ReservationForm } from './ReservationForm'

const perks = ['Confirmed by text or call', 'Happy hour 4 to 7 pm', 'Tuesdays: 50% off pizza & pasta']

/** Opens when any link with href="#reserve" is clicked. Closes on Esc, backdrop click or the X. */
export function ReservationModal() {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('a[href="#reserve"]')) {
        e.preventDefault()
        ref.current?.showModal()
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <dialog
      ref={ref}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className="m-auto w-[calc(100%-1.5rem)] max-w-4xl overflow-visible bg-transparent p-0 backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      <div className="relative grid max-h-[92vh] overflow-y-auto rounded-[2rem] shadow-2xl md:grid-cols-[0.85fr_1.15fr]">
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-red1 text-cream shadow-lg transition hover:scale-110"
        >
          ✕
        </button>

        {/* Visual side (desktop only) */}
        <aside className="relative hidden flex-col justify-end overflow-hidden p-8 text-cream md:flex">
          <img src={img('lamb-chops')} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-red3/70 to-red3/10" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-sand">Redwood Bar & Kitchen</p>
            <p className="mt-3 font-serif text-4xl leading-tight">
              Your table <em className="italic text-sand">awaits.</em>
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sand text-xs font-bold text-red3">✓</span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-cream/25 pt-4 text-sm">
              <span className="text-sand">★★★★★</span> 4.6 · 468 Google reviews
              <br />
              <span className="opacity-80">Prefer to call? {PHONE.label}</span>
            </p>
          </div>
        </aside>

        <div className="cream-grad">
          <ReservationForm />
        </div>
      </div>
    </dialog>
  )
}
