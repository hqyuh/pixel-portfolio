import Rockets from '../../components/Rockets'
import { projects } from '../../content'
import type { RocketSpec } from '../../types'
import BigTitle from './BigTitle'
import Timeline from './Timeline'

const DRIFT: RocketSpec[] = [
  { x: 12, y: 30, size: 34, kind: 'slim', line: 1, tilt: 30, t: 10, depth: 0.03 },
  { x: 24, y: 8, size: 50, kind: 'classic', c: 'var(--sea)', tilt: 20, t: 12, depth: 0.05 },
  { x: 74, y: 12, size: 58, kind: 'chubby', c: 'var(--orange)', tilt: -18, t: 11, depth: 0.07 },
  { x: 87, y: 40, size: 36, kind: 'classic', line: 1, tilt: -32, t: 9, depth: 0.03 },
]
export default function Projects() {
  return (
    <section aria-labelledby="projects">
      <div className="relative pt-[60px] pb-[150px] phone:pt-[30px] phone:pb-20">
        <Rockets list={DRIFT} />
        <BigTitle text="Projects" id="projects" />
      </div>
      <Timeline projects={projects} />
    </section>
  )
}
