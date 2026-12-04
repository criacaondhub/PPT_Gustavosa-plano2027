import { useSurface, type Surface } from './context'

/** Classes por superfície: um único lugar para cor de título, corpo, cards etc. */
export const PALETTE: Record<
  Surface,
  {
    title: string
    body: string
    muted: string
    accent: string
    bold: string
    border: string
    divider: string
    track: string
    card: string
    cardFocus: string
    cardAlert: string
    tagCalm: string
    inner: string
    iconBadge: string
    ring: string
  }
> = {
  light: {
    title: 'text-text',
    body: 'text-text-body',
    muted: 'text-text-muted',
    accent: 'text-accent',
    bold: 'text-text',
    border: 'border-border',
    divider: 'bg-border',
    track: 'bg-border',
    card: 'border border-border bg-surface-soft shadow-card',
    cardFocus: 'border border-accent bg-background shadow-glow-accent',
    cardAlert: 'border border-no bg-no-soft',
    tagCalm: 'bg-surface text-text',
    inner: 'bg-surface',
    iconBadge: 'bg-accent-soft text-accent',
    ring: 'ring-accent',
  },
  dark: {
    title: 'text-on-dark',
    body: 'text-on-dark/70',
    muted: 'text-on-dark/50',
    accent: 'text-accent-on-dark',
    bold: 'text-on-dark',
    border: 'border-on-dark/15',
    divider: 'bg-on-dark/15',
    track: 'bg-on-dark/10',
    card: 'border border-on-dark/15 bg-surface-dark shadow-card-dark',
    cardFocus: 'border border-accent-on-dark/70 bg-surface-dark shadow-glow-accent',
    cardAlert: 'border border-no bg-no/15',
    tagCalm: 'bg-on-dark/10 text-on-dark',
    inner: 'bg-on-dark/5',
    iconBadge: 'bg-on-dark/10 text-accent-on-dark',
    ring: 'ring-accent-on-dark',
  },
  accent: {
    title: 'text-on-dark',
    body: 'text-on-dark/85',
    muted: 'text-on-dark/70',
    accent: 'text-on-dark',
    bold: 'text-on-dark',
    border: 'border-on-dark/25',
    divider: 'bg-on-dark/25',
    track: 'bg-on-dark/20',
    card: 'border border-on-dark/20 bg-on-dark/10',
    cardFocus: 'border border-on-dark bg-on-dark/15',
    cardAlert: 'border border-on-dark bg-no/30',
    tagCalm: 'bg-on-dark/15 text-on-dark',
    inner: 'bg-on-dark/10',
    iconBadge: 'bg-on-dark/15 text-on-dark',
    ring: 'ring-on-dark',
  },
}

export const usePalette = () => PALETTE[useSurface()]
