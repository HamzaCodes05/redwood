import type { Reservation } from '../types'

export const todayISO = () => new Date().toLocaleDateString('en-CA') // yyyy-mm-dd, local time

/** First date from today that is not a Monday (closed), as yyyy-mm-dd. */
export function nextOpenDay(): string {
  const d = new Date()
  if (d.getDay() === 1) d.setDate(d.getDate() + 1)
  return d.toLocaleDateString('en-CA')
}

/** Half-hour slots, 11:00 am to 9:30 pm (inside every day's closing time). */
export const timeSlots = Array.from({ length: 22 }, (_, i) => {
  const mins = 11 * 60 + i * 30
  const h = Math.floor(mins / 60)
  const m = mins % 60
  const label = `${h > 12 ? h - 12 : h}:${m === 0 ? '00' : m} ${h >= 12 ? 'pm' : 'am'}`
  return { value: `${String(h).padStart(2, '0')}:${m === 0 ? '00' : m}`, label }
})

/** Returns an error message, or null if valid. */
export function validate(r: Reservation): string | null {
  if (r.name.trim().length < 2) return 'Please enter your name.'
  if (r.phone.replace(/\D/g, '').length < 10) return 'Please enter a valid phone number.'
  if (r.email && !/^\S+@\S+\.\S+$/.test(r.email)) return 'Please enter a valid email.'
  if (!r.date || r.date < todayISO()) return 'Please pick a date from today onward.'
  if (new Date(`${r.date}T12:00`).getDay() === 1) return 'We are closed on Mondays. Please pick another day.'
  if (!r.time) return 'Please pick a time.'
  return null
}
