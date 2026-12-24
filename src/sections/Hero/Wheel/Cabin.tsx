import type { MotionValue } from 'motion/react'
import { useEffect, useRef } from 'react'
import { RR } from './constants'

// Cabins hang upright and sway with the spin speed
export default function Cabin({ a, k }: { a: MotionValue<number>; k: number }) {
  const g = useRef<SVGGElement>(null),
    old = useRef(0)
  const c = ['var(--orange)', 'var(--ink)', 'var(--brick)', 'var(--sea)', 'var(--orange)'][k % 5]
  const put = (v: number) => {
    const r = (v + k * 36) * 0.0174533,
      sway = Math.max(-28, Math.min(28, (v - old.current) * 7))
    old.current = v
    g.current?.setAttribute('transform', `translate(${Math.sin(r) * RR} ${-Math.cos(r) * RR}) rotate(${sway})`)
  }
  useEffect(() => {
    put(a.get())
    return a.on('change', put)
  }, [a])
  return (
    <g ref={g}>
      <path d="M0 0-46 52M0 0 46 52" stroke="var(--ink)" strokeWidth="10" />
      <path d="M-64 52Q0 8 64 52z" fill="var(--paper2)" />
      <path d="M-56 52H56V74H-56z" fill="var(--line2)" />
      <path d="M-62 74H62C62 128 34 140 0 140S-62 128-62 74z" fill={c} />
      <circle r="15" fill="var(--paper2)" />
    </g>
  )
}
