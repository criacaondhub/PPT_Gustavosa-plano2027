import type { Transition } from 'framer-motion'

/** Curva "premium" do design system: cubic-bezier(.22, 1, .36, 1) */
export const EASE = [0.22, 1, 0.36, 1] as const

/** Transição entre slides */
export const SLIDE_TRANSITION: Transition = { duration: 0.45, ease: EASE }

/** Intervalo padrão entre elementos em cascata */
export const STAGGER = 0.15

/** Entrada padrão (fade + sobe 24px) com atraso em segundos */
export const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
})
