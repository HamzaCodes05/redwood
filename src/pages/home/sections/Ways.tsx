import { LINKS } from '@/config/site'
import { ways } from '@/pages/home/content'
import { Button } from '@/components/ui/Button'

export function Ways() {
  return (
    <section className="bg-gradient-to-b from-red1 to-red2 px-5 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 md:grid-cols-3">
          {ways.map((w) => (
            <a
              key={w.title}
              href={w.href}
              className={`flex items-center justify-between rounded-3xl border p-6 transition hover:bg-cream/10 ${w.primary ? 'border-cream bg-cream/10' : 'border-cream/40'}`}
            >
              <span>
                <span className="block font-serif text-2xl">{w.title}</span>
                <span className="text-sm">{w.sub}</span>
              </span>
              <span className="text-xl">{w.primary ? '→' : '↗'}</span>
            </a>
          ))}
        </div>

        <div className="cream-grad mt-4 flex flex-col gap-6 rounded-3xl p-7 text-red3 md:flex-row md:items-center md:justify-between md:p-9">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">
              Pizza & Pasta Tuesday{' '}
              <span className="ml-1 rounded-full border border-red1 px-3 py-1 align-middle font-sans text-xs font-semibold text-red1">50% off</span>
            </h2>
            <p className="mt-3">Enjoy 50% off pizza and pasta at Redwood. Every Tuesday.</p>
            <p className="mt-1 text-sm opacity-80">Happy hour Tue to Sun, 4 to 7 pm · $8 bites and drinks · Margaliters $25</p>
          </div>
          <Button href={LINKS.reserve} variant="solid" className="shrink-0">Find a table →</Button>
        </div>
      </div>
    </section>
  )
}
