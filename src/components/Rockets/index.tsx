import type { RocketSpec } from '../../types'
import FlyingRocket from './FlyingRocket'

export default function Rockets({ list }: { list: RocketSpec[] }) {
  return (
    <div className="absolute inset-0 z-[2] pointer-events-none" aria-hidden="true">
      {list.map((p, i) => (
        <FlyingRocket key={i} {...p} />
      ))}
    </div>
  )
}
