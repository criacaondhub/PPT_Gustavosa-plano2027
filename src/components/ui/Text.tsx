import { Fragment, type ElementType, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/motion'
import { usePalette } from '@/components/deck/palette'

/* ------------------------------------------------------------------ */
/* Texto rico: **negrito**, ==destaque== e quebras de linha (\n)        */
/* ------------------------------------------------------------------ */

export function RichText({ text, highlightClassName }: { text: string; highlightClassName?: string }) {
  const p = usePalette()
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==|\n)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null
        if (part === '\n') return <br key={i} />
        if (part.startsWith('**'))
          return (
            <b key={i} className={cn('font-semibold', p.bold)}>
              {part.slice(2, -2)}
            </b>
          )
        if (part.startsWith('=='))
          return (
            <span key={i} className={highlightClassName ?? p.accent}>
              {part.slice(2, -2)}
            </span>
          )
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Título com revelação palavra a palavra                              */
/* ------------------------------------------------------------------ */

export type TitlePart = { text: string; highlight?: boolean } | { br: true }

/** Converte "linha 1\n==destaque==" em partes para <WordReveal> */
export function toParts(text: string): TitlePart[] {
  return text
    .split(/(==[^=]+==|\n)/g)
    .filter((s) => s !== '')
    .map((s) => (s === '\n' ? { br: true as const } : s.startsWith('==') ? { text: s.slice(2, -2), highlight: true } : { text: s }))
}

type Token = { space: true } | { word: string; index: number }

function tokenize(parts: TitlePart[]) {
  let index = 0
  const segments = parts.map((part) => {
    if ('br' in part) return part
    const tokens: Token[] = part.text
      .split(/(\s+)/)
      .filter((s) => s !== '')
      .map((s) => (/^\s+$/.test(s) ? { space: true as const } : { word: s, index: index++ }))
    return { highlight: part.highlight, tokens }
  })
  return { segments, totalWords: index }
}

export function WordReveal({
  parts,
  as = 'h2',
  className,
  highlightClassName,
  underline,
  delay = 0,
  gap = 0.06,
  trailing,
}: {
  parts: TitlePart[]
  as?: ElementType
  className?: string
  highlightClassName?: string
  underline?: boolean
  delay?: number
  gap?: number
  /** Elemento extra no fim do texto, na mesma linha (ex.: aspas de fechamento) */
  trailing?: ReactNode
}) {
  const { segments, totalWords } = tokenize(parts)
  const Tag = as

  const renderTokens = (tokens: Token[], key: string) =>
    tokens.map((t, i) =>
      'space' in t ? (
        ' '
      ) : (
        <span key={`${key}-${i}`} className="-mt-[0.08em] -mb-[0.16em] inline-block overflow-hidden pt-[0.08em] pb-[0.16em] align-top">
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + t.index * gap }}
          >
            {t.word}
          </motion.span>
        </span>
      ),
    )

  return (
    <Tag className={className}>
      {segments.map((seg, i) => {
        if ('br' in seg) return <br key={i} />
        if (!seg.highlight) return <Fragment key={i}>{renderTokens(seg.tokens, `s${i}`)}</Fragment>
        return (
          <span key={i} className={cn(highlightClassName, underline && 'relative inline-block whitespace-nowrap')}>
            {renderTokens(seg.tokens, `s${i}`)}
            {underline && (
              <motion.span
                aria-hidden
                className="absolute inset-x-0 -bottom-[0.06em] h-[0.07em] origin-left rounded-pill bg-(image:--gradient-accent-btn)"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, ease: EASE, delay: delay + totalWords * gap + 0.45 }}
              />
            )}
          </span>
        )
      })}
      {trailing}
    </Tag>
  )
}
