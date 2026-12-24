export type RocketKind = 'classic' | 'slim' | 'chubby'

// each shape: body, nose, left fin (right one is mirrored), window centre
const SHAPES: Record<
  RocketKind,
  { body: string; nose: string; fin: string; win: number; band: [left: number, width: number] }
> = {
  classic: {
    body: 'M60 6C86 30 94 76 82 134H38C26 76 34 30 60 6z',
    nose: 'M60 6C71 16 79 30 83 45Q60 55 37 45C41 30 49 16 60 6z',
    fin: 'M37 94C18 104 9 126 13 156L39 134z',
    win: 78,
    band: [36, 48],
  },
  slim: {
    body: 'M60 2C76 24 80 70 76 138H44C40 70 44 24 60 2z',
    nose: 'M60 2C68 13 73 27 75 44Q60 52 45 44C47 27 52 13 60 2z',
    fin: 'M45 100L22 138V158L45 138z',
    win: 72,
    band: [43, 34],
  },
  chubby: {
    body: 'M60 16C96 36 104 92 84 132H36C16 92 24 36 60 16z',
    nose: 'M60 16C74 24 85 37 90 54Q60 66 30 54C35 37 46 24 60 16z',
    fin: 'M30 100C10 106 4 126 10 146C20 134 30 132 40 132z',
    win: 88,
    band: [25, 70],
  },
}

export default function RocketArt({
  kind,
  c,
  line,
  boost,
}: {
  kind: RocketKind
  c?: string
  line?: 1
  boost?: boolean
}) {
  const s = SHAPES[kind]
  return (
    <svg viewBox="0 0 120 210" width="100%" className="overflow-visible">
      {/* exhaust flame: flickers, flares on launch */}
      <g
        className="transition-transform duration-200 [transform-box:fill-box] origin-top"
        style={{ transform: boost ? 'scale(1.35, 2.1)' : undefined }}
      >
        <g className="animate-flame [transform-box:fill-box] origin-top">
          {line ? (
            <path
              d="M48 146C44 166 54 176 60 198C66 176 76 166 72 146"
              fill="none"
              stroke="var(--line)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          ) : (
            <>
              <path d="M46 144C40 168 54 180 60 206C66 180 80 168 74 144z" fill="var(--orange)" />
              <path d="M52 144C49 160 57 168 60 184C63 168 71 160 68 144z" fill="var(--light)" />
            </>
          )}
        </g>
      </g>
      {line ? (
        <g fill="none" stroke="var(--line)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
          <path d={s.body} />
          <path d={s.nose} />
          <path d={s.fin} />
          <path d={s.fin} transform="matrix(-1 0 0 1 120 0)" />
          <path d="M46 138L42 148H78L74 138" />
          <circle cx="60" cy={s.win} r="13" />
        </g>
      ) : (
        <>
          <path d="M46 130H74L79 148H41z" fill="var(--ink-d)" />
          <path d={s.fin} fill={c} />
          <path d={s.fin} fill={c} transform="matrix(-1 0 0 1 120 0)" />
          <path d={s.body} fill="var(--paper)" />
          <path d={s.nose} fill={c} />
          <path
            d={`M${s.band[0]} 112q${s.band[1] / 2} 9 ${s.band[1]} 0v8q${-s.band[1] / 2} 9 ${-s.band[1]} 0z`}
            fill={c}
          />
          <circle cx="60" cy={s.win} r="15" fill="var(--sea)" stroke="var(--ink)" strokeWidth="5" />
          <path d={`M52 ${s.win - 2}a8 8 0 0 1 7 -7`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <path d={s.body} fill="url(#speck-s)" />
        </>
      )}
    </svg>
  )
}
