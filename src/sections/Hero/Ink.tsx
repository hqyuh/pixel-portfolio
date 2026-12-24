import type { SVGProps } from 'react'

type Props = Omit<SVGProps<SVGPathElement>, 'fill'> & { d: string; f: string }

/* filled shape with an ink speckle overlay */
export default function Ink({ d, f, ...r }: Props) {
  return (
    <>
      <path d={d} fill={f} {...r} />
      <path d={d} fill="url(#speck)" />
    </>
  )
}
