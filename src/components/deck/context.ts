import { createContext, useContext } from 'react'

export type Surface = 'light' | 'dark' | 'accent'

/** Clique atual dentro do slide (revelações progressivas) */
export const StepContext = createContext({ step: 0 })
export const useStep = () => useContext(StepContext)

/** Superfície do slide: define a paleta dos componentes filhos */
export const SurfaceContext = createContext<Surface>('light')
export const useSurface = () => useContext(SurfaceContext)

/** Se o bloco está visível (usado por contadores e barras dentro de <Step>) */
export const VisibleContext = createContext(true)
export const useVisible = () => useContext(VisibleContext)
