export type Mode = 'day' | 'night'

export type ProjectTone = 'rose' | 'orange' | 'sea' | 'brick' | 'ink' | 'peach' | 'plum'
export type StampTone = 'berry' | 'orange' | 'sea' | 'brick'

export interface Profile {
  name: string
  intro: string
  email: string
  links: { label: string; href: string }[]
}

export interface Project {
  name: string
  /** short code shown large behind the heading */
  code: string
  /** words set in bold inside the responsibilities */
  keywords: string[]
  metric?: { value: string; label: string }
  period: string
  tone?: ProjectTone
  description: string
  role: string
  fe: string
  be: string
  responsibilities: string[]
  process: string
}

export interface Stamp {
  big: string
  text: string
  tone: StampTone
}

/** One rocket: x, y in %, size in px, tilt angle, t is the drift period (seconds), depth is the scroll parallax */
export type RocketSpec = {
  x: number
  y: number
  size: number
  kind: 'classic' | 'slim' | 'chubby'
  tilt: number
  t: number
  depth: number
} & ({ c: string; line?: never } | { line: 1; c?: never })
