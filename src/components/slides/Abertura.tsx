import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { TbArrowNarrowRight, TbClock, TbCoin, TbHeartHandshake, TbMoodHeart } from 'react-icons/tb'
import { cn } from '@/lib/utils'
import { fadeUp } from '@/lib/motion'
import { useVisible } from '@/components/deck/context'
import { usePalette } from '@/components/deck/palette'
import {
  COVER,
  DILEMA,
  FUNIL,
  HISTORIA,
  LEMBRA,
  NINGUEM,
  QUIZ_1,
  QUIZ_2,
  QUIZ_3,
  RESPOSTA_1,
  RESPOSTA_2,
  RESPOSTA_3,
  UBER,
  VIDA,
} from '@/config/content'
import { DarkBackdrop } from '@/components/ui/Backdrops'
import { ArrowBubble, Card, CardTitle, IconBadge, SideNote, Tag } from '@/components/ui/Card'
import { Bar, Counter } from '@/components/ui/Counter'
import { Eyebrow, SlideHeader, Source } from '@/components/ui/Heading'
import { BleedPhoto } from '@/components/ui/Media'
import { Reveal, Step } from '@/components/ui/Reveal'
import { Slide } from '@/components/ui/Slide'
import { RichText, toParts, WordReveal } from '@/components/ui/Text'
import { QuizSlide, QuoteSlide, StatementSlide } from './patterns'

/* 01 · Capa ---------------------------------------------------------- */
export function Cover() {
  const { logo, label, title, speaker } = COVER
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="bottom-right" />}>
      <motion.div className="flex items-center gap-8" {...fadeUp(0.1)}>
        <img src={logo.src} alt={logo.alt} width={170} height={72} className="h-[72px] w-auto" />
        <span className="h-12 w-px bg-on-dark/20" aria-hidden />
        <p className="text-label font-semibold text-on-dark/60 uppercase">{label}</p>
      </motion.div>
      <div className="flex-1" />
      <WordReveal
        as="h1"
        parts={toParts(title)}
        className="text-h1 text-on-dark"
        highlightClassName="text-accent-on-dark"
        underline
        delay={0.35}
      />
      <div className="flex-1" />
      <motion.div className="flex items-center gap-6 border-t border-on-dark/15 pt-8" {...fadeUp(1.6)}>
        <img
          src={speaker.avatar}
          alt={speaker.name}
          width={64}
          height={64}
          className="size-16 rounded-pill object-cover ring-2 ring-accent-on-dark ring-offset-4 ring-offset-text"
        />
        <div>
          <p className="text-body font-semibold text-on-dark">{speaker.name}</p>
          <p className="text-body-sm text-on-dark/60">{speaker.role}</p>
        </div>
      </motion.div>
    </Slide>
  )
}

/* 02 · Lembra por que você quis ser médico? -------------------------- */
function Countdown({ seconds }: { seconds: number }) {
  const visible = useVisible()
  const reduced = useReducedMotion()
  const [left, setLeft] = useState(seconds)

  useEffect(() => {
    if (!visible) {
      setLeft(seconds)
      return
    }
    const start = performance.now()
    const id = window.setInterval(() => {
      const remaining = Math.max(0, seconds - Math.floor((performance.now() - start) / 1000))
      setLeft(remaining)
      if (remaining === 0) window.clearInterval(id)
    }, 200)
    return () => window.clearInterval(id)
  }, [visible, seconds])

  const r = 120
  const c = 2 * Math.PI * r
  return (
    <div className="relative size-[300px]" role="timer" aria-label={`${left} segundos`}>
      <svg viewBox="0 0 300 300" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="150" cy="150" r={r} fill="none" stroke="currentColor" strokeWidth="10" className="text-on-dark/10" />
        <motion.circle
          cx="150"
          cy="150"
          r={r}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          className="stroke-accent-on-dark"
          strokeDasharray={c}
          initial={false}
          animate={{ strokeDashoffset: visible ? c : 0 }}
          transition={visible && !reduced ? { duration: seconds, ease: 'linear' } : { duration: 0 }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <p className="font-mono text-h1 font-semibold text-on-dark tabular-nums">{String(left).padStart(2, '0')}</p>
          <p className="font-mono text-tag font-semibold text-on-dark/50 uppercase">segundos</p>
        </div>
      </div>
    </div>
  )
}

export function Lembra() {
  const { eyebrow, title, instruction, seconds } = LEMBRA
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="center" grid="strong" />}>
      <div className="my-auto flex items-center justify-between gap-16">
        <div>
          <Reveal base={0.1}>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <WordReveal parts={toParts(title)} className="mt-8 text-h1 text-on-dark" highlightClassName="text-accent-on-dark" underline delay={0.2} />
          <Step at={1} className="mt-14">
            <SideNote className="text-h3 font-medium text-on-dark">
              <p>{instruction}</p>
            </SideNote>
          </Step>
        </div>
        <Step at={1} className="shrink-0">
          <Countdown seconds={seconds} />
        </Step>
      </div>
    </Slide>
  )
}

/* 03 · O que ninguém nos contou -------------------------------------- */
export function Ninguem() {
  const { eyebrow, line1, line2 } = NINGUEM
  return <StatementSlide eyebrow={eyebrow} line1={line1} line2={line2} uppercase={false} stepped />
}

/* 04, 08, 10 · Quizzes ---------------------------------------------- */
export const Quiz1 = () => <QuizSlide data={QUIZ_1} />
export const Quiz2 = () => <QuizSlide data={QUIZ_2} />
export const Quiz3 = () => <QuizSlide data={QUIZ_3} />

/* Comparativo com barras (usado nas respostas) ----------------------- */
function CompareCard({
  label,
  rows,
  className,
  children,
}: {
  label: string
  rows: { label: string; value: string; pct: number }[]
  className?: string
  children?: ReactNode
}) {
  const p = usePalette()
  return (
    <Card className={cn('gap-7', className)}>
      <p className={cn('font-mono text-tag font-semibold uppercase', p.muted)}>{label}</p>
      {rows.map((row, i) => (
        <div key={row.label} className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-6">
            <span className={cn('font-mono text-body-sm font-semibold', p.body)}>{row.label}</span>
            <span className={cn('text-h2-sm font-semibold', i === rows.length - 1 ? p.accent : p.title)}>
              <Counter value={row.value} delay={0.9 + i * 0.2} duration={1.2} />
            </span>
          </div>
          <Bar pct={row.pct} delay={0.9 + i * 0.2} />
        </div>
      ))}
      {children}
    </Card>
  )
}

/* 05 · Resposta: D (vagas) ------------------------------------------ */
export function Resposta1() {
  const { answer, value, label, compareLabel, compare, share, source } = RESPOSTA_1
  return (
    <Slide surface="light">
      <div className="my-auto grid grid-cols-[1.1fr_1fr] items-center gap-20">
        <div>
          <Reveal base={0.1}>
            <Tag>{answer}</Tag>
          </Reveal>
          <Reveal base={0.3} className="mt-10">
            <p className="text-[200px] leading-none font-semibold tracking-[-0.045em] text-accent">
              <Counter value={value} delay={0.4} duration={1.6} />
            </p>
          </Reveal>
          <Reveal base={0.6} className="mt-8 text-h3 text-text">
            <p>{label}</p>
          </Reveal>
        </div>
        <Reveal base={0.7} className="flex">
          <CompareCard label={compareLabel} rows={compare} className="flex-1">
            <div className="mt-2 flex flex-col gap-3 border-t border-border pt-7">
              <Bar pct={share.pct} delay={1.4} />
              <p className="text-body text-text-body">
                <RichText text={share.text} />
              </p>
            </div>
          </CompareCard>
        </Reveal>
      </div>
      <Source text={source} />
    </Slide>
  )
}

/* 06 · Médico: o novo Uber? ------------------------------------------ */
export function Uber() {
  const { title, from, to, source } = UBER
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="top-right" />}>
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-[1fr_auto_1fr] items-center gap-12">
        <Reveal base={0.5} className="flex flex-col gap-6">
          <p className="text-display font-semibold text-on-dark">
            <Counter value={from.value} delay={0.6} />
          </p>
          <Bar pct={from.pct} delay={0.6} />
          <p className="text-body text-on-dark/70">{from.label}</p>
        </Reveal>
        <Reveal base={0.8}>
          <ArrowBubble strong />
        </Reveal>
        <Reveal base={0.95} className="flex flex-col gap-6">
          <p className="text-display font-semibold whitespace-nowrap text-accent-on-dark">
            <Counter value={to.value} delay={1.05} />
          </p>
          <Bar pct={to.pct} delay={1.05} />
          <p className="text-body text-on-dark/70">{to.label}</p>
        </Reveal>
      </div>
      <Source text={source} />
    </Slide>
  )
}

/* 07 · O funil da residência ---------------------------------------- */
export function Funil() {
  const { title, stats, source } = FUNIL
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-[1fr_auto_1fr_1px_1fr] items-start gap-12">
        {stats.map((s, i) => (
          <div key={s.value} className="contents">
            {i === 1 && (
              <Reveal base={0.6} className="mt-8 self-start">
                <ArrowBubble />
              </Reveal>
            )}
            {i === 2 && <span className="h-full w-px bg-border" aria-hidden />}
            <Reveal d={i} base={0.5} className="flex flex-col gap-6">
              <p className={cn('text-h1 font-semibold', i === 1 ? 'text-accent' : 'text-text')}>
                <Counter value={s.value} delay={0.5 + i * 0.15} />
              </p>
              <Bar pct={s.pct} delay={0.5 + i * 0.15} />
              <p className="text-body text-balance text-text-body">{s.text}</p>
            </Reveal>
          </div>
        ))}
      </div>
      <Source text={source} />
    </Slide>
  )
}

/* 09 · Resposta: C (renda) ------------------------------------------ */
export function Resposta2() {
  const { answer, value, label, note, compareLabel, compare, source } = RESPOSTA_2
  return (
    <Slide surface="light">
      <div className="my-auto">
        <Reveal base={0.1}>
          <Tag>{answer}</Tag>
        </Reveal>
        <div className="mt-8 flex items-end gap-12">
          <Reveal base={0.3}>
            <p className="text-[168px] leading-none font-semibold tracking-[-0.045em] whitespace-nowrap text-accent">
              <Counter value={value} delay={0.4} duration={1.6} />
            </p>
          </Reveal>
          <Reveal base={0.6} className="pb-4 text-h3 text-text">
            <p>{label}</p>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-[1fr_1fr] items-center gap-grid">
          <Reveal base={0.9}>
            <SideNote>
              <p>
                <RichText text={note} />
              </p>
            </SideNote>
          </Reveal>
          <Reveal base={0.7} className="flex">
            <CompareCard label={compareLabel} rows={compare} className="flex-1" />
          </Reveal>
        </div>
      </div>
      <Source text={source} />
    </Slide>
  )
}

/* 11 · Resposta: D (saúde mental) ----------------------------------- */
export function Resposta3() {
  const { answer, stats, help, source } = RESPOSTA_3
  return (
    <Slide surface="light">
      <div className="my-auto">
        <Reveal base={0.1}>
          <Tag>{answer}</Tag>
        </Reveal>
        <div className="mt-14 grid grid-cols-4 gap-grid">
          {stats.map((s, i) => (
            <Reveal key={s.text} d={i} base={0.4} className="flex flex-col gap-6">
              <p className={cn('text-h1 font-semibold', s.focus ? 'text-accent' : 'text-text')}>
                <Counter value={s.value} delay={0.45 + i * 0.15} />
              </p>
              <Bar pct={Number.parseFloat(s.value.replace(',', '.'))} delay={0.45 + i * 0.15} />
              <p className={cn('text-body text-balance', s.focus ? 'font-semibold text-text' : 'text-text-body')}>{s.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal base={1.2} className="mt-16">
          <div className="flex items-center gap-6 rounded-card bg-accent-soft px-10 py-7">
            <TbMoodHeart className="size-10 shrink-0 text-accent" aria-hidden />
            <p className="text-h3 text-text">
              <RichText text={help} />
            </p>
          </div>
        </Reveal>
      </div>
      <Source text={source} />
    </Slide>
  )
}

/* 12 · De Caratinga a São Paulo ------------------------------------- */
export function Historia() {
  const { eyebrow, title, items, photo } = HISTORIA
  return (
    <Slide
      surface="dark"
      backdrop={<DarkBackdrop anchor="bottom-right" />}
      bleed={<BleedPhoto src={photo.src} alt={photo.alt} side="left" width={700} position="center 20%" />}
      className="pl-[520px]"
    >
      <div className="my-auto">
        <Reveal base={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <WordReveal parts={toParts(title)} className="mt-6 text-h2 text-on-dark" highlightClassName="text-accent-on-dark" delay={0.2} />
        <ol className="mt-heading flex flex-col">
          {items.map((item, i) => (
            <Reveal key={item} d={i} base={0.7} className="flex items-center gap-6 border-t border-on-dark/15 py-6 last:border-b">
              <span className="w-12 shrink-0 font-mono text-h3 font-semibold text-accent-on-dark tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-body text-on-dark/70">
                <RichText text={item} />
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Slide>
  )
}

/* 13 · “O mais difícil é sempre o que está na nossa frente.” -------- */
export const Dilema = () => <QuoteSlide surface="light" quote={DILEMA.quote} lead={DILEMA.lead} />

/* 14 · Qual vida você quer construir em 2027? ----------------------- */
const VIDA_ICONS = [TbCoin, TbClock, TbHeartHandshake]

export function Vida() {
  const { title, values } = VIDA
  return (
    <Slide surface="accent">
      <div className="my-auto">
        <WordReveal parts={toParts(title)} className="text-h1 text-on-dark/75" highlightClassName="text-on-dark" delay={0.15} />
        <div className="mt-20 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-6">
          {values.map((v, i) => (
            <div key={v} className="contents">
              {i > 0 && (
                <Reveal d={i} base={0.95} className="self-center">
                  <TbArrowNarrowRight className="size-10 text-on-dark/50" aria-hidden />
                </Reveal>
              )}
              <Reveal d={i} base={0.9} className="flex">
                <Card className="flex-1 gap-8">
                  <IconBadge icon={VIDA_ICONS[i]} />
                  <CardTitle className="text-h2-sm">{v}</CardTitle>
                </Card>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}

