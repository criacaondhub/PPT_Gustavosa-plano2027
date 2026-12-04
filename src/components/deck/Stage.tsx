import { useLayoutEffect, useRef, type ReactNode } from 'react'

const W = 1920
const H = 1080
const RATIO = W / H
const MIN = 4 / 3
const MAX = 21 / 9

/**
 * Palco de 1920 × 1080 que escala para caber em qualquer tela.
 * Telas mais largas/altas ganham palco estendido (entre 4:3 e 21:9),
 * sem barras pretas na maioria dos projetores.
 */
function measure() {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const ratio = Math.min(Math.max(vw / vh, MIN), MAX)
  const width = ratio >= RATIO ? H * ratio : W
  const height = ratio >= RATIO ? H : W / ratio
  return { width, height, transform: `translate(-50%, -50%) scale(${Math.min(vw / width, vh / height)})` }
}

export function Stage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const apply = () => {
      const m = measure()
      el.style.width = `${m.width}px`
      el.style.height = `${m.height}px`
      el.style.transform = m.transform
    }
    apply()
    window.addEventListener('resize', apply)
    return () => window.removeEventListener('resize', apply)
  }, [])

  const m = measure()
  return (
    <div className="fixed inset-0 overflow-hidden bg-text">
      <div ref={ref} className="absolute top-1/2 left-1/2 overflow-hidden" style={{ width: m.width, height: m.height, transform: m.transform }}>
        {children}
      </div>
    </div>
  )
}
