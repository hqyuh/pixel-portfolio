import { motion, useScroll, useSpring, useTransform } from 'motion/react'

// Sun (moon at night), ringed planet and shooting stars
export default function Celestial() {
  const { scrollY } = useScroll()
  const y = useSpring(
    useTransform(scrollY, (v) => v * 0.35),
    { stiffness: 70, damping: 20 },
  )
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <motion.svg
        className="absolute left-[53%] top-[9%] w-[clamp(64px,9vw,136px)] overflow-visible phone:left-[42%] phone:top-[26%]"
        viewBox="-70 -70 140 140"
        style={{ y }}
      >
        <circle r="64" className="fill-[#f9d58a] opacity-30 night:opacity-10" />
        <circle r="48" className="fill-[#f2a93b] night:fill-[#efe6cf]" />
        <g className="hidden night:block" fill="#d5cbb2">
          <circle cx="-16" cy="-12" r="10" />
          <circle cx="18" cy="8" r="7" />
          <circle cx="-6" cy="24" r="5" />
        </g>
        <circle r="48" fill="url(#speck-s)" />
      </motion.svg>
      <motion.svg
        className="absolute left-[92%] top-[8%] w-[clamp(52px,6vw,92px)] overflow-visible phone:hidden"
        viewBox="-60 -40 120 80"
        style={{ y }}
      >
        <circle r="28" fill="var(--sea)" />
        <path d="M-26 -10Q0 -2 26 -10M-27 8Q0 18 27 8" fill="none" stroke="var(--paper)" strokeWidth="4" opacity=".6" />
        <circle r="28" fill="url(#speck-s)" />
        <path
          d="M-27 4C-60 16 -54 28 -8 18S62 -14 52 -22Q46 -28 25 -13"
          fill="none"
          stroke="var(--berry)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </motion.svg>
      <i className="absolute left-[34%] top-[10%] hidden night:block w-28 h-px bg-linear-to-l from-[#f7dcae] to-transparent animate-shoot" />
      <i className="absolute left-[78%] top-[5%] hidden night:block w-20 h-px bg-linear-to-l from-[#f7dcae] to-transparent animate-shoot [animation-delay:3.5s]" />
    </div>
  )
}
