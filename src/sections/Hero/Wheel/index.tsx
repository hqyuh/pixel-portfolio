import { useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useVelocity } from 'motion/react'
import { type PointerEvent, useRef } from 'react'
import Ink from '../Ink'
import { rise } from '../rise'
import Cabin from './Cabin'
import { CABS, RR } from './constants'
import Turn from './Turn'

/* ---- O: Ferris wheel, drag to spin, with inertia ---- */
export default function Wheel({ i }: { i: number }) {
  const a = useMotionValue(0),
    ref = useRef<SVGGElement>(null),
    sp = useRef(0),
    grab = useRef<number | null>(null)
  const vel = useVelocity(useScroll().scrollY)
  const calm = useReducedMotion()
  const seen = useInView(ref)
  useAnimationFrame((_, dt) => {
    if (grab.current !== null || !seen) return
    const s = Math.min(dt, 50) / 1000
    const rest = calm ? 0 : 9 + vel.get() * 0.05
    sp.current += (rest - sp.current) * Math.min(1, s * 1.3)
    a.set(a.get() + sp.current * s)
  })
  const ang = (e: PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 57.2958
  }
  const last = useRef(0)
  const down = (e: PointerEvent<SVGGElement>) => {
    grab.current = ang(e)
    last.current = performance.now()
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (grab.current === null) return
    const n = ang(e),
      now = performance.now()
    let d = n - grab.current
    if (d > 180) d -= 360
    if (d < -180) d += 360
    a.set(a.get() + d)
    sp.current = sp.current * 0.6 + (d / Math.max(8, now - last.current)) * 1000 * 0.4
    grab.current = n
    last.current = now
  }
  const up = () => {
    grab.current = null
  }
  return (
    <g {...rise(i)}>
      <g transform="translate(504 -545)">
        <path d="M0 0-300 545M0 0 300 545M-196 356H196" stroke="var(--sea)" strokeWidth="40" strokeLinecap="round" />
        <Ink d="M-400 498H400V545H-400z" f="var(--sea)" />
        <g
          className="cursor-grab touch-pan-y active:cursor-grabbing"
          ref={ref}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <circle r="560" fill="transparent" />
          <Turn a={a}>
            <circle r={RR} fill="none" stroke="var(--berry)" strokeWidth="46" />
            <circle r={RR} fill="none" stroke="url(#speck)" strokeWidth="46" />
            <circle r={RR - 104} fill="none" stroke="var(--berry)" strokeWidth="13" />
            {Array.from({ length: CABS }, (_, k) => (
              <path
                key={k}
                d={`M0 0V${-RR}M0 ${-RR + 104} L${Math.sin(0.628) * RR} ${-Math.cos(0.628) * RR}`}
                transform={`rotate(${k * 36})`}
                stroke="var(--berry)"
                strokeWidth="11"
              />
            ))}
            {Array.from({ length: 30 }, (_, k) => (
              <circle
                key={k}
                cy={-RR}
                r="9"
                transform={`rotate(${k * 12})`}
                className="fill-paper night:fill-[#ffdf94] night:animate-bulb"
                style={{ animationDelay: `${-(k % 3) * 0.4}s` }}
              />
            ))}
          </Turn>
          {Array.from({ length: CABS }, (_, k) => (
            <Cabin key={k} a={a} k={k} />
          ))}
          <circle r="66" fill="var(--orange)" />
          <circle r="66" fill="url(#speck)" />
          <circle r="24" fill="var(--ink)" />
        </g>
      </g>
    </g>
  )
}
