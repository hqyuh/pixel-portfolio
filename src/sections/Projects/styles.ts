import type { ProjectTone } from '../../types'

// head: solid header colour. --k: accent for headings, numbers and chips on the paper body
export const TONES: Record<ProjectTone, { head: string; accent: string; rocket: string }> = {
  rose: { head: 'bg-[#a93d66] text-[#fff6ee]', accent: '[--k:#a93d66] night:[--k:#ee8fb2]', rocket: 'var(--orange)' },
  orange: { head: 'bg-[#e07b1c] text-[#1d2b33]', accent: '[--k:#9a500a] night:[--k:#f5a352]', rocket: 'var(--berry)' },
  sea: { head: 'bg-[#356f6d] text-[#fbf6e8]', accent: '[--k:#356f6d] night:[--k:#86c0bd]', rocket: 'var(--orange)' },
  brick: { head: 'bg-[#c2423a] text-[#fff6ee]', accent: '[--k:#b0372f] night:[--k:#ff8d80]', rocket: 'var(--sea)' },
  ink: { head: 'bg-[#24485a] text-[#fbf6e8]', accent: '[--k:#24485a] night:[--k:#f7cfa8]', rocket: 'var(--brick)' },
  peach: { head: 'bg-[#f7cfa8] text-[#1d2b33]', accent: '[--k:#8a4a14] night:[--k:#f7cfa8]', rocket: 'var(--berry)' },
  plum: { head: 'bg-[#6d4c7d] text-[#fbf6e8]', accent: '[--k:#6d4c7d] night:[--k:#c9a3da]', rocket: 'var(--orange)' },
}

// projects without a tone take these in order, then start over
const ORDER: ProjectTone[] = ['rose', 'orange', 'sea', 'brick', 'ink', 'plum', 'peach']
export const toneFor = (tone: ProjectTone | undefined, i: number) => TONES[tone ?? ORDER[i % ORDER.length]]
