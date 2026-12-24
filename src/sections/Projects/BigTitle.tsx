import { type MotionValue, motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'

// Heading: letters rise one by one as you scroll
function Rise({ c, i, p }: { c: string; i: number; p: MotionValue<number> }) {
  const y = useTransform(p, [i * 0.07, 0.55 + i * 0.07], ['115%', '0%'])
  const rotate = useTransform(p, [i * 0.07, 0.55 + i * 0.07], [i % 2 ? 14 : -14, 0])
  return (
    <motion.span className="block" style={{ y, rotate }}>
      {c === ' ' ? '\u00a0' : c}
    </motion.span>
  )
}

export default function BigTitle({ text, id }: { text: string; id: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 1', 'start .45'] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 22 })
  return (
    <h2
      id={id}
      ref={ref}
      className="text-center text-berry font-black font-stretch-[125%] text-[clamp(74px,14.5vw,250px)] leading-[1.3] tracking-[-0.02em]"
      aria-label={text}
    >
      <span aria-hidden="true" className="inline-flex overflow-clip [overflow-clip-margin:4px] px-[0.06em]">
        {[...text].map((c, i) => (
          <Rise key={i} c={c} i={i} p={p} />
        ))}
      </span>
    </h2>
  )
}
