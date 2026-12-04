import { motion } from 'framer-motion'
import {
  TbCalculator,
  TbCheck,
  TbCircleCheck,
  TbCompass,
  TbKey,
  TbPlaneDeparture,
  TbRepeat,
  TbSpeakerphone,
  TbUsers,
  TbWallet,
} from 'react-icons/tb'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/motion'
import { useStep } from '@/components/deck/context'
import {
  ALEM,
  ATRAVESSA,
  CAOS,
  CLUB,
  CONCORRENCIA,
  ESCREVA,
  FINAL,
  IMPOSTOS,
  NOVENTA_DIAS,
  OUVIMOS,
  PARA_QUEM,
  PESSOA_FISICA,
  SOZINHO,
} from '@/config/content'
import { DarkBackdrop } from '@/components/ui/Backdrops'
import { Card, CardBody, CardTitle, IconBadge, IconList, NumberBadge, Tag } from '@/components/ui/Card'
import { Bar, Counter } from '@/components/ui/Counter'
import { Eyebrow, SlideHeader, Source } from '@/components/ui/Heading'
import { LogoReveal } from '@/components/ui/LogoReveal'
import { Avatar, BleedPhoto, PhotoSeal } from '@/components/ui/Media'
import { Reveal, Step } from '@/components/ui/Reveal'
import { Slide } from '@/components/ui/Slide'
import { RichText, toParts, WordReveal } from '@/components/ui/Text'
import { ChapterSlide, StatementSlide } from './patterns'

/* 33 · Capítulo 03 --------------------------------------------------- */
export const Caos = () => <ChapterSlide {...CAOS} />

/* 34 · O que ouvimos hoje ------------------------------------------- */
export function Ouvimos() {
  const { title, speakers } = OUVIMOS
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-4 gap-grid">
        {speakers.map((s, i) => (
          <Reveal key={s.name} d={i} base={0.5} className="flex">
            <Card dense className="flex-1 items-start gap-6">
              <Avatar src={s.photo} initials={s.initials} alt={s.name} size={120} />
              <p className="mt-2 font-mono text-tag leading-snug font-semibold text-accent uppercase">{s.topic}</p>
              <CardTitle className="mt-auto">{s.name}</CardTitle>
            </Card>
          </Reveal>
        ))}
      </div>
    </Slide>
  )
}

/* 35 · Mais concorrência -------------------------------------------- */
export function Concorrencia() {
  const { eyebrow, value, text, statement, source } = CONCORRENCIA
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="top-right" />}>
      <div className="my-auto">
        <Reveal base={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal base={0.3} className="mt-10">
          <p className="text-[200px] leading-none font-semibold tracking-[-0.045em] whitespace-nowrap text-accent-on-dark">
            <Counter value={value} delay={0.4} duration={1.6} />
          </p>
        </Reveal>
        <Reveal base={0.7} className="mt-6 text-h3 text-on-dark/70">
          <p>{text}</p>
        </Reveal>
        <div className="mt-16 border-t border-on-dark/15 pt-12">
          <WordReveal parts={toParts(statement)} className="text-h2 text-on-dark" highlightClassName="text-accent-on-dark" underline delay={1.1} />
        </div>
      </div>
      <Source text={source} />
    </Slide>
  )
}

/* 36 · Impostos mudam em 2027 --------------------------------------- */
export function Impostos() {
  const { title, highlight, items, alert, source } = IMPOSTOS
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto flex flex-col gap-grid">
        <div className="grid grid-cols-[1fr_1.15fr] items-stretch gap-grid">
          <Reveal base={0.5} className="flex">
            <Card variant="focus" className="flex-1 gap-6">
              <p className="text-display font-semibold text-accent">
                <Counter value={highlight.value} delay={0.6} />
              </p>
              <Bar pct={60} delay={0.6} />
              <p className="text-body text-text-body">
                <RichText text={highlight.text} />
              </p>
            </Card>
          </Reveal>
          <Reveal base={0.7} className="flex">
            <Card className="flex-1 justify-center">
              <IconList items={items} icon={TbCircleCheck} className="gap-7 [&_li]:text-h3 [&_li]:leading-snug" />
            </Card>
          </Reveal>
        </div>
        <Reveal base={1}>
          <div className="flex items-center gap-6 rounded-card border border-no bg-no-soft px-10 py-6">
            <TbCalculator className="size-10 shrink-0 text-no" aria-hidden />
            <p className="text-h3 text-text">
              <RichText text={alert} />
            </p>
          </div>
        </Reveal>
      </div>
      <Source text={source} />
    </Slide>
  )
}

/* 37 · E na pessoa física, já desde 2026 ---------------------------- */
export function PessoaFisica() {
  const { title, cards, source } = PESSOA_FISICA
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="bottom-right" />}>
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-2 gap-grid">
        {cards.map((c, i) => (
          <Reveal key={c.tag} d={i} base={0.5} className="flex">
            <Card className="flex-1 gap-6">
              <Tag variant="calm">{c.tag}</Tag>
              <p className="mt-2 text-h1 font-semibold whitespace-nowrap text-accent-on-dark">
                <Counter value={c.value} delay={0.6 + i * 0.15} />
              </p>
              <CardBody text={c.body} className="border-t border-on-dark/15 pt-5" />
            </Card>
          </Reveal>
        ))}
      </div>
      <Source text={source} />
    </Slide>
  )
}

/* 38 · Como o médico empreendedor atravessa 2027 -------------------- */
const PILAR_ICONS = [TbSpeakerphone, TbUsers, TbRepeat, TbWallet]

export function Atravessa() {
  const { title, pillars } = ATRAVESSA
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-4 gap-grid">
        {pillars.map((pl, i) => (
          <Reveal key={pl.title} d={i} base={0.5} className="flex">
            <Card className="flex-1 gap-6">
              <div className="flex items-center justify-between">
                <NumberBadge n={i + 1} active />
                <IconBadge icon={PILAR_ICONS[i]} />
              </div>
              <CardTitle className="mt-6">{pl.title}</CardTitle>
              <CardBody text={pl.body} className="mt-auto border-t border-border pt-5" />
            </Card>
          </Reveal>
        ))}
      </div>
    </Slide>
  )
}

/* 39 · Escreva agora ------------------------------------------------- */
export function Escreva() {
  const { step } = useStep()
  const { eyebrow, title, questions } = ESCREVA
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="top-right" />}>
      <PhotoSeal />
      <div className="my-auto">
        <SlideHeader eyebrow={eyebrow} title={title} />
        <div className="mt-heading flex flex-col gap-5">
          {questions.map((q, i) => (
            <Step key={q} at={i + 1}>
              <div
                className={cn(
                  'flex items-baseline gap-8 border-b border-dashed border-on-dark/20 pb-5 transition-opacity duration-500',
                  step > i + 1 ? 'opacity-60' : 'opacity-100',
                )}
              >
                <span className="w-16 shrink-0 font-mono text-h3 font-semibold text-accent-on-dark tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-h2-sm font-medium text-on-dark">
                  <RichText text={q} />
                </p>
              </div>
            </Step>
          ))}
        </div>
      </div>
    </Slide>
  )
}

/* 40 · Seus próximos 90 dias ---------------------------------------- */
export function NoventaDias() {
  const { title, phases } = NOVENTA_DIAS
  return (
    <Slide surface="light">
      <PhotoSeal />
      <SlideHeader title={title} />
      <div className="my-auto">
        <div className="grid grid-cols-3 gap-grid" aria-hidden>
          {phases.map((ph, i) => (
            <div key={ph.label} className="relative h-3 overflow-hidden rounded-pill bg-border">
              <motion.span
                className="absolute inset-y-0 left-0 rounded-pill bg-(image:--gradient-accent-btn)"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.6 + i * 0.5 }}
              />
            </div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-3 gap-grid">
          {phases.map((ph, i) => (
            <Reveal key={ph.label} d={i * 3} base={0.6} className="flex">
              <Card className="flex-1 gap-5">
                <Tag variant={i === 0 ? 'accent' : 'calm'}>{ph.label}</Tag>
                <CardTitle className="mt-4 text-h2-sm">{ph.title}</CardTitle>
                <CardBody text={ph.body} />
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Slide>
  )
}

/* 41 · Sozinho dá. Mas custa mais. ---------------------------------- */
export const Sozinho = () => <StatementSlide line1={SOZINHO.line1} line2={SOZINHO.line2} lead={SOZINHO.lead} />

/* 42 · Self-Med Club ------------------------------------------------- */
export function Club() {
  const { title, lead, photo } = CLUB
  return (
    <Slide
      surface="dark"
      backdrop={<DarkBackdrop anchor="bottom-left" />}
      bleed={<BleedPhoto src={photo.src} alt={photo.alt} side="right" width={760} position="60% center" className="saturate-[0.9]" />}
    >
      <div className="my-auto max-w-[980px]">
        <WordReveal
          parts={toParts(title)}
          className="text-display font-semibold text-on-dark"
          highlightClassName="text-accent-on-dark"
          underline
          delay={0.2}
        />
        <Reveal base={1.2} className="mt-14">
          <p className="text-h3 leading-snug font-medium text-on-dark/75">
            <RichText text={lead} />
          </p>
        </Reveal>
      </div>
    </Slide>
  )
}

/* 43 · Além da sala de aula ----------------------------------------- */
const ALEM_ICONS = [TbCompass, TbKey, TbPlaneDeparture]

export function Alem() {
  const { title, cards } = ALEM
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-3 gap-grid">
        {cards.map((c, i) => {
          const focus = 'focus' in c && c.focus
          return (
            <Reveal key={c.title} d={i} base={0.5} className="flex">
              <Card variant={focus ? 'focus' : 'default'} className="flex-1 gap-6">
                <IconBadge icon={ALEM_ICONS[i]} className="size-20" iconClassName="size-10" />
                <CardTitle className="mt-4 text-[44px] leading-[1.15] tracking-[-0.03em]">{c.title}</CardTitle>
                <CardBody text={c.body} className="mt-auto border-t border-border pt-5" />
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Slide>
  )
}

/* 44 · Para quem é --------------------------------------------------- */
export function ParaQuem() {
  const { title, items } = PARA_QUEM
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto flex flex-col gap-5">
        {items.map((it, i) => (
          <Reveal key={it} d={i} base={0.5}>
            <Card dense className="flex-row items-center gap-8 px-10">
              <span className="grid size-16 shrink-0 place-items-center rounded-pill bg-(image:--gradient-cta) text-on-dark shadow-btn-cta" aria-hidden>
                <TbCheck className="size-8" />
              </span>
              <p className="text-h3 font-medium text-text-body">
                <RichText text={it} />
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Slide>
  )
}

/* 45 · Encerramento -------------------------------------------------- */
/** Cores do logo no fundo escuro, como na capa da proposta: o azul original vira branco */
const CLUB_SYMBOL_COLORS = { 'cls-1': 'var(--color-club-ivory)' }
const CLUB_WORDMARK_COLORS = { 'cls-1': 'var(--color-on-dark)', 'cls-2': 'var(--color-club-ivory)' }

export function Final() {
  const { title, question, speaker, logo, club } = FINAL
  return (
    <Slide surface="dark" wide backdrop={<DarkBackdrop anchor="bottom-right" />}>
      <div className="my-auto grid grid-cols-[1fr_auto] items-center gap-20">
        <div>
          <WordReveal parts={toParts(title)} className="text-h2 font-semibold text-on-dark" highlightClassName="text-accent-on-dark" delay={0.3} gap={0.05} />
          <Reveal base={1.6} className="mt-14">
            <p className="text-h1 font-semibold whitespace-nowrap text-accent-on-dark">{question}</p>
          </Reveal>
        </div>
        <div className="flex w-[400px] flex-col items-center gap-12">
          <LogoReveal
            src={club.symbol.src}
            viewBox={club.symbol.viewBox}
            label={club.symbol.alt}
            colors={CLUB_SYMBOL_COLORS}
            delay={0.6}
            className="w-[210px]"
          />
          <LogoReveal
            src={club.wordmark.src}
            viewBox={club.wordmark.viewBox}
            label={club.wordmark.alt}
            colors={CLUB_WORDMARK_COLORS}
            delay={1.5}
            strokeWidth={2}
            className="w-full"
          />
        </div>
      </div>
      <Reveal base={2} className="flex items-center gap-6 border-t border-on-dark/15 pt-8">
        <Avatar src={speaker.avatar} alt={speaker.name} size={64} />
        <div>
          <p className="text-body font-semibold text-on-dark">{speaker.name}</p>
          <p className="text-body-sm text-on-dark/60">{speaker.role}</p>
        </div>
        <img src={logo.src} alt={logo.alt} width={170} height={72} className="ml-auto h-[72px] w-auto" />
      </Reveal>
    </Slide>
  )
}
