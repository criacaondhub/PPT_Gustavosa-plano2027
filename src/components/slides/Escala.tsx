import { motion } from 'framer-motion'
import {
  TbAlertTriangle,
  TbArrowNarrowRight,
  TbBrain,
  TbBrandInstagram,
  TbBuildingCommunity,
  TbChartDots3,
  TbChartLine,
  TbFileSpreadsheet,
  TbGenderFemale,
  TbHeartbeat,
  TbInfoCircle,
  TbHeartHandshake,
  TbLock,
  TbMessageCircle,
  TbMicroscope,
  TbMovie,
  TbMusic,
  TbRepeat,
  TbShieldCheck,
  TbSparkles,
  TbSpeakerphone,
  TbStethoscope,
  TbToolsKitchen2,
  TbUsersGroup,
  TbWritingSign,
} from 'react-icons/tb'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/motion'
import {
  AGENDA,
  ALCANCE,
  ALMOCO,
  DIFICIL,
  ECOSSISTEMA,
  ERROS,
  ESCALA,
  HORA,
  HORA_SALA,
  INFLUENCIADORES,
  MATEMATICA,
  METODO,
  PARCERIA_INFLUENCIADOR,
  PARCERIA_MEDICOS,
  PONTE,
  PONTO_COM,
  RECORDE,
  RESGATAR,
} from '@/config/content'
import { DarkBackdrop } from '@/components/ui/Backdrops'
import { ArrowBubble, Callout, Card, CardBody, CardTitle, IconBadge, NumberBadge, SideNote, Tag } from '@/components/ui/Card'
import { Counter } from '@/components/ui/Counter'
import { Eyebrow, SlideHeader } from '@/components/ui/Heading'
import { PhotoSeal } from '@/components/ui/Media'
import { Reveal, Step } from '@/components/ui/Reveal'
import { Slide } from '@/components/ui/Slide'
import { RichText, toParts, WordReveal } from '@/components/ui/Text'
import { CalcTable, ChapterSlide, QuoteSlide, type CalcItem } from './patterns'

/* 15 · Capítulo 02 --------------------------------------------------- */
export const Escala = () => <ChapterSlide {...ESCALA} />

/* 16 · “Médico que não é ponto com é ponto fora.” ------------------- */
export const PontoCom = () => <QuoteSlide surface="accent" quote={PONTO_COM.quote} lead={PONTO_COM.lead} />

/* 17 · Meu método ---------------------------------------------------- */
const METODO_ICONS = [TbSpeakerphone, TbSparkles, TbHeartHandshake, TbBuildingCommunity]

export function Metodo() {
  const { title, steps } = METODO
  return (
    <Slide surface="light">
      <PhotoSeal />
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-4">
        {steps.map((s, i) => (
          <div key={s.title} className="contents">
            {i > 0 && (
              <Reveal d={i} base={0.55} className="self-center">
                <ArrowBubble />
              </Reveal>
            )}
            <Reveal d={i} base={0.5} className="flex">
              <Card dense className="flex-1 gap-6">
                <div className="flex items-center justify-between">
                  <NumberBadge n={i + 1} active />
                  <IconBadge icon={METODO_ICONS[i]} />
                </div>
                <CardTitle className="mt-6 text-h2-sm">{s.title}</CardTitle>
                <CardBody text={s.body} className="mt-auto border-t border-border pt-5" />
              </Card>
            </Reveal>
          </div>
        ))}
      </div>
    </Slide>
  )
}

/* 18 · O poder de resgatar uma vida --------------------------------- */
const RESGATAR_ICONS = [TbHeartbeat, TbToolsKitchen2]

export function Resgatar() {
  const { title, moments } = RESGATAR
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="bottom-right" />}>
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-[1fr_auto_1fr] items-stretch gap-6">
        {moments.map((m, i) => {
          const card = (
            <Card variant={i === 1 ? 'focus' : 'default'} className="h-full gap-8">
              <div className="flex items-center gap-4">
                <NumberBadge n={i + 1} active />
                <IconBadge icon={RESGATAR_ICONS[i]} />
              </div>
              <p className="text-h3 font-medium text-on-dark/80">
                <RichText text={m.text} />
              </p>
            </Card>
          )
          return (
            <div key={m.text} className="contents">
              {i > 0 && (
                <Step at={1} className="self-center">
                  <ArrowBubble strong />
                </Step>
              )}
              {i === 0 ? (
                <Reveal base={0.6} className="flex">
                  {card}
                </Reveal>
              ) : (
                <Step at={1} className="flex">
                  {card}
                </Step>
              )}
            </div>
          )
        })}
      </div>
    </Slide>
  )
}

/* 19 · O almoço de quarta-feira ------------------------------------- */
export function Almoco() {
  const { eyebrow, lines } = ALMOCO
  return (
    <Slide surface="accent">
      <div className="my-auto">
        <Reveal base={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <div className="mt-14 flex items-start gap-16">
          {lines.map((l, i) => (
            <div key={l.value} className="contents">
              {i > 0 && (
                <Reveal base={0.9} className="mt-[72px]">
                  <span className="grid size-24 place-items-center rounded-pill border-2 border-on-dark/40 text-on-dark">
                    <TbArrowNarrowRight className="size-12" aria-hidden />
                  </span>
                </Reveal>
              )}
              <Reveal d={i * 3} base={0.3} className="flex-1">
                <p className="text-[260px] leading-[0.9] font-semibold tracking-[-0.05em] text-on-dark">
                  <Counter value={l.value} delay={0.4 + i * 0.5} duration={1.2} />
                </p>
                <p className="mt-6 text-h2-sm font-semibold text-on-dark/85">{l.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}

/* 20 · Paciente, amigo, ponte --------------------------------------- */
const PONTE_ICONS = [TbHeartHandshake, TbStethoscope, TbLock, TbMessageCircle]

export function Ponte() {
  const { title, rules } = PONTE
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-2 gap-grid">
        {rules.map((r, i) => (
          <Reveal key={r} d={i} base={0.5} className="flex">
            <Card className="flex-1 flex-row items-center gap-8">
              <IconBadge icon={PONTE_ICONS[i]} className="size-20" iconClassName="size-10" />
              <p className="text-h3 font-medium text-text-body">
                <RichText text={r} />
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Slide>
  )
}

/* 21 · Influenciadores ---------------------------------------------- */
function Equalizer() {
  const bars = [0.45, 0.8, 0.6, 1, 0.7, 0.9, 0.5, 0.75, 0.4, 0.85, 0.65, 0.55]
  return (
    <div className="absolute top-1/2 right-0 flex h-[300px] -translate-y-1/2 items-end gap-3" aria-hidden>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-4 origin-bottom rounded-pill bg-accent-on-dark/30"
          style={{ height: `${h * 100}%` }}
          initial={{ scaleY: 0.1 }}
          animate={{ scaleY: [0.25, 1, 0.45, 0.85, 0.25] }}
          transition={{ duration: 2.4 + (i % 4) * 0.35, ease: 'easeInOut', repeat: Infinity, delay: i * 0.08 }}
        />
      ))}
    </div>
  )
}

export function Influenciadores() {
  const { eyebrow, title, path, genres, lead } = INFLUENCIADORES
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="top-right" />}>
      <Equalizer />
      <div className="my-auto max-w-[1040px]">
        <Reveal base={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <WordReveal parts={toParts(title)} className="mt-8 text-h1 text-on-dark" highlightClassName="text-accent-on-dark" underline delay={0.2} />
        <Reveal base={1.1} className="mt-14 flex items-center gap-5">
          <p className="mr-3 text-h3 text-on-dark/70">{path}</p>
          {genres.map((g) => (
            <span
              key={g}
              className="flex items-center gap-3 rounded-pill border border-accent-on-dark/50 bg-on-dark/5 px-7 py-3 text-h3 font-semibold text-on-dark"
            >
              <TbMusic className="size-7 text-accent-on-dark" aria-hidden />
              {g}
            </span>
          ))}
        </Reveal>
        <Reveal base={1.4} className="mt-12">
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

/* 22 · A conta do alcance ------------------------------------------- */
export function Alcance() {
  const { eyebrow, value, of, share, text, disclaimer } = ALCANCE
  return (
    <Slide surface="light">
      <div className="my-auto">
        <Reveal base={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal base={0.3} className="mt-10">
          <p className="text-display font-semibold whitespace-nowrap text-text">
            <span className="text-accent">
              <Counter value={value} delay={0.4} />
            </span>{' '}
            {of}
          </p>
        </Reveal>
        <Reveal base={0.8} className="mt-16">
          <div className="relative h-14 overflow-hidden rounded-pill bg-surface shadow-hairline" aria-hidden>
            <motion.span
              className="absolute inset-y-0 left-0 w-[3px] bg-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.4, 1] }}
              transition={{ duration: 1.6, ease: EASE, delay: 1.2 }}
            />
            <span className="absolute inset-y-0 right-6 grid place-items-center font-mono text-tag font-semibold text-text-muted uppercase">
              9 milhões
            </span>
          </div>
          <div className="mt-4 flex items-center gap-3 font-mono text-tag font-semibold text-accent uppercase">
            <span className="h-4 w-[3px] bg-accent" aria-hidden />
            {value} = {share}
          </div>
        </Reveal>
        <Reveal base={1.2} className="mt-14">
          <p className="text-h2-sm font-semibold text-text">
            <RichText text={text} />
          </p>
          <p className="mt-5 flex items-center gap-3 text-body text-text-muted">
            <TbInfoCircle className="size-7 shrink-0" aria-hidden />
            {disclaimer}
          </p>
        </Reveal>
      </div>
    </Slide>
  )
}

/* 23 · Como eu começo a parceria ------------------------------------ */
const PARCERIA_ICONS = [TbBrandInstagram, TbMessageCircle, TbHeartHandshake, TbChartLine]

export function ParceriaInfluenciador() {
  const { title, steps, compliance } = PARCERIA_INFLUENCIADOR
  return (
    <Slide surface="light">
      <PhotoSeal />
      <SlideHeader title={title} />
      <div className="my-auto flex flex-col gap-grid">
        <div className="grid grid-cols-2 gap-x-grid gap-y-5">
          {steps.map((s, i) => (
            <Reveal key={s} d={i} base={0.5} className="flex">
              <Card dense className="flex-1 flex-row items-center gap-6">
                <NumberBadge n={i + 1} active />
                <IconBadge icon={PARCERIA_ICONS[i]} />
                <p className="text-body text-text-body">
                  <RichText text={s} />
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal base={1.2}>
          <div className="flex items-center gap-6 rounded-card bg-accent-soft px-10 py-6">
            <TbShieldCheck className="size-10 shrink-0 text-accent" aria-hidden />
            <p className="text-h3 font-semibold text-text">{compliance}</p>
          </div>
        </Reveal>
      </div>
    </Slide>
  )
}

/* 24 · Sua sala vazia custa dinheiro -------------------------------- */
export function HoraSala() {
  const { title, name, formula, exampleLabel, example } = HORA_SALA
  return (
    <Slide surface="light">
      <PhotoSeal />
      <SlideHeader title={title} />
      <div className="my-auto flex flex-col gap-grid">
        <Reveal base={0.5}>
          <Card className="flex-row items-center gap-12">
            <p className="text-h2 font-semibold whitespace-nowrap text-accent">{name}</p>
            <p className="text-h2 font-light text-text-muted" aria-hidden>
              =
            </p>
            <div className="flex flex-col items-center text-center">
              <p className="text-h3 font-semibold text-text">{formula.left}</p>
              <span className="my-4 h-1 w-full rounded-pill bg-accent" aria-hidden />
              <p className="text-h3 font-semibold text-text">{formula.right}</p>
            </div>
            <span className="sr-only">
              {formula.left} {formula.op} {formula.right}
            </span>
          </Card>
        </Reveal>
        <Step at={1}>
          <Card variant="focus" className="gap-6">
            <Tag variant="calm">{exampleLabel}</Tag>
            <div className="flex items-end gap-10">
              {(example as CalcItem[]).map((item, i) =>
                'op' in item ? (
                  <p key={i} className="pb-10 text-h2 font-light text-text-muted" aria-hidden>
                    {item.op}
                  </p>
                ) : (
                  <div key={i} className="flex flex-col gap-2">
                    <p className={cn('font-semibold whitespace-nowrap', item.emphasis ? 'text-h1 text-accent' : 'text-h2 text-text')}>
                      <Counter value={item.value} duration={1} />
                    </p>
                    <p className="text-body-sm text-text-body">{item.label}</p>
                  </div>
                ),
              )}
            </div>
          </Card>
        </Step>
      </div>
    </Slide>
  )
}

/* 25 · Parceria com médicos ----------------------------------------- */
const MEDICOS_ICONS = [TbMovie, TbFileSpreadsheet, TbWritingSign]

export function ParceriaMedicos() {
  const { title, items, split } = PARCERIA_MEDICOS
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="bottom-right" />}>
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-[1.15fr_1fr] items-stretch gap-grid">
        <Reveal base={0.5} className="flex">
          <Card variant="focus" className="flex-1 justify-between gap-10">
            <Tag>{split.tag}</Tag>
            <div className="grid grid-cols-2 divide-x divide-on-dark/15">
              {[split.left, split.right].map((s, i) => (
                <div key={s.label} className={i === 0 ? 'pr-10' : 'pl-10'}>
                  <p className={cn('text-h1 font-semibold', i === 0 ? 'text-on-dark' : 'text-accent-on-dark')}>
                    <Counter value={s.value} delay={0.7 + i * 0.2} />
                  </p>
                  <p className="mt-3 text-body text-on-dark/70">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="flex h-3 overflow-hidden rounded-pill" aria-hidden>
              <motion.span
                className="h-full bg-on-dark/80"
                initial={{ width: 0 }}
                animate={{ width: '50%' }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.8 }}
              />
              <motion.span
                className="h-full bg-accent-on-dark"
                initial={{ width: 0 }}
                animate={{ width: '50%' }}
                transition={{ duration: 1.2, ease: EASE, delay: 1 }}
              />
            </div>
          </Card>
        </Reveal>
        <div className="flex flex-col gap-5">
          {items.map((it, i) => (
            <Reveal key={it.title} d={i} base={0.7} className="flex flex-1">
              <Card dense className="flex-1 flex-row items-center gap-6">
                <IconBadge icon={MEDICOS_ICONS[i]} />
                <div>
                  <CardTitle>{it.title}</CardTitle>
                  <CardBody text={it.body} className="text-body-sm" />
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Slide>
  )
}

/* 26 · Ecossistema: interconsulta de verdade ------------------------ */
const ECO_ICONS = [TbBrain, TbGenderFemale, TbMicroscope]

export function Ecossistema() {
  const { eyebrow, title, specialties, rule } = ECOSSISTEMA
  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />
      <div className="my-auto grid grid-cols-3 gap-grid">
        {specialties.map((s, i) => (
          <Reveal key={s.title} d={i} base={0.5} className="flex">
            <Card className="flex-1 gap-6">
              <IconBadge icon={ECO_ICONS[i]} className="size-20" iconClassName="size-10" />
              <CardTitle className="mt-4 text-h2-sm">{s.title}</CardTitle>
              <CardBody text={s.body} className="mt-auto border-t border-border pt-5" />
            </Card>
          </Reveal>
        ))}
      </div>
      <Reveal base={1.1}>
        <Callout text={rule} className="text-h3" />
      </Reveal>
    </Slide>
  )
}

/* 27 · É difícil? Muito. -------------------------------------------- */
export function Dificil() {
  const { first, second, lead } = DIFICIL
  return (
    <Slide surface="dark" backdrop={<DarkBackdrop anchor="center" grid="strong" />}>
      <div className="my-auto">
        <WordReveal parts={[{ text: first }]} className="text-display text-on-dark" delay={0.2} />
        <Step at={1} className="mt-4">
          <p className="text-display font-semibold tracking-[-0.04em] text-accent-on-dark uppercase">{second}</p>
        </Step>
        <Step at={2} className="mt-16 max-w-[1240px]">
          <SideNote>
            {lead.split('\n').map((line) => (
              <p key={line}>
                <RichText text={line} />
              </p>
            ))}
          </SideNote>
        </Step>
      </div>
    </Slide>
  )
}

/* 28 · “Agenda sempre lotada é sinal de preço errado.” ------------- */
export const Agenda = () => <QuoteSlide surface="accent" quote={AGENDA.quote} lead={AGENDA.lead} />

/* 29 · A matemática do crescimento ---------------------------------- */
export function Matematica() {
  const { title, row, disclaimer } = MATEMATICA
  const result = row[row.length - 1]
  const factors = row.slice(0, -2) as CalcItem[]
  const equals = row[row.length - 2]
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto">
        <Reveal base={0.4}>
          <CalcTable rows={[factors, [{ op: '=', at: equals.at }, result as CalcItem]]} />
        </Reveal>
        <Reveal base={0.9} className="mt-8">
          <p className="text-body text-text-muted">
            <RichText text={disclaimer} />
          </p>
        </Reveal>
      </div>
    </Slide>
  )
}

/* 30 · Dependa menos da sua hora ------------------------------------ */
const HORA_ICONS = [TbRepeat, TbUsersGroup, TbChartDots3]

export function Hora() {
  const { title, items } = HORA
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-3 gap-grid">
        {items.map((it, i) => (
          <Reveal key={it.title} d={i} base={0.5} className="flex">
            <Card className="flex-1 gap-6">
              <div className="flex items-center justify-between">
                <Tag variant={i === 0 ? 'accent' : 'calm'}>{it.title}</Tag>
                <IconBadge icon={HORA_ICONS[i]} />
              </div>
              <CardBody text={it.body} className="mt-6 text-h3 leading-snug" />
            </Card>
          </Reveal>
        ))}
      </div>
    </Slide>
  )
}

/* 31 · Meu recorde --------------------------------------------------- */
export function Recorde() {
  const { eyebrow, revenue, margin, note } = RECORDE
  return (
    <Slide surface="dark" wide backdrop={<DarkBackdrop anchor="bottom-right" />}>
      <div className="my-auto">
        <Reveal base={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <div className="mt-12 flex items-end divide-x divide-on-dark/15">
          <Reveal base={0.3} className="pr-16">
            <p className="text-display font-semibold whitespace-nowrap text-accent-on-dark">
              <Counter value={revenue.value} delay={0.4} duration={1.6} />
            </p>
            <p className="mt-4 text-h2-sm font-semibold text-on-dark/85">{revenue.text}</p>
          </Reveal>
          <Reveal base={0.6} className="pl-16">
            <p className="text-h1 font-semibold whitespace-nowrap text-on-dark">
              <Counter value={margin.from} delay={0.8} /> <span className="text-on-dark/50">a</span>{' '}
              <Counter value={margin.to} delay={0.9} />
            </p>
            <p className="mt-4 text-h2-sm font-semibold text-on-dark/85">{margin.text}</p>
          </Reveal>
        </div>
        <Reveal base={1.3} className="mt-20 max-w-[1240px]">
          <SideNote>
            <p>
              <RichText text={note} />
            </p>
          </SideNote>
        </Reveal>
      </div>
    </Slide>
  )
}

/* 32 · Erros que eu não repetiria ----------------------------------- */
export function Erros() {
  const { title, cards } = ERROS
  return (
    <Slide surface="light">
      <SlideHeader title={title} />
      <div className="my-auto grid grid-cols-2 gap-grid">
        {cards.map((c, i) => (
          <Reveal key={c.title} d={i} base={0.5} className="flex">
            <Card variant="alert" className="flex-1 gap-6">
              <div className="flex items-center justify-between">
                <Tag variant="no">{c.tag}</Tag>
                <span className="grid size-16 place-items-center rounded-card-inner bg-no/10 text-no" aria-hidden>
                  <TbAlertTriangle className="size-8" />
                </span>
              </div>
              <CardTitle className="mt-4 text-h2">{c.title}</CardTitle>
              <CardBody text={c.body} />
            </Card>
          </Reveal>
        ))}
      </div>
    </Slide>
  )
}

