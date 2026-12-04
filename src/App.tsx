import { MotionConfig } from 'framer-motion'
import { Deck } from '@/components/deck/Deck'
import { SLIDES } from '@/slides'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Deck slides={SLIDES} />
    </MotionConfig>
  )
}
