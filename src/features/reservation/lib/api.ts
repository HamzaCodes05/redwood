import { RESERVATION_ENDPOINT } from '@/config/env'
import type { Reservation } from '../types'

export async function submitReservation(r: Reservation): Promise<void> {
  if (!RESERVATION_ENDPOINT) {
    if (import.meta.env.DEV) {
      console.info('[dev] reservation (not sent):', r)
      return
    }
    throw new Error('not-configured')
  }
  const res = await fetch(RESERVATION_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...r, source: location.href }),
  })
  if (!res.ok) throw new Error('failed')
}
