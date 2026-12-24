import { motion } from 'motion/react'
import RocketArt from '../../components/Rockets/RocketArt'
import type { Project } from '../../types'
import { toneFor } from './styles'

const KINDS = ['chubby', 'classic', 'slim'] as const

// circus-awning edge under the header: a row of half circles in the header colour
function Scallops() {
  return (
    <div
      className="absolute inset-x-0 top-full h-[18px] -mt-px bg-inherit [mask:radial-gradient(18px_17px_at_50%_0,#000_97%,#0000)_0_0/36px_18px_repeat-x]"
      aria-hidden="true"
    />
  )
}

export default function CardHeader({ p, i }: { p: Project; i: number }) {
  const tone = toneFor(p.tone, i)
  return (
    <header className={`relative z-[1] ${tone.head}`}>
      <div className="relative overflow-clip px-10 pt-8 pb-7 phone:px-5 phone:pt-6">
        <span
          className="absolute -right-2 -bottom-[0.22em] font-black font-stretch-[125%] text-[clamp(90px,17vw,230px)] leading-none opacity-[0.13] select-none"
          aria-hidden="true"
        >
          {p.code}
        </span>
        {['left-[58%] top-6', 'left-[70%] top-[62%]', 'left-[86%] top-10', 'left-[48%] top-[70%]'].map((at) => (
          <i
            key={at}
            className={`absolute w-2 h-2 bg-current opacity-50 animate-twinkle [clip-path:polygon(50%_0,62%_38%,100%_50%,62%_62%,50%_100%,38%_62%,0_50%,38%_38%)] ${at}`}
            aria-hidden="true"
          />
        ))}
        <motion.div
          className="absolute right-10 top-5 w-16 rotate-[32deg] phone:w-10 phone:right-4"
          aria-hidden="true"
          initial={{ x: -90, y: 120, opacity: 0 }}
          whileInView={{ x: 0, y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60, damping: 13, delay: 0.25 }}
        >
          <RocketArt kind={KINDS[i % 3]} c={tone.rocket} />
        </motion.div>

        <div className="relative max-w-[760px] pr-24 phone:pr-12">
          <p className="flex flex-wrap items-center gap-2 text-[14px] font-bold">
            <span className="rounded-full bg-[#fbf6e8] text-[#1d2b33] px-3 py-1">{p.period}</span>
            <span className="rounded-full border-2 border-current/60 px-3 py-0.5">{p.role}</span>
            {p.period.includes('Present') && (
              <span className="flex items-center gap-1.5">
                <i className="w-2.5 h-2.5 rounded-full bg-[#ffdf94] animate-twinkle" aria-hidden="true" />
                Now
              </span>
            )}
          </p>
          <h3 className="mt-3 wrap-break-word font-black font-stretch-[125%] text-[clamp(28px,3.6vw,52px)] leading-[1.12] tracking-[-0.02em]">
            {p.name.replace('/', '/\u200b')}
          </h3>
        </div>
        {p.metric && (
          <p className="relative mt-4 inline-flex items-center gap-3 rounded-xl bg-[#fbf6e8] text-[#1d2b33] px-4 py-2 -rotate-1">
            <b className="font-black font-stretch-[125%] text-[34px] leading-none">{p.metric.value}</b>
            <span className="text-[14px] font-bold leading-[1.25] max-w-[14ch]">{p.metric.label}</span>
          </p>
        )}
      </div>
      <Scallops />
    </header>
  )
}
