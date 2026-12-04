import type { ComponentType } from 'react'
import type { Surface } from '@/components/deck/context'
import * as A from '@/components/slides/Abertura'
import * as E from '@/components/slides/Escala'
import * as Y from '@/components/slides/Ano2027'

export type SlideDef = {
  /** Chave das notas do apresentador (NOTES em content.ts) */
  id: string
  /** Superfície: define cor da barra de progresso e do contador */
  surface: Surface
  /** Quantos cliques de revelação o slide tem antes de avançar */
  steps: number
  Component: ComponentType
}

/** Ordem dos slides — espelha as 45 páginas do PDF */
export const SLIDES: SlideDef[] = [
  // 01 · Abertura
  { id: 'cover', surface: 'dark', steps: 0, Component: A.Cover },
  { id: 'lembra', surface: 'dark', steps: 1, Component: A.Lembra },
  { id: 'ninguem', surface: 'light', steps: 1, Component: A.Ninguem },
  { id: 'quiz-1', surface: 'dark', steps: 0, Component: A.Quiz1 },
  { id: 'resposta-1', surface: 'light', steps: 0, Component: A.Resposta1 },
  { id: 'uber', surface: 'dark', steps: 0, Component: A.Uber },
  { id: 'funil', surface: 'light', steps: 0, Component: A.Funil },
  { id: 'quiz-2', surface: 'dark', steps: 0, Component: A.Quiz2 },
  { id: 'resposta-2', surface: 'light', steps: 0, Component: A.Resposta2 },
  { id: 'quiz-3', surface: 'dark', steps: 0, Component: A.Quiz3 },
  { id: 'resposta-3', surface: 'light', steps: 0, Component: A.Resposta3 },
  { id: 'historia', surface: 'dark', steps: 0, Component: A.Historia },
  { id: 'dilema', surface: 'light', steps: 0, Component: A.Dilema },
  { id: 'vida', surface: 'accent', steps: 0, Component: A.Vida },
  // 02 · Escala
  { id: 'escala', surface: 'dark', steps: 0, Component: E.Escala },
  { id: 'ponto-com', surface: 'accent', steps: 0, Component: E.PontoCom },
  { id: 'metodo', surface: 'light', steps: 0, Component: E.Metodo },
  { id: 'resgatar', surface: 'dark', steps: 1, Component: E.Resgatar },
  { id: 'almoco', surface: 'accent', steps: 0, Component: E.Almoco },
  { id: 'ponte', surface: 'light', steps: 0, Component: E.Ponte },
  { id: 'influenciadores', surface: 'dark', steps: 0, Component: E.Influenciadores },
  { id: 'alcance', surface: 'light', steps: 0, Component: E.Alcance },
  { id: 'parceria-influenciador', surface: 'light', steps: 0, Component: E.ParceriaInfluenciador },
  { id: 'hora-sala', surface: 'light', steps: 1, Component: E.HoraSala },
  { id: 'parceria-medicos', surface: 'dark', steps: 0, Component: E.ParceriaMedicos },
  { id: 'ecossistema', surface: 'light', steps: 0, Component: E.Ecossistema },
  { id: 'dificil', surface: 'dark', steps: 2, Component: E.Dificil },
  { id: 'agenda', surface: 'accent', steps: 0, Component: E.Agenda },
  { id: 'matematica', surface: 'light', steps: 3, Component: E.Matematica },
  { id: 'hora', surface: 'light', steps: 0, Component: E.Hora },
  { id: 'recorde', surface: 'dark', steps: 0, Component: E.Recorde },
  { id: 'erros', surface: 'light', steps: 0, Component: E.Erros },
  // 03 · 2027
  { id: 'caos', surface: 'dark', steps: 0, Component: Y.Caos },
  { id: 'ouvimos', surface: 'light', steps: 0, Component: Y.Ouvimos },
  { id: 'concorrencia', surface: 'dark', steps: 0, Component: Y.Concorrencia },
  { id: 'impostos', surface: 'light', steps: 0, Component: Y.Impostos },
  { id: 'pessoa-fisica', surface: 'dark', steps: 0, Component: Y.PessoaFisica },
  { id: 'atravessa', surface: 'light', steps: 0, Component: Y.Atravessa },
  { id: 'escreva', surface: 'dark', steps: 4, Component: Y.Escreva },
  { id: 'noventa-dias', surface: 'light', steps: 0, Component: Y.NoventaDias },
  { id: 'sozinho', surface: 'light', steps: 0, Component: Y.Sozinho },
  { id: 'club', surface: 'dark', steps: 0, Component: Y.Club },
  { id: 'alem', surface: 'light', steps: 0, Component: Y.Alem },
  { id: 'para-quem', surface: 'light', steps: 0, Component: Y.ParaQuem },
  { id: 'final', surface: 'dark', steps: 0, Component: Y.Final },
]
