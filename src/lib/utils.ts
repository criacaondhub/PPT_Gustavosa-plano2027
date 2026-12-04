import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// O tailwind-merge precisa conhecer os tokens customizados do @theme,
// senão trata `text-h2` e `text-text` como conflito e descarta um deles.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'h1', 'h2', 'h2-sm', 'h3', 'lead', 'body', 'body-sm', 'label', 'tag', 'caption'],
      spacing: ['stage-x', 'stage-x-wide', 'stage-y', 'heading', 'grid', 'grid-dense', 'card', 'card-dense', 'source'],
      radius: ['card', 'card-inner', 'pill'],
      container: ['stage', 'stage-wide'],
      shadow: ['card', 'card-dark', 'glow-accent', 'glow-no', 'btn-accent', 'btn-cta', 'hairline'],
      ease: ['premium'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
