import { useId } from 'react'
import { motion } from 'framer-motion'
import { TbCamera } from 'react-icons/tb'
import { cn } from '@/lib/utils'
import { EASE } from '@/lib/motion'
import { useSurface } from '@/components/deck/context'
import { usePalette } from '@/components/deck/palette'
import { PHOTO_SEAL } from '@/config/content'

/** Foto redonda (ou iniciais quando a foto ainda não chegou) */
export function Avatar({
  src,
  initials,
  alt,
  size = 88,
  className,
}: {
  src?: string
  initials?: string
  alt: string
  size?: number
  className?: string
}) {
  const p = usePalette()
  const base = cn('shrink-0 rounded-pill ring-[3px]', p.ring, className)
  if (src)
    return <img src={src} alt={alt} width={size} height={size} className={cn(base, 'object-cover object-[center_22%]')} style={{ width: size, height: size }} />
  return (
    <span
      role="img"
      aria-label={alt}
      className={cn(base, 'grid place-items-center bg-(image:--gradient-accent) font-semibold text-on-dark')}
      style={{ width: size, height: size, fontSize: size * 0.32 }}
    >
      {initials}
    </span>
  )
}

/**
 * Foto que encosta na borda do slide, com máscara em degradê.
 * `side` define o lado; o conteúdo do slide deve abrir espaço com padding.
 */
export function BleedPhoto({
  src,
  alt,
  side,
  width,
  position = 'center 20%',
  className,
}: {
  src: string
  alt: string
  side: 'left' | 'right'
  width: number
  position?: string
  className?: string
}) {
  const mask =
    side === 'left'
      ? 'linear-gradient(to right, #000 62%, transparent 100%), linear-gradient(to top, transparent 0%, #000 16%)'
      : 'linear-gradient(to left, #000 50%, transparent 100%), linear-gradient(to top, transparent 0%, #000 16%)'
  return (
    <motion.img
      src={src}
      alt={alt}
      className={cn('absolute inset-y-0 h-full object-cover', side === 'left' ? 'left-0' : 'right-0', className)}
      style={{
        width,
        objectPosition: position,
        maskImage: mask,
        WebkitMaskImage: mask,
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in',
      }}
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: EASE }}
    />
  )
}

const R = 78
const CIRCLE_PATH = `M100,100 m-${R},0 a${R},${R} 0 1,1 156,0 a${R},${R} 0 1,1 -156,0`

/** Selo giratório "Pode tirar foto" (canto superior direito) */
export function PhotoSeal() {
  const surface = useSurface()
  const id = `seal-${useId().replace(/:/g, '')}`
  const light = surface === 'light'
  const color = light ? 'text-accent' : 'text-accent-on-dark'
  const faint = light ? 'text-accent/30' : 'text-on-dark/25'
  const label = `${PHOTO_SEAL} • ${PHOTO_SEAL} • `

  return (
    <motion.div
      className={cn('absolute top-16 right-0 size-[200px]', color)}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
      role="img"
      aria-label={`${PHOTO_SEAL} deste slide`}
    >
      <svg viewBox="0 0 200 200" className={cn('absolute inset-0', faint)} aria-hidden>
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 16, ease: 'linear', repeat: Infinity }}
        aria-hidden
      >
        <defs>
          <path id={id} d={CIRCLE_PATH} />
        </defs>
        <text className="fill-current font-mono font-semibold uppercase" style={{ fontSize: 20 }}>
          <textPath href={`#${id}`} textLength={2 * Math.PI * R - 2} lengthAdjust="spacing">
            {label}
          </textPath>
        </text>
      </motion.svg>
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0"
        initial={{ rotate: 0 }}
        animate={{ rotate: -360 }}
        transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
        aria-hidden
      >
        <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 7" opacity="0.6" />
      </motion.svg>
      <span className="absolute inset-0 grid place-items-center" aria-hidden>
        <motion.span
          className="absolute size-[88px] rounded-pill bg-current"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.35, 0], scale: [0.5, 1.15, 1.35] }}
          transition={{ duration: 0.7, ease: 'easeOut', repeat: Infinity, repeatDelay: 2.5, delay: 1.4 }}
        />
        <motion.span
          className="relative"
          animate={{ scale: [1, 0.86, 1] }}
          transition={{ duration: 0.35, ease: 'easeOut', repeat: Infinity, repeatDelay: 2.85, delay: 1.4 }}
        >
          <TbCamera className="size-14" />
        </motion.span>
      </span>
    </motion.div>
  )
}
