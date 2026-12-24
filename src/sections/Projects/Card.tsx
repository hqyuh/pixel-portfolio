import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import type { Project } from '../../types'
import CardHeader from './CardHeader'
import Highlight from './Highlight'
import { toneFor } from './styles'
import TechStack from './TechStack'

function Label({ children }: { children: ReactNode }) {
  return (
    <h4 className="flex items-center gap-3 text-[13px] font-black font-stretch-[115%] tracking-[0.08em] uppercase text-(--k)">
      {children}
      <span className="flex-1 border-t-2 border-dashed border-current/30" />
    </h4>
  )
}

export default function Card({ p, i }: { p: Project; i: number }) {
  return (
    <motion.article
      className={`relative rounded-[28px] overflow-clip bg-paper-grain bg-[#fdf9ee] text-[#33383a] shadow-[0_24px_50px_-28px_#1c394780] night:bg-[#26303a] night:text-[#f0ead8] night:shadow-[0_24px_50px_-28px_#000] phone:rounded-[20px] ${toneFor(p.tone, i).accent}`}
      initial={{ y: 70 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <CardHeader p={p} i={i} />
      <div className="grid gap-7 px-10 pt-11 pb-8 phone:px-5 phone:pt-9 phone:pb-6">
        <div className="grid gap-2">
          <Label>Description</Label>
          <p className="text-[21px] leading-[1.4] phone:text-[18px]">{p.description}</p>
        </div>
        <div className="grid gap-3">
          <Label>Tech Stack</Label>
          <TechStack label="FE" items={p.fe} />
          <TechStack label="BE" items={p.be} />
        </div>
        <div className="grid gap-3">
          <Label>Responsibilities</Label>
          <ol className="grid grid-cols-2 gap-3 tablet:grid-cols-1">
            {p.responsibilities.map((t, k) => (
              <li
                key={t}
                className="flex gap-3 rounded-2xl bg-(--k)/7 p-4 transition-colors duration-200 hover:bg-(--k)/14 night:bg-(--k)/10"
              >
                <span
                  className="shrink-0 font-black font-stretch-[125%] text-[22px] leading-[1.2] text-(--k)"
                  aria-hidden="true"
                >
                  {String(k + 1).padStart(2, '0')}
                </span>
                <p className="text-[16.5px] leading-[1.45]">
                  <Highlight text={t} words={p.keywords} />
                </p>
              </li>
            ))}
          </ol>
        </div>
        <p className="justify-self-start rounded-full border-2 border-(--k)/40 px-4 py-1 text-[14px]">
          <b className="text-(--k)">Work Process:</b> {p.process}
        </p>
      </div>
    </motion.article>
  )
}
