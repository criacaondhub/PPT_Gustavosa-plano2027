import { useLayoutEffect, useMemo, useRef } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/motion'
import { useSurface, useVisible } from '@/components/deck/context'
import { usePalette } from '@/components/deck/palette'

/** Lê "R$ 36,8 mil", "48.491", "1,15 milhão" → número + formatador pt-BR */
function parseValue(value: string) {
  const m = value.match(/^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?(\D*)$/)
  if (!m) return null
  const [, prefix, int, frac = '', suffix] = m
  const decimals = frac ? frac.length - 1 : 0
  const n = Number(int.replaceAll('.', '')) + (frac ? Number(`0.${frac.slice(1)}`) : 0)
  const fmt = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return { n, format: (x: number) => `${prefix}${fmt.format(x)}${suffix}` }
}

/** Número que conta de 0 até o valor quando fica visível */
export function Counter({ value, delay = 0, duration = 1.4 }: { value: string; delay?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useVisible()
  const reduced = useReducedMotion()
  const parsed = useMemo(() => parseValue(value), [value])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !parsed) return
    if (reduced) {
      el.textContent = value
      return
    }
    el.textContent = parsed.format(0)
    if (!visible) return
    const controls = animate(0, parsed.n, {
      duration,
      delay,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = parsed.format(v)
      },
      onComplete: () => {
        el.textContent = value
      },
    })
    return () => controls.stop()
  }, [visible, parsed, value, delay, duration, reduced])

  return (
    <span className="relative inline-block tabular-nums">
      <span className="invisible">{value}</span>
      <span ref={ref} className="absolute inset-0" aria-hidden>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}

/** Barra de progresso com brilho (percentuais) */
export function Bar({ pct, delay = 0, className }: { pct: number | null; delay?: number; className?: string }) {
  const p = usePalette()
  const surface = useSurface()
  const visible = useVisible()
  return (
    <div className={cn('relative h-2.5 w-full overflow-hidden rounded-pill', p.track, className)} aria-hidden>
      {pct !== null && (
        <motion.div
          className={cn(
            'absolute inset-y-0 left-0 overflow-hidden rounded-pill',
            surface === 'light' ? 'bg-(image:--gradient-accent-btn)' : 'bg-accent-on-dark',
          )}
          initial={{ width: 0 }}
          animate={{ width: visible ? `${pct}%` : 0 }}
          transition={{ duration: 1.4, ease: EASE, delay }}
        >
          <span className="absolute inset-y-0 w-[40%] animate-shine bg-(image:--gradient-shine)" />
        </motion.div>
      )}
    </div>
  )
}
