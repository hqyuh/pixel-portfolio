import { preload } from 'react-dom'
import speck from '../img/speck.webp'

/* ink speckle shared by all drawings */
export default function SvgDefs() {
  // the speckle counts as the largest paint, so fetch it with the page
  preload(speck.src, { as: 'image', fetchPriority: 'high' })

  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <pattern id="speck" width="1500" height="1500" patternUnits="userSpaceOnUse">
          <image href={speck.src} width="1500" height="1500" />
        </pattern>
        <pattern id="speck-m" width="530" height="530" patternUnits="userSpaceOnUse">
          <image href={speck.src} width="530" height="530" />
        </pattern>
        <pattern id="speck-s" width="260" height="260" patternUnits="userSpaceOnUse">
          <image href={speck.src} width="260" height="260" />
        </pattern>
        <linearGradient id="beam-r">
          <stop offset="0" stopColor="#f9d58a" stopOpacity=".6" />
          <stop offset="1" stopColor="#f9d58a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beam-l">
          <stop offset="0" stopColor="#f9d58a" stopOpacity="0" />
          <stop offset="1" stopColor="#f9d58a" stopOpacity=".5" />
        </linearGradient>
      </defs>
    </svg>
  )
}
