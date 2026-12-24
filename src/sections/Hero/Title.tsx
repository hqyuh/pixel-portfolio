import { useState } from 'react'
import Beam from './Beam'
import { glyphs } from './glyphs'
import Letter from './Letter'
import Lighthouse from './Lighthouse'
import type { Layout } from './layout'
import Tent from './Tent'
import Wheel from './Wheel'

type Kind = 'tent' | 'lighthouse' | 'wheel' | 'letter'

// A, L and O become a circus tent, a lighthouse and a Ferris wheel.
// Only the L in DEVELOPER (the word with an O) becomes the lighthouse.
function kindOf(c: string, word: string): Kind {
  if (c === 'A') return 'tent'
  if (c === 'O') return 'wheel'
  if (c === 'L' && word.includes('O')) return 'lighthouse'
  return 'letter'
}

// position of each letter; k is its pop-in order
function place({ rows }: Layout) {
  let k = 0
  return rows.flatMap(([word, y]) => {
    let x = 0
    return [...word].map((c) => {
      const at = x
      x += glyphs[c].w - 6
      return { c, x: at, y, k: k++, kind: kindOf(c, word) }
    })
  })
}

export default function Title({ layout }: { layout: Layout }) {
  const [lit, setLit] = useState(true)
  const items = place(layout)
  // draw the lighthouse and wheel last so they sit above the letters
  const onTop = (kind: Kind) => Number(kind === 'lighthouse' || kind === 'wheel')
  return (
    <h1 className="relative z-[1] px-7 leading-[0] phone:pt-[110px] phone:px-4">
      <span className="sr-only">Fullstack developer</span>
      <svg
        viewBox={`20 0 ${layout.w} ${layout.h}`}
        aria-hidden="true"
        className="w-full overflow-visible aspect-[8000/2440] phone:aspect-[4640/4940]"
      >
        {items
          .filter((g) => g.kind === 'lighthouse')
          .map((g) => (
            <g key={g.k} transform={`translate(${g.x} ${g.y})`}>
              <Beam i={g.k} on={lit} />
            </g>
          ))}
        {[...items]
          .sort((p, q) => onTop(p.kind) - onTop(q.kind))
          .map(({ c, x, y, k, kind }) => (
            <g key={k} transform={`translate(${x} ${y})`}>
              {kind === 'tent' ? (
                <Tent i={k} />
              ) : kind === 'wheel' ? (
                <Wheel i={k} />
              ) : kind === 'lighthouse' ? (
                <Lighthouse i={k} on={lit} onToggle={() => setLit(!lit)} />
              ) : (
                <Letter c={c} i={k} />
              )}
            </g>
          ))}
      </svg>
    </h1>
  )
}
