import { useState, type ReactNode, type SubmitEvent } from 'react'
import { PHONE } from '@/config/site'
import { submitReservation } from '../lib/api'
import { nextOpenDay, timeSlots, todayISO, validate } from '../lib/validation'
import type { Reservation } from '../types'

const field =
  'w-full rounded-2xl border border-red1/20 bg-white/80 px-4 py-3.5 text-red3 shadow-inner placeholder:text-red3/40 transition focus:border-red1 focus:bg-white focus:outline-none focus:ring-4 focus:ring-red1/15'
const label = 'mb-1.5 block text-[11px] font-bold uppercase tracking-[0.15em] text-red1'

type Status = 'idle' | 'sending' | 'done'

function Field({ id, title, hint, className = '', children }: { id: string; title: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label className={label} htmlFor={id}>
        {title} {hint && <span className="font-normal normal-case tracking-normal opacity-60">({hint})</span>}
      </label>
      {children}
    </div>
  )
}

export function ReservationForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState<Reservation | null>(null)

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    if (data.company) return // honeypot: bots fill this, humans never see it
    const r: Reservation = {
      name: data.name, phone: data.phone, email: data.email ?? '',
      date: data.date, time: data.time, party: data.party, notes: data.notes ?? '',
    }
    const problem = validate(r)
    if (problem) return setError(problem)

    setError(null)
    setStatus('sending')
    try {
      await submitReservation(r)
      setSent(r)
      setStatus('done')
    } catch {
      setStatus('idle')
      setError(`Something went wrong. Please call us at ${PHONE.label}.`)
    }
  }

  if (status === 'done' && sent) {
    const when = new Date(`${sent.date}T12:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
    const time = timeSlots.find((t) => t.value === sent.time)?.label
    return (
      <div className="flex h-full flex-col items-center justify-center p-8 text-center text-red3 md:p-12">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red1 text-4xl text-cream shadow-xl">✓</div>
        <h2 className="mt-6 font-serif text-4xl">You’re almost seated, {sent.name.split(' ')[0]}!</h2>
        <p className="mt-3 max-w-sm">We’ll text or call to confirm your table. No payment needed.</p>
        <dl className="mt-6 w-full max-w-sm divide-y divide-red1/15 rounded-2xl bg-white/70 text-left text-sm">
          {[['Date', when], ['Time', time], ['Guests', sent.party]].map(([k, v]) => (
            <div key={k} className="flex justify-between px-5 py-3">
              <dt className="font-bold uppercase tracking-wider text-red1">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm">
          Need it sooner? Call <a href={`tel:${PHONE.tel}`} className="font-bold underline">{PHONE.label}</a>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="p-6 text-red3 md:p-10">
      <h2 className="pr-10 font-serif text-3xl md:text-4xl">Reserve your table</h2>
      <p className="mt-1 text-sm opacity-70">Takes 30 seconds. Free to book, no card needed.</p>

      {/* honeypot */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <fieldset className="mt-6">
        <legend className={label}>Party size</legend>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <label key={n} className="cursor-pointer">
              <input type="radio" name="party" value={n} defaultChecked={n === 2} className="peer sr-only" />
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-red1/25 bg-white/80 font-semibold transition peer-checked:border-red1 peer-checked:bg-red1 peer-checked:text-cream peer-checked:shadow-lg peer-focus-visible:ring-4 peer-focus-visible:ring-red1/25">
                {n}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <Field id="date" title="Date">
          <input id="date" name="date" type="date" min={todayISO()} defaultValue={nextOpenDay()} required className={field} />
        </Field>
        <Field id="time" title="Time">
          <select id="time" name="time" required defaultValue="19:00" className={field}>
            {timeSlots.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </Field>
        <Field id="name" title="Name" className="col-span-2">
          <input id="name" name="name" autoComplete="name" required className={field} placeholder="Your full name" />
        </Field>
        <Field id="phone" title="Phone" className="col-span-2 sm:col-span-1">
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required className={field} placeholder="(954) 000-0000" />
        </Field>
        <Field id="email" title="Email" hint="optional" className="col-span-2 sm:col-span-1">
          <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@email.com" />
        </Field>
        <Field id="notes" title="Special requests" hint="optional" className="col-span-2">
          <input id="notes" name="notes" className={field} placeholder="Birthday, allergies, seating…" />
        </Field>
      </div>

      {error && <p role="alert" className="mt-5 rounded-2xl bg-red1/10 px-4 py-3 text-sm font-semibold text-red1">{error}</p>}

      <button
        disabled={status === 'sending'}
        className="mt-6 w-full rounded-full bg-gradient-to-r from-red1 to-red2 py-4 text-lg font-semibold text-cream shadow-[0_10px_30px_rgba(165,10,40,.45)] transition hover:scale-[1.02] disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Request my table →'}
      </button>
      <p className="mt-4 text-center text-xs opacity-70">
        Parties of 9+ or private events? <a href={`tel:${PHONE.tel}`} className="font-bold underline">Call {PHONE.label}</a>
      </p>
    </form>
  )
}
