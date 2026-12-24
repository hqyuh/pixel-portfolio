import { useRef, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import type { Mode } from '../types'
import { prefersReducedMotion } from '../utils/motion'

// <html data-mode> is the single source of truth; index.html sets it before the first paint
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const getMode = (): Mode => (document.documentElement.dataset.mode === 'night' ? 'night' : 'day')

function setMode(next: Mode) {
  document.documentElement.dataset.mode = next
  for (const listener of listeners) listener()
}

export default function useThemeMode() {
  const mode = useSyncExternalStore(subscribe, getMode, (): Mode => 'day')
  const knob = useRef<HTMLButtonElement>(null)

  // Night spreads out from the moon button
  function toggle() {
    const next: Mode = mode === 'day' ? 'night' : 'day'
    try {
      localStorage.setItem('mode', next)
    } catch {}
    const btn = knob.current
    if (!btn || !document.startViewTransition || prefersReducedMotion()) return setMode(next)
    const r = btn.getBoundingClientRect(),
      at = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`
    const t = document.startViewTransition(() => flushSync(() => setMode(next)))
    t.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${at})`, `circle(150vmax at ${at})`] },
          { duration: 900, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {})
  }

  return { mode, toggle, knob }
}
