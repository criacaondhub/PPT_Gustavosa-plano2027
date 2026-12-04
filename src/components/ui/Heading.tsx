import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { usePalette } from '@/components/deck/palette'
import { Reveal } from './Reveal'
import { RichText, toParts, WordReveal } from './Text'

/** Sobretítulo: traço + rótulo em caixa alta */
export function Eyebrow({ children, className, centered }: { children: ReactNode; className?: string; centered?: boolean }) {
  const p = usePalette()
  return (
    <p className={cn('flex items-center gap-4 text-label font-semibold uppercase', centered && 'justify-center', p.accent, className)}>
      <span className="h-[3px] w-10 rounded-pill bg-current" aria-hidden />
      {children}
      {centered && <span className="h-[3px] w-10 rounded-pill bg-current" aria-hidden />}
    </p>
  )
}

const SIZE = { h1: 'text-h1', h2: 'text-h2', 'h2-sm': 'text-h2-sm' } as const

/** Cabeçalho padrão: sobretítulo + título animado + linha de apoio */
export function SlideHeader({
  eyebrow,
  title,
  lead,
  size = 'h2',
  narrow,
  centered,
  className,
}: {
  eyebrow?: string
  title: string
  lead?: string
  size?: keyof typeof SIZE
  narrow?: boolean
  centered?: boolean
  className?: string
}) {
  const p = usePalette()
  return (
    <header className={cn('flex flex-col', narrow && 'max-w-[1180px]', centered && 'items-center text-center', className)}>
      {eyebrow && (
        <Reveal base={0.1} className="mb-6">
          <Eyebrow centered={centered}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <WordReveal parts={toParts(title)} className={cn(SIZE[size], p.title)} highlightClassName={p.accent} delay={0.15} gap={0.045} />
      {lead && (
        <Reveal base={0.55} className={cn('mt-8 text-lead', p.body)}>
          <p>
            <RichText text={lead} />
          </p>
        </Reveal>
      )}
    </header>
  )
}

/** Fonte dos dados, no rodapé esquerdo */
export function Source({ text }: { text: string }) {
  const p = usePalette()
  return (
    <Reveal base={1.2} className={cn('absolute bottom-source left-0 text-caption', p.muted)}>
      <p>{text}</p>
    </Reveal>
  )
}
