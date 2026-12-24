import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { type ReactNode, useRef } from 'react'

// Marquee: speed and direction follow the scroll
export default function Marquee({ children }: { children: ReactNode }) {
  const vel = useSpring(useVelocity(useScroll().scrollY), { damping: 50, stiffness: 400 })
  const pos = useMotionValue(0),
    dir = useRef(-1)
  const x = useTransform(pos, (v) => `${(((v % 25) + 25) % 25) - 25}%`)
  const calm = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const seen = useInView(box)
  useAnimationFrame((_, dt) => {
    if (calm || !seen) return
    const v = vel.get()
    if (Math.abs(v) > 50) dir.current = v > 0 ? -1 : 1
    pos.set(pos.get() + (dir.current * (1.3 + Math.abs(v) / 300) * Math.min(dt, 50)) / 1000)
  })
  return (
    <div ref={box} aria-hidden="true">
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="font-black font-stretch-[125%] text-[clamp(70px,10.5vw,180px)] leading-[1.35] tracking-[-0.02em] whitespace-nowrap"
          >
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
