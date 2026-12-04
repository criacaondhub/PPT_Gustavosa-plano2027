import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { EASE, STAGGER } from '@/lib/motion'
import { useStep, VisibleContext } from '@/components/deck/context'

/** Entrada automática ao abrir o slide: `base` + `d` × 0,15s de atraso */
export function Reveal({
  d = 0,
  base = 0.4,
  className,
  children,
}: {
  d?: number
  base?: number
  className?: string
  children: ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: base + d * STAGGER }}
    >
      {children}
    </motion.div>
  )
}

/** Aparece no clique `at` do apresentador (→ / espaço / clique) */
export function Step({ at, className, children }: { at: number; className?: string; children: ReactNode }) {
  const { step } = useStep()
  const visible = step >= at
  return (
    <VisibleContext.Provider value={visible}>
      <motion.div
        className={className}
        initial={false}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, ease: EASE }}
        aria-hidden={!visible}
      >
        {children}
      </motion.div>
    </VisibleContext.Provider>
  )
}
