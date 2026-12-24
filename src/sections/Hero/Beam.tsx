import { motion } from 'motion/react'
import { rise } from './rise'

// Lighthouse beam, drawn on the bottom layer so it never covers the letters
export default function Beam({ i, on }: { i: number; on: boolean }) {
  return (
    <g {...rise(i)}>
      <motion.g className="pointer-events-none invisible night:visible" animate={{ opacity: on ? 1 : 0 }}>
        {/* this group’s origin (0,0) sits on the lamp */}
        <g transform="translate(232 -898)">
          <motion.g animate={{ rotate: [-9, 9, -9] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
            {/* an invisible circle keeps the bounding box centred on the lamp, so the beam rotates around it */}
            <circle r="3300" fill="none" />
            <path d="M0 0 2768-602V398z" fill="url(#beam-r)" />
            <path d="M0 0-2932-552V418z" fill="url(#beam-l)" />
          </motion.g>
        </g>
      </motion.g>
    </g>
  )
}
