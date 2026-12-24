'use client'

import { MotionConfig } from 'motion/react'
import BackToTop from './components/BackToTop'
import Header from './components/Header'
import SvgDefs from './components/SvgDefs'
import useThemeMode from './hooks/useThemeMode'
import About from './sections/About'
import Hero from './sections/Hero'
import Projects from './sections/Projects'

export default function App() {
  const { mode, toggle, knob } = useThemeMode()

  return (
    <MotionConfig reducedMotion="user">
      <SvgDefs />
      <Header mode={mode} toggle={toggle} knob={knob} />
      <main>
        <Hero />
        <Projects />
        <About toggle={toggle} mode={mode} />
      </main>
      <BackToTop />
    </MotionConfig>
  )
}
