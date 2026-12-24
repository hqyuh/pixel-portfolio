import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { me } from '../../content'
import { COAST } from './coast'

export default function Footer() {
  const foot = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: foot, offset: ['start end', 'end end'] })
  const draw = useSpring(scrollYProgress, { stiffness: 50, damping: 20 })
  return (
    <footer ref={foot} className="pt-[34px] px-7 pb-[26px]">
      <svg className="w-full overflow-visible" viewBox="0 0 1200 160" aria-hidden="true">
        <motion.path
          d={COAST}
          fill="none"
          stroke="var(--berry)"
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          style={{ pathLength: draw }}
        />
      </svg>
      <p className="text-[15px] mt-[22px]">{me.name}. Built with React, animated with Motion.</p>
    </footer>
  )
}
