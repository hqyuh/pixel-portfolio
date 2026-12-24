import { motion, useAnimationControls, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import type { RocketSpec } from '../../types'
import RocketArt from './RocketArt'
import Smoke from './Smoke'

export default function FlyingRocket({ x, y, size, c, line, kind, tilt, t, depth }: RocketSpec) {
  const ctl = useAnimationControls()
  const busy = useRef(false)
  const [boost, setBoost] = useState(false)
  const [hover, setHover] = useState(false)
  const { scrollY } = useScroll()
  const lift = useSpring(
    useTransform(scrollY, (v) => -v * depth * 2),
    { stiffness: 60, damping: 20 },
  )
  // On tap: shake, launch along the nose, then come back from below
  const launch = async () => {
    if (busy.current) return
    busy.current = true
    setBoost(true)
    await ctl.start({ x: [0, -4, 4, -4, 4, 0], y: 8, transition: { duration: 0.45 } })
    await ctl.start({ y: -1400, transition: { duration: 0.9, ease: [0.5, 0, 0.9, 0.4] } })
    ctl.set({ y: 420, opacity: 0 })
    setBoost(false)
    await ctl.start({ y: 0, opacity: 1, transition: { duration: 1.8, ease: [0.2, 0.7, 0.2, 1] } })
    busy.current = false
  }
  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%`, width: size, y: lift, opacity: line ? 0.8 : 0.95 }}
    >
      <motion.div
        animate={{ x: [0, 10, -6, 0], y: [0, -14, 8, 0], rotate: [-4, 4, -2, -4] }}
        transition={{ duration: t, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          className="pointer-events-auto cursor-pointer touch-pan-y"
          drag
          dragSnapToOrigin
          dragElastic={0.7}
          onTap={launch}
          tabIndex={-1}
          onHoverStart={() => setHover(true)}
          onHoverEnd={() => setHover(false)}
          whileHover={{ scale: 1.08 }}
        >
          <div style={{ rotate: `${tilt}deg` }}>
            <motion.div animate={ctl}>
              {boost && <Smoke />}
              <RocketArt kind={kind} c={c} line={line} boost={boost || hover} />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
