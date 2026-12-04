import type { ComponentType, ReactNode } from 'react'
import { TbArrowRight } from 'react-icons/tb'
import { cn } from '@/lib/utils'
import { useSurface } from '@/components/deck/context'
import { usePalette } from '@/components/deck/palette'
import { RichText } from './Text'

type Icon = ComponentType<{ className?: string }>

/** Card: default, focus (glow azul) ou alert (vermelho) */
export function Card({
  variant = 'default',
  dense,
  className,
  children,
}: {
  variant?: 'default' | 'focus' | 'alert'
  dense?: boolean
  className?: string
  children: ReactNode
}) {
  const p = usePalette()
  const look = variant === 'focus' ? p.cardFocus : variant === 'alert' ? p.cardAlert : p.card
  return <div className={cn('flex flex-col gap-4 rounded-card', dense ? 'p-card-dense' : 'p-card', look, className)}>{children}</div>
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  const p = usePalette()
  return <h3 className={cn('text-h3', p.title, className)}>{children}</h3>
}

export function CardBody({ text, className }: { text: string; className?: string }) {
  const p = usePalette()
  return (
    <p className={cn('text-body', p.body, className)}>
      <RichText text={text} />
    </p>
  )
}

/** Etiqueta em pílula, fonte mono em caixa alta */
export function Tag({
  variant = 'accent',
  className,
  children,
}: {
  variant?: 'accent' | 'calm' | 'no' | 'yes'
  className?: string
  children: ReactNode
}) {
  const p = usePalette()
  const look = {
    accent: 'bg-(image:--gradient-accent-btn) text-on-dark shadow-btn-accent',
    calm: p.tagCalm,
    no: 'bg-no text-on-dark',
    yes: 'bg-(image:--gradient-cta) text-on-dark shadow-btn-cta',
  }[variant]
  return <p className={cn('w-fit self-start rounded-pill px-4 py-2 font-mono text-tag font-semibold uppercase', look, className)}>{children}</p>
}

/** Ícone em quadrado arredondado */
export function IconBadge({ icon: I, className, iconClassName }: { icon: Icon; className?: string; iconClassName?: string }) {
  const p = usePalette()
  return (
    <span className={cn('grid size-16 shrink-0 place-items-center rounded-card-inner', p.iconBadge, className)} aria-hidden>
      <I className={cn('size-8', iconClassName)} />
    </span>
  )
}

/** Número em círculo (01, 02…) */
export function NumberBadge({ n, active, className }: { n: number | string; active?: boolean; className?: string }) {
  const surface = useSurface()
  const on = surface === 'light' ? 'border-accent text-accent' : 'border-accent-on-dark text-accent-on-dark'
  const off = surface === 'light' ? 'border-text/15 text-text-body' : 'border-on-dark/20 text-on-dark/70'
  return (
    <span
      className={cn(
        'grid size-12 shrink-0 place-items-center rounded-pill border-2 font-mono text-tag font-semibold tabular-nums',
        active ? on : off,
        className,
      )}
      aria-hidden
    >
      {typeof n === 'number' ? String(n).padStart(2, '0') : n}
    </span>
  )
}

/** Lista com ícone */
export function IconList({
  items,
  icon: I,
  iconClassName,
  className,
}: {
  items: string[]
  icon: Icon
  iconClassName?: string
  className?: string
}) {
  const p = usePalette()
  return (
    <ul className={cn('flex flex-col gap-4', className)}>
      {items.map((item) => (
        <li key={item} className={cn('flex items-start gap-4 text-body', p.body)}>
          <I className={cn('mt-[0.2em] size-7 shrink-0', iconClassName ?? p.accent)} aria-hidden />
          <span>
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Faixa de destaque com fundo azul suave */
export function Callout({ text, className }: { text: string; className?: string }) {
  const p = usePalette()
  const surface = useSurface()
  return (
    <div className={cn('rounded-card px-10 py-7 text-body', surface === 'light' ? 'bg-accent-soft text-text' : 'bg-on-dark/10 text-on-dark', className)}>
      <p className={p.title}>
        <RichText text={text} />
      </p>
    </div>
  )
}

/** Seta entre cards */
export function ArrowBubble({ strong, className }: { strong?: boolean; className?: string }) {
  const surface = useSurface()
  if (strong)
    return (
      <span
        className={cn('grid size-16 place-items-center rounded-pill bg-(image:--gradient-accent-btn) text-on-dark shadow-btn-accent', className)}
      >
        <TbArrowRight className="size-8" aria-hidden />
      </span>
    )
  return (
    <span
      className={cn(
        'grid size-14 place-items-center rounded-pill border',
        surface === 'light'
          ? 'border-border bg-background text-accent shadow-card'
          : 'border-on-dark/15 bg-surface-dark text-accent-on-dark shadow-card-dark',
        className,
      )}
    >
      <TbArrowRight className="size-7" aria-hidden />
    </span>
  )
}

/** Citação/tese com barra lateral */
export function SideNote({ children, className }: { children: ReactNode; className?: string }) {
  const surface = useSurface()
  const look = {
    light: 'border-accent text-text-body',
    dark: 'border-accent-on-dark/50 text-on-dark/70',
    accent: 'border-on-dark/40 text-on-dark/85',
  }[surface]
  return <div className={cn('border-l-4 pl-8 text-lead', look, className)}>{children}</div>
}
