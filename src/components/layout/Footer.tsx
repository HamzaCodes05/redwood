import { LINKS, PHONE, SITE_URL, img } from '@/config/site'

const heading = 'text-xs font-bold uppercase tracking-[0.25em] text-sand'
const link = 'transition hover:text-sand'

export function Footer() {
  return (
    <footer>
      {/* Dark footer */}
      <div className="bg-ink px-5 pb-28 pt-16 md:px-8 md:pb-10">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img src={img('redwood-logo')} alt="Redwood Bar & Kitchen" className="h-16 brightness-0 invert" />
            <p className="mt-6 leading-relaxed opacity-80">
              Caribbean and Mediterranean cuisine
              <br />
              Downtown Hollywood
            </p>
          </div>

          <div>
            <p className={heading}>Order Redwood</p>
            <ul className="mt-5 space-y-3">
              <li><a className={link} href={LINKS.pickup}>Pickup with Toast</a></li>
              <li><a className={link} href={LINKS.delivery}>DoorDash</a></li>
            </ul>
          </div>

          <div>
            <p className={heading}>Visit</p>
            <address className="mt-5 text-sm not-italic leading-relaxed opacity-90">
              2009 Harrison Street
              <br />
              Hollywood, FL 33020
            </address>
            <a className={`${link} mt-4 block`} href={`tel:${PHONE.tel}`}>{PHONE.label}</a>
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-6 text-sm opacity-80">
          <p>© {new Date().getFullYear()} Redwood Bar & Kitchen</p>
          <a className={link} href={`${SITE_URL}/privacy/`}>Privacy</a>
        </div>
      </div>
    </footer>
  )
}
