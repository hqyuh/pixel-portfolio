import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import '../styles.css'

const archivo = localFont({
  src: '../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  variable: '--font-archivo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ho Quang Huy, Fullstack Developer',
  description:
    'Ho Quang Huy, fullstack developer in Da Nang. React, Next.js, Node.js, NestJS and AWS: projects, experience and contact.',
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

const themeScript = `
;(() => {
  let mode
  try { mode = localStorage.getItem('mode') } catch {}
  const root = document.documentElement
  if (mode !== 'day' && mode !== 'night') {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    mode = dark ? 'night' : 'day'
  }
  root.dataset.mode = mode
})()
`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* extensions such as Grammarly add attributes to <body> before React loads */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
