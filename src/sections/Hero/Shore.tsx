import { type MotionValue, motion, useScroll, useSpring, useTransform } from 'motion/react'

const useParallax = (scrollY: MotionValue<number>, k: number) =>
  useSpring(
    useTransform(scrollY, (v) => v * k),
    { stiffness: 70, damping: 20 },
  )

const wave = (y: number, h: number, w: number, bottom: number) =>
  `M-800 ${y}` +
  Array.from({ length: Math.ceil(4000 / w) }, () => `q${w / 4} ${-h} ${w / 2} 0t${w / 2} 0`).join('') +
  `V${bottom}H-800z`

// evenly spaced pier posts, with cross braces and a string of lights between each pair
const SPAN = 230
const POSTS = Array.from({ length: 9 }, (_, i) => -120 + i * SPAN)
const BULBS = ['var(--light)', 'var(--berry)', 'var(--sea)', 'var(--orange)']

function Pier() {
  return (
    <g>
      {POSTS.map((x) => (
        <g key={x}>
          <path
            d={`M${x + 11} 40L${x + SPAN + 11} 190M${x + SPAN + 11} 40L${x + 11} 190`}
            stroke="var(--ink-d)"
            strokeWidth="7"
            opacity=".45"
          />
          <rect x={x} y="30" width="22" height="260" fill="var(--ink-d)" />
          <rect x={x - 5} y="34" width="32" height="9" rx="3" fill="var(--brick)" />
        </g>
      ))}
      {/* wooden deck the big letters stand on */}
      <rect x="-200" y="2" width="2000" height="26" fill="var(--orange)" />
      <rect x="-200" y="2" width="2000" height="26" fill="url(#speck-m)" />
      <path
        d={Array.from({ length: 44 }, (_, i) => `M${-180 + i * 46} 2v26`).join('')}
        stroke="var(--ink-d)"
        strokeWidth="2.5"
        opacity=".5"
      />
      <rect x="-200" y="28" width="2000" height="9" fill="var(--brick)" />
      {/* fairground string lights */}
      {POSTS.map((x, i) => (
        <g key={x}>
          <path
            d={`M${x + 11} 46Q${x + 11 + SPAN / 2} 118 ${x + 11 + SPAN} 46`}
            fill="none"
            stroke="var(--line)"
            strokeWidth="2"
          />
          {[0.14, 0.32, 0.5, 0.68, 0.86].map((t, k) => (
            <g key={t} transform={`translate(${x + 11 + SPAN * t} ${46 + 144 * t * (1 - t)})`}>
              <circle cy="9" r="17" fill={BULBS[(i + k) % 4]} className="opacity-0 night:opacity-25" />
              <path d="M-4 0h8v5h-8z" fill="var(--ink-d)" />
              <circle
                cy="11"
                r="7"
                fill={BULBS[(i + k) % 4]}
                className="night:animate-bulb"
                style={{ animationDelay: `${-(k % 3) * 0.4}s` }}
              />
            </g>
          ))}
        </g>
      ))}
    </g>
  )
}

// A dolphin leaps in an arc every now and then
function Dolphin({ x, delay, flip }: { x: number; delay: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 250) scale(${flip ? -1 : 1} 1)`}>
      <motion.g
        initial={{ x: -90, y: 90, rotate: -50 }}
        animate={{ x: [-90, 0, 90], y: [90, -80, 90], rotate: [-50, 0, 55] }}
        transition={{ duration: 1.8, delay, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut', times: [0, 0.5, 1] }}
      >
        <path d="M-52 8C-34-24 14-30 42-6L60-2 42 6C18 14-14 12-36 12L-58 28-54 10-66-2z" fill="var(--ink)" />
        <path d="M-8-20C-4-36 8-42 18-42 12-34 14-26 18-19z" fill="var(--ink)" />
        <path d="M-30 9C-6 4 20 8 42 0 24 14-8 14-30 9z" fill="var(--paper)" />
        <circle cx="34" cy="-6" r="2.5" fill="var(--paper)" />
      </motion.g>
    </g>
  )
}

export default function Shore() {
  const { scrollY } = useScroll()
  const x1 = useParallax(scrollY, -0.22),
    x2 = useParallax(scrollY, 0.18)
  return (
    <svg
      className="relative z-0 w-full h-[clamp(230px,25vw,400px)] -mt-[0.35vw] overflow-hidden phone:h-[210px]"
      viewBox="0 0 1600 400"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <Pier />
      <motion.path d={wave(206, 18, 360, 420)} fill="var(--sea)" opacity=".9" style={{ x: x2 }} />
      <Dolphin x={560} delay={1} />
      <Dolphin x={1090} delay={4.2} flip />
      <motion.path d={wave(266, 22, 480, 420)} fill="var(--ink)" style={{ x: x1 }} />
      {/* light reflections on the water */}
      <motion.path
        d={Array.from({ length: 26 }, (_, i) => `M${-200 + i * 80} ${292 + (i % 3) * 16}h${24 + (i % 4) * 9}`).join('')}
        stroke="var(--light)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".55"
        style={{ x: x2 }}
      />
      {/* buoy */}
      <motion.g style={{ x: x1 }}>
        <motion.g
          animate={{ y: [0, -9, 0], rotate: [-7, 7, -7] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M318 280L332 224H352L366 280z" fill="var(--brick)" />
          <path d="M325 252H359L363 266H321z" fill="var(--paper)" />
          <circle cx="342" cy="216" r="9" fill="var(--light)" />
        </motion.g>
      </motion.g>
      <motion.path d={wave(346, 24, 640, 420)} fill="var(--bg)" style={{ x: x2 }} />
    </svg>
  )
}
