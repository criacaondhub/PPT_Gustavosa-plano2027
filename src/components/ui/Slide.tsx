import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { SurfaceContext, type Surface } from '@/components/deck/context'
import { AccentBackdrop, DarkBackdrop, LightBackdrop } from './Backdrops'

const SURFACE_CLASS: Record<Surface, string> = {
  light: 'bg-background text-text',
  dark: 'bg-text text-on-dark',
  accent: 'bg-accent text-on-dark',
}

const DEFAULT_BACKDROP: Record<Surface, ReactNode> = {
  light: <LightBackdrop />,
  dark: <DarkBackdrop />,
  accent: <AccentBackdrop />,
}

/**
 * Moldura de um slide no palco 1920 × 1080.
 * - `surface` define fundo e paleta dos filhos
 * - `wide` troca o container de 1440px por 1680px
 * - `bleed` recebe elementos que encostam na borda (fotos com máscara)
 */
export function Slide({
  surface,
  wide,
  backdrop,
  bleed,
  className,
  children,
}: {
  surface: Surface
  wide?: boolean
  backdrop?: ReactNode
  bleed?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <SurfaceContext.Provider value={surface}>
      <section className={cn('absolute inset-0 flex overflow-hidden', SURFACE_CLASS[surface])}>
        {backdrop === undefined ? DEFAULT_BACKDROP[surface] : backdrop}
        {bleed}
        <div className={cn('relative mx-auto flex w-full flex-col py-stage-y', wide ? 'max-w-stage-wide' : 'max-w-stage', className)}>
          {children}
        </div>
      </section>
    </SurfaceContext.Provider>
  )
}
