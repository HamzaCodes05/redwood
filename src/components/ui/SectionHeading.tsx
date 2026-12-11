import type { ReactNode } from 'react'

type Props = { eyebrow: string; children: ReactNode; tone?: 'light' | 'dark' }

/** Eyebrow label + serif heading. Wrap the italic part in <em>. */
export function SectionHeading({ eyebrow, children, tone = 'light' }: Props) {
  const dark = tone === 'dark'
  return (
    <>
      <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${dark ? 'text-red1' : ''}`}>
        <span className={`h-px w-8 ${dark ? 'bg-red1' : 'bg-cream'}`} />
        {eyebrow}
      </p>
      <h2 className={`mt-4 font-serif text-4xl leading-tight md:text-6xl [&_em]:italic ${dark ? '[&_em]:text-red1' : '[&_em]:text-sand'}`}>
        {children}
      </h2>
    </>
  )
}
