import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/motion'
import type { Surface } from '@/components/deck/context'
import { useStep } from '@/components/deck/context'
import { PALETTE, usePalette } from '@/components/deck/palette'
import type { QuizData } from '@/config/content'
import { DarkBackdrop } from '@/components/ui/Backdrops'
import { Card, SideNote } from '@/components/ui/Card'
import { Counter } from '@/components/ui/Counter'
import { Eyebrow, SlideHeader } from '@/components/ui/Heading'
import { Reveal, Step } from '@/components/ui/Reveal'
import { Slide } from '@/components/ui/Slide'
import { RichText, toParts, WordReveal } from '@/components/ui/Text'

/* ------------------------------------------------------------------ */
/* Quiz: pergunta + 4 alternativas                                     */
/* ------------------------------------------------------------------ */

export function QuizSlide({ data }: { data: QuizData }) {
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="top-right" />}>
      <div className="my-auto">
        <SlideHeader eyebrow={data.eyebrow} title={data.title} narrow />
        <div className="mt-heading grid grid-cols-2 gap-grid">
          {data.options.map((o, i) => (
            <Reveal key={o.letter} d={i} base={0.8} className="flex">
              <Card dense className="flex-1 flex-row items-center gap-8">
                <span className="grid size-[88px] shrink-0 place-items-center rounded-card-inner bg-on-dark/10 font-mono text-h2-sm font-semibold text-accent-on-dark">
                  {o.letter}
                </span>
                <p className="text-h2-sm font-semibold text-on-dark">{o.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
/* Citação do Dr. Gustavo                                              */
/* ------------------------------------------------------------------ */

export function QuoteSlide({ surface, quote, lead }: { surface: Surface; quote: string; lead: string }) {
  const p = PALETTE[surface]
  const glyph = { light: 'text-accent', dark: 'text-accent-on-dark', accent: 'text-on-dark/40' }[surface]
  const words = quote.replace(/==|\n/g, ' ').trim().split(/\s+/).length
  return (
    <Slide surface={surface} backdrop={surface === 'dark' ? <DarkBackdrop anchor="bottom-left" /> : undefined}>
      <div className="my-auto">
        <motion.span
          className={cn('block h-[150px] font-[Georgia,serif] text-[300px] leading-[0.9]', glyph)}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
          aria-hidden
        >
          “
        </motion.span>
        <WordReveal
          as="blockquote"
          parts={toParts(quote)}
          className={cn('mt-6 text-h1 font-semibold', surface === 'accent' ? 'text-on-dark/70' : p.title)}
          highlightClassName={surface === 'accent' ? 'text-on-dark' : p.accent}
          underline={surface !== 'accent'}
          delay={0.25}
          gap={0.05}
          trailing={
            <span className="relative inline-block w-[92px] font-normal" aria-hidden>
              <motion.span
                className={cn('absolute top-[-104px] left-[14px] font-[Georgia,serif] text-[300px] leading-[0.9]', glyph)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.25 + words * 0.05 + 0.35 }}
              >
                ”
              </motion.span>
            </span>
          }
        />
        <Reveal base={1.4} className="mt-16 max-w-[1180px]">
          <SideNote>
            <p>
              <RichText text={lead} />
            </p>
          </SideNote>
        </Reveal>
      </div>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
/* Abertura de capítulo (02 · Escala / 03 · 2027)                      */
/* ------------------------------------------------------------------ */

export function ChapterSlide({ number, label, title, lead }: { number: string; label: string; title: string; lead: string }) {
  return (
    <Slide
      surface="dark"
      backdrop={<DarkBackdrop anchor="bottom-right" grid="strong" />}
      bleed={
        <motion.span
          className="pointer-events-none absolute top-1/2 right-[-40px] -translate-y-1/2 font-mono text-[640px] leading-none font-semibold tracking-[-0.06em] text-on-dark/[0.06]"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.1 }}
          aria-hidden
        >
          {number}
        </motion.span>
      }
    >
      <div className="my-auto">
        <Reveal base={0.1}>
          <Eyebrow>
            {number} · {label}
          </Eyebrow>
        </Reveal>
        <WordReveal
          parts={toParts(title)}
          className="mt-8 text-h1 text-on-dark"
          highlightClassName="text-accent-on-dark"
          underline
          delay={0.25}
        />
        <Reveal base={1.5} className="mt-10 text-lead text-on-dark/70">
          <p>{lead}</p>
        </Reveal>
      </div>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
/* Frase central: linha 1 + linha de impacto em caixa alta             */
/* ------------------------------------------------------------------ */

export function StatementSlide({
  eyebrow,
  line1,
  line2,
  lead,
  uppercase = true,
  stepped,
}: {
  eyebrow?: string
  line1: string
  line2: string
  lead?: string
  uppercase?: boolean
  stepped?: boolean
}) {
  const punch = (
    <p
      className={cn(
        'mt-4 font-semibold text-accent',
        uppercase ? 'text-display tracking-[-0.02em] uppercase' : 'text-h1 tracking-[-0.035em]',
      )}
    >
      <RichText text={line2} />
    </p>
  )
  return (
    <Slide surface="light">
      <div className="my-auto text-center">
        {eyebrow && (
          <Reveal base={0.1} className="mb-8">
            <Eyebrow centered>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <WordReveal parts={toParts(line1)} className="text-h2 text-text" delay={0.2} gap={0.05} />
        {stepped ? (
          <Step at={1}>{punch}</Step>
        ) : (
          <WordReveal
            as="p"
            parts={line2.split('\n').flatMap((text, i) => (i > 0 ? [{ br: true as const }, { text, highlight: true }] : [{ text, highlight: true }]))}
            className={cn(
              'mt-4 font-semibold',
              uppercase ? 'text-display tracking-[-0.02em] uppercase' : 'text-h1 tracking-[-0.035em]',
            )}
            highlightClassName="text-accent"
            delay={0.75}
          />
        )}
        {lead && (
          <Reveal base={1.6} className="mx-auto mt-12 max-w-[1240px] text-lead text-text-body">
            <p>
              <RichText text={lead} />
            </p>
          </Reveal>
        )}
      </div>
    </Slide>
  )
}

/* ------------------------------------------------------------------ */
/* Tabela de cálculo (linhas com operadores, última linha em destaque) */
/* ------------------------------------------------------------------ */

export type CalcItem = { value: string; label?: string; emphasis?: boolean; at?: number } | { op: string; at?: number }

function CalcCell({ item, big }: { item: CalcItem; big?: boolean }) {
  const p = usePalette()
  const content =
    'op' in item ? (
      <p className={cn('pb-10 text-h2 font-light', p.muted)} aria-hidden>
        {item.op}
      </p>
    ) : (
      <div className="flex flex-col gap-2">
        <p className={cn('font-semibold whitespace-nowrap', big ? 'text-h1' : 'text-h2', item.emphasis ? p.accent : p.title)}>
          <Counter value={item.value} duration={1} />
        </p>
        {item.label && <p className={cn('text-body-sm', p.body)}>{item.label}</p>}
      </div>
    )
  return item.at === undefined ? <div>{content}</div> : <Step at={item.at}>{content}</Step>
}

export function CalcTable({ rows, className }: { rows: CalcItem[][]; className?: string }) {
  const { step } = useStep()
  return (
    <div className={cn('overflow-hidden rounded-card border border-border bg-background shadow-card', className)}>
      {rows.map((row, i) => {
        const final = i === rows.length - 1 && rows.length > 1
        const first = row[0]
        const active = step >= (first.at ?? 0)
        return (
          <div key={i} className={cn('relative flex items-end gap-x-10 px-10 py-8', i > 0 && 'border-t border-border', final && 'bg-accent-soft')}>
            {final && <span className="absolute inset-y-0 left-0 w-1.5 bg-accent" aria-hidden />}
            <span
              className={cn(
                'grid size-12 shrink-0 place-items-center self-center rounded-pill border-2 font-mono text-tag font-semibold tabular-nums transition-colors duration-500',
                active ? (final ? 'border-accent bg-accent text-on-dark' : 'border-accent text-accent') : 'border-text/15 text-text-muted',
              )}
              aria-hidden
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            {row.map((item, j) => (
              <Fragment key={j}>
                <CalcCell item={item} big={final && 'value' in item} />
              </Fragment>
            ))}
          </div>
        )
      })}
    </div>
  )
}
