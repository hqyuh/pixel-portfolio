import { useCallback, useSyncExternalStore } from 'react'

export default function useMediaQuery(q: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const m = matchMedia(q)
      m.addEventListener('change', onChange)
      return () => m.removeEventListener('change', onChange)
    },
    [q],
  )
  // undefined on the server and during hydration: the screen size is not known yet
  return useSyncExternalStore<boolean | undefined>(
    subscribe,
    () => matchMedia(q).matches,
    () => undefined,
  )
}
