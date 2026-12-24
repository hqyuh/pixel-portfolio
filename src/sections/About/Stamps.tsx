import { motion } from 'motion/react'
import { stamps } from '../../content'
import type { StampTone } from '../../types'

const TONES: Record<StampTone, string> = {
  berry: 'text-white [--c:var(--berry)]',
  orange: 'text-[#1d2b33] [--c:#e07b1c]',
  sea: 'text-[#14222b] [--c:#5b9a98]',
  brick: 'text-[#0f0a09] [--c:#d9534a]',
}

// Stat stamps: drag them and they snap back
export default function Stamps() {
  return (
    <motion.ul
      className="grid grid-cols-4 gap-[22px] my-14 tablet:grid-cols-2 phone:gap-3 phone:my-10"
      initial="off"
      whileInView="on"
      viewport={{ once: true, amount: 0.4 }}
    >
      {stamps.map((s, i) => (
        <motion.li
          key={s.big}
          className="cursor-grab touch-pan-y [filter:drop-shadow(0_8px_10px_#0003)]"
          drag
          dragSnapToOrigin
          dragElastic={0.6}
          whileHover={{ rotate: 0, y: -6 }}
          whileDrag={{ scale: 1.06, zIndex: 3 }}
          variants={{
            off: { y: 60, rotate: 0 },
            on: {
              y: 0,
              rotate: [-2.5, 2, -1.5, 2.5][i],
              transition: { type: 'spring', stiffness: 130, damping: 13, delay: i * 0.09 },
            },
          }}
        >
          <div
            className={`h-full min-h-[158px] pt-[26px] px-[26px] pb-6 flex flex-col gap-2.5 bg-(--c) stamp-edge phone:py-[22px] phone:px-[18px] ${TONES[s.tone]}`}
          >
            <b className="font-black font-stretch-[125%] text-[42px] leading-none phone:text-[34px]">{s.big}</b>
            <span className="font-bold text-[16.5px] leading-[1.3]">{s.text}</span>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  )
}
