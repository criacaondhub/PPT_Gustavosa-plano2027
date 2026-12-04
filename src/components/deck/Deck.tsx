import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { EASE, SLIDE_TRANSITION } from '@/lib/motion'
import { DECK, NOTES } from '@/config/content'
import type { SlideDef } from '@/slides'
import { StepContext } from './context'
import { Stage } from './Stage'

/** ?reveal na URL mostra todos os cliques de uma vez (útil para revisar/exportar) */
const REVEAL_ALL = new URLSearchParams(window.location.search).has('reveal')

const indexFromHash = (total: number) => {
  const n = Number.parseInt(window.location.hash.slice(1), 10)
  return Number.isFinite(n) && n >= 1 && n <= total ? n - 1 : 0
}

const pad = (n: number) => String(n).padStart(2, '0')

const COUNTER_COLOR = { light: 'text-text-muted', dark: 'text-on-dark/50', accent: 'text-on-dark/70' } as const

export function Deck({ slides }: { slides: SlideDef[] }) {
  const total = slides.length
  const [pos, setPos] = useState(() => {
    const index = indexFromHash(total)
    return { index, step: REVEAL_ALL ? slides[index].steps : 0 }
  })
  const [notesOpen, setNotesOpen] = useState(false)
  const [hintVisible, setHintVisible] = useState(true)
  const [cursorHidden, setCursorHidden] = useState(false)
  const notesRef = useRef<HTMLDivElement>(null)

  const goTo = useCallback(
    (index: number, atEnd = false) => {
      if (index < 0 || index >= total) return
      setPos({ index, step: atEnd || REVEAL_ALL ? slides[index].steps : 0 })
    },
    [slides, total],
  )

  const next = useCallback(() => {
    setPos((p) => {
      if (p.step < slides[p.index].steps) return { ...p, step: p.step + 1 }
      if (p.index >= total - 1) return p
      const index = p.index + 1
      return { index, step: REVEAL_ALL ? slides[index].steps : 0 }
    })
  }, [slides, total])

  const prev = useCallback(() => {
    setPos((p) => {
      if (p.step > 0 && !REVEAL_ALL) return { ...p, step: p.step - 1 }
      if (p.index <= 0) return p
      const index = p.index - 1
      return { index, step: slides[index].steps }
    })
  }, [slides])

  // Número do slide na URL (#12) para retomar de onde parou
  useEffect(() => {
    const hash = `#${pos.index + 1}`
    if (window.location.hash !== hash) history.replaceState(null, '', hash)
  }, [pos.index])

  useEffect(() => {
    const onHash = () => goTo(indexFromHash(total))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [goTo, total])

  // Teclado (também funciona com passadores de slide, que enviam PageDown/PageUp)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
        case 'Enter':
          e.preventDefault()
          next()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
        case 'Backspace':
          e.preventDefault()
          prev()
          break
        case 'Home':
          e.preventDefault()
          goTo(0)
          break
        case 'End':
          e.preventDefault()
          goTo(total - 1, true)
          break
        case 'f':
        case 'F':
          if (document.fullscreenElement) document.exitFullscreen()
          else document.documentElement.requestFullscreen?.()
          break
        case 'n':
        case 'N':
          setNotesOpen((o) => !o)
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, goTo, total])

  // Dica de atalhos some após 6s
  useEffect(() => {
    const id = window.setTimeout(() => setHintVisible(false), 6000)
    return () => window.clearTimeout(id)
  }, [])

  // Cursor some após 2,5s parado
  useEffect(() => {
    let id = 0
    const wake = () => {
      setCursorHidden(false)
      window.clearTimeout(id)
      id = window.setTimeout(() => setCursorHidden(true), 2500)
    }
    wake()
    window.addEventListener('mousemove', wake)
    return () => {
      window.removeEventListener('mousemove', wake)
      window.clearTimeout(id)
    }
  }, [])

  // Clique: 25% da esquerda volta, o resto avança
  const onClick = (e: MouseEvent) => {
    if (notesRef.current?.contains(e.target as Node)) return
    if (e.clientX < window.innerWidth * 0.25) prev()
    else next()
  }

  const slide = slides[pos.index]
  const onDark = slide.surface !== 'light'
  const progress = total > 1 ? pos.index / (total - 1) : 1

  return (
    <div className={cn('fixed inset-0 select-none', cursorHidden && !notesOpen && 'cursor-none')} onClick={onClick}>
      <Stage>
        <AnimatePresence>
          <motion.div
            key={slide.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={SLIDE_TRANSITION}
          >
            <StepContext.Provider value={{ step: pos.step }}>
              <slide.Component />
            </StepContext.Provider>
          </motion.div>
        </AnimatePresence>

        <div className={cn('absolute inset-x-0 bottom-0 h-1', onDark ? 'bg-on-dark/10' : 'bg-border')} aria-hidden>
          <motion.div
            className={cn('h-full origin-left', onDark ? 'bg-accent-on-dark' : 'bg-accent')}
            initial={false}
            animate={{ scaleX: progress }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </div>
        <p
          className={cn('absolute right-8 bottom-8 font-mono text-tag font-semibold tabular-nums', COUNTER_COLOR[slide.surface])}
          aria-live="polite"
        >
          {pad(pos.index + 1)} / {pad(total)}
        </p>
      </Stage>

      <p
        className={cn(
          'pointer-events-none fixed bottom-3 left-4 text-[13px] transition-opacity duration-1000',
          onDark ? 'text-on-dark/70' : 'text-text-muted',
          hintVisible ? 'opacity-100' : 'opacity-0',
        )}
      >
        {DECK.hint}
      </p>

      {notesOpen && (
        <div
          ref={notesRef}
          className="fixed inset-x-0 bottom-0 max-h-[38vh] cursor-auto overflow-auto border-t-[3px] border-accent bg-text/95 px-7 pt-4 pb-10 text-on-dark backdrop-blur-md select-text"
        >
          <p className="mb-2 font-mono text-[12px] font-semibold tracking-[0.08em] text-accent-on-dark uppercase">
            Notas · {pad(pos.index + 1)}/{pad(total)} · clique {pos.step}/{slide.steps}
          </p>
          <p className="text-[18px] leading-normal whitespace-pre-wrap">{NOTES[slide.id] ?? ''}</p>
        </div>
      )}

      <span className="sr-only">{DECK.title}</span>
    </div>
  )
}
