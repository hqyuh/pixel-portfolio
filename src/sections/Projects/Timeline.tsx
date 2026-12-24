import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import RocketArt from '../../components/Rockets/RocketArt'
import type { Project } from '../../types'
import Card from './Card'

// Projects on a timeline: a rocket flies down the rail as you scroll
export default function Timeline({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })
  const top = useTransform(progress, (v) => `${v * 100}%`)
  return (
    <div ref={ref} className="relative max-w-[1180px] mx-auto pl-[88px] pr-5 mb-[90px] tablet:px-3.5">
      <div className="absolute left-10 top-8 bottom-8 w-0 tablet:hidden" aria-hidden="true">
        <div className="absolute inset-y-0 -left-px border-l-2 border-dashed border-berry/35" />
        <motion.div
          className="absolute top-0 bottom-0 -left-0.5 w-1 rounded-full bg-berry origin-top"
          style={{ scaleY: progress }}
        />
        <motion.div className="absolute -left-[17px] -mt-8 w-[34px]" style={{ top }}>
          <div className="rotate-180">
            <RocketArt kind="classic" c="var(--berry)" boost />
          </div>
        </motion.div>
      </div>
      <ol className="grid gap-10 tablet:gap-6">
        {projects.map((p, i) => (
          <li key={`${p.name}-${i}`} className="relative">
            <motion.span
              className="absolute -left-[57px] top-10 w-[18px] h-[18px] rounded-full bg-bg border-4 border-berry tablet:hidden"
              aria-hidden="true"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 300, damping: 14 }}
            />
            <Card p={p} i={i} />
          </li>
        ))}
      </ol>
    </div>
  )
}
