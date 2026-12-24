import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { type RefObject, useState } from 'react'
import { me } from '../content'
import useCopy from '../hooks/useCopy'
import type { Mode } from '../types'
import ThemeIcon from './ThemeIcon'

interface Props {
  mode: Mode
  toggle: () => void
  knob: RefObject<HTMLButtonElement | null>
}

export default function Header({ mode, toggle, knob }: Props) {
  const [done, copy] = useCopy(me.email)
  const { scrollY } = useScroll()
  const [s, set] = useState({ hide: false, top: true })
  useMotionValueEvent(scrollY, 'change', (y) => {
    const d = y - (scrollY.getPrevious() ?? y)
    set((o) => ({ top: y < 40, hide: y < 40 ? false : Math.abs(d) < 3 ? o.hide : d > 0 }))
  })
  return (
    <motion.header
      className={`fixed z-20 inset-x-0 top-0 flex justify-between items-center h-16 py-2.5 px-7 phone:py-1.5 phone:px-[18px] ${s.top ? '' : 'bg-bg bg-paper-grain'}`}
      animate={{ y: s.hide ? '-110%' : 0 }}
      transition={{ duration: 0.35, ease: [0.3, 0, 0.2, 1] }}
    >
      <a
        className="min-h-11 flex items-center transition-[color] duration-200 ease-[ease] font-black font-stretch-[115%] text-[17px]"
        href="#top"
      >
        {me.name}
      </a>
      <nav className="flex items-center gap-7 phone:gap-5">
        <a
          className="min-h-11 flex items-center transition-[color] duration-200 ease-[ease] hover:text-berry"
          href="#projects"
        >
          Projects
        </a>
        <a
          className="min-h-11 flex items-center transition-[color] duration-200 ease-[ease] hover:text-berry"
          href="#about"
        >
          About
        </a>
        <button
          className="min-h-11 flex items-center transition-[color] duration-200 ease-[ease] hover:text-berry phone:hidden"
          onClick={copy}
          aria-live="polite"
        >
          {done || me.email}
        </button>
        <motion.button
          className="w-11 h-11 grid place-items-center -mr-[11px] hover:text-berry"
          ref={knob}
          onClick={toggle}
          whileTap={{ scale: 0.8, rotate: -40 }}
          whileHover={{ rotate: 20 }}
          aria-label={mode === 'day' ? 'Switch to night mode' : 'Switch to day mode'}
        >
          <ThemeIcon mode={mode} />
        </motion.button>
      </nav>
    </motion.header>
  )
}
