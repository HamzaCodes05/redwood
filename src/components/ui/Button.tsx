import type { ComponentProps } from 'react'

const variants = {
  primary:
    'cream-grad text-red3 shadow-[0_8px_26px_rgba(21,4,8,.35)] hover:scale-[1.03]',
  ghost: 'border border-cream/50 hover:bg-cream/10',
  solid: 'bg-red1 text-cream shadow-xl hover:bg-red2',
} as const

type Props = ComponentProps<'a'> & { variant?: keyof typeof variants }

export function Button({ variant = 'primary', className = '', ...rest }: Props) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold transition ${variants[variant]} ${className}`}
      {...rest}
    />
  )
}
