import type { MotionValue } from 'motion/react'
import { type ReactNode, useEffect, useRef } from 'react'

// Rotates the wheel frame by angle a without re-rendering React
export default function Turn({ a, children }: { a: MotionValue<number>; children: ReactNode }) {
  const g = useRef<SVGGElement>(null)
  useEffect(() => a.on('change', (v) => g.current?.setAttribute('transform', `rotate(${v})`)), [a])
  return <g ref={g}>{children}</g>
}
