import type { ComponentProps } from 'react'

export function Section({ className = '', children, ...rest }: ComponentProps<'section'>) {
  return (
    <section className={`px-5 py-20 md:px-8 ${className}`} {...rest}>
      <div className="reveal mx-auto max-w-6xl">{children}</div>
    </section>
  )
}
