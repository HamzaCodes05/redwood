import { LINKS, PHONE } from '@/config/site'
import { Button } from '@/components/ui/Button'

export function MobileCta() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-30 flex gap-2 md:hidden">
      <Button href={LINKS.reserve} className="flex-1 py-3.5">Reserve a table</Button>
      <a href={`tel:${PHONE.tel}`} className="flex items-center rounded-full bg-red2 px-6 font-semibold shadow-xl">
        Call
      </a>
    </div>
  )
}
