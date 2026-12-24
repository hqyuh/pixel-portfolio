import { motion } from 'motion/react'
import { glyphs } from './glyphs'
import Ink from './Ink'
import { rise } from './rise'

export default function Letter({ c, i }: { c: string; i: number }) {
  return (
    <g {...rise(i)}>
      <motion.g
        className="cursor-pointer [-webkit-tap-highlight-color:transparent]"
        style={{ originY: 1 }}
        whileHover={{ scaleY: 0.86, scaleX: 1.03 }}
        whileTap={{ scaleY: 0.6 }}
        transition={{ type: 'spring', stiffness: 380, damping: 10 }}
      >
        <Ink d={glyphs[c].d} f="var(--letter)" />
      </motion.g>
    </g>
  )
}
