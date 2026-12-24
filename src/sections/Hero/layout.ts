import type { RocketSpec } from '../../types'

/** Big title layout: each row is [word, baseline] */
export interface Layout {
  w: number
  h: number
  rows: [word: string, y: number][]
}

// wide for large screens, stacked for phones
export const WIDE: Layout = {
  w: 8000,
  h: 2440,
  rows: [
    ['FULLSTACK', 1190],
    ['DEVELOPER', 2440],
  ],
}
export const TALL: Layout = {
  w: 4640,
  h: 4940,
  rows: [
    ['FULL', 1190],
    ['STACK', 2350],
    ['DEVE', 3370],
    ['LOPER', 4920],
  ],
}
export const SKY: RocketSpec[] = [
  { x: 64, y: 12, size: 62, kind: 'classic', c: 'var(--brick)', tilt: 28, t: 11, depth: 0.12 },
  { x: 71, y: 9, size: 72, kind: 'chubby', c: 'var(--berry)', tilt: 14, t: 13, depth: 0.2 },
  { x: 39, y: 12, size: 34, kind: 'slim', line: 1, tilt: 34, t: 9, depth: 0.05 },
  { x: 84, y: 14, size: 56, kind: 'slim', c: 'var(--orange)', tilt: -24, t: 12, depth: 0.16 },
  { x: 78, y: 19, size: 34, kind: 'classic', c: 'var(--sea)', tilt: -12, t: 8, depth: 0.08 },
  { x: 49, y: 17, size: 38, kind: 'chubby', c: 'var(--orange)', tilt: -30, t: 9, depth: 0.1 },
  { x: 94, y: 20, size: 32, kind: 'classic', line: 1, tilt: 20, t: 10, depth: 0.09 },
]
export const SKY_TALL: RocketSpec[] = [
  { x: 70, y: 22, size: 46, kind: 'classic', c: 'var(--brick)', tilt: 28, t: 11, depth: 0.12 },
  { x: 85, y: 30, size: 30, kind: 'slim', c: 'var(--sea)', tilt: -20, t: 9, depth: 0.08 },
  { x: 82, y: 57, size: 46, kind: 'chubby', c: 'var(--berry)', tilt: 16, t: 12, depth: 0.16 },
  { x: 9, y: 26, size: 28, kind: 'slim', c: 'var(--orange)', tilt: 30, t: 8, depth: 0.1 },
]
