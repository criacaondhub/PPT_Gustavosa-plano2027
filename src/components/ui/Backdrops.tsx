import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const gridLines = (color: string) =>
  `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`

export type GlowAnchor = 'bottom-right' | 'top-right' | 'bottom-left' | 'center'

const ANCHORS: Record<GlowAnchor, { glow: string; mask: string }> = {
  'bottom-right': { glow: '-right-[360px] -bottom-[620px]', mask: '78% 92%' },
  'top-right': { glow: '-right-[360px] -top-[620px]', mask: '78% 8%' },
  'bottom-left': { glow: '-left-[360px] -bottom-[620px]', mask: '22% 92%' },
  center: { glow: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2', mask: '50% 50%' },
}

/** Fundo escuro: grade de 120px + brilho azul animado */
export function DarkBackdrop({
  anchor = 'bottom-right',
  grid = 'soft',
  className,
}: {
  anchor?: GlowAnchor
  grid?: 'soft' | 'strong'
  className?: string
}) {
  const a = ANCHORS[anchor]
  const alpha = grid === 'strong' ? 13 : 9
  const mask =
    grid === 'strong'
      ? `radial-gradient(ellipse 95% 95% at ${a.mask}, #000 30%, transparent 100%)`
      : `radial-gradient(ellipse 60% 85% at ${a.mask}, #000 0%, transparent 80%)`

  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: gridLines(`color-mix(in oklab, var(--color-on-dark) ${alpha}%, transparent)`),
          backgroundSize: '120px 120px',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <motion.div
        className={cn('absolute size-[1500px] rounded-pill', a.glow)}
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--color-accent) 90%, transparent) 0%, color-mix(in oklab, var(--color-accent) 35%, transparent) 36%, transparent 66%)',
        }}
        animate={{ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 16, ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.div
        className={cn('absolute size-[900px] rounded-pill opacity-70', a.glow)}
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--color-accent-on-dark) 22%, transparent) 0%, transparent 60%)',
        }}
        animate={{ x: [0, 80, 0], y: [0, 30, 0] }}
        transition={{ duration: 22, ease: 'easeInOut', repeat: Infinity }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, var(--color-text) 0%, color-mix(in oklab, var(--color-text) 40%, transparent) 40%, transparent 62%)',
        }}
      />
    </div>
  )
}

/** Fundo claro: degradê suave + grade no canto superior direito */
export function LightBackdrop({ className }: { className?: string }) {
  const mask = 'radial-gradient(ellipse 55% 70% at 92% 0%, #000 0%, transparent 78%)'
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden>
      <div className="absolute inset-0 bg-(image:--gradient-light)" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: gridLines('color-mix(in oklab, var(--color-text) 6%, transparent)'),
          backgroundSize: '120px 120px',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <div
        className="absolute -top-[760px] -right-[560px] size-[1500px] rounded-pill"
        style={{
          background: 'radial-gradient(circle, color-mix(in oklab, var(--color-accent) 12%, transparent) 0%, transparent 62%)',
        }}
      />
    </div>
  )
}

/** Fundo azul (superfície de destaque) */
export function AccentBackdrop({ className }: { className?: string }) {
  const mask = 'radial-gradient(ellipse 70% 80% at 80% 50%, #000 0%, transparent 80%)'
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden>
      <div className="absolute inset-0 bg-(image:--gradient-accent)" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-(image:--gradient-glass) opacity-40" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: gridLines('color-mix(in oklab, var(--color-on-dark) 10%, transparent)'),
          backgroundSize: '120px 120px',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
    </div>
  )
}
