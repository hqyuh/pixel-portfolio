import { useState } from 'react'
export default function useCopy(text: string) {
  const [done, setDone] = useState('')
  const copy = () =>
    navigator.clipboard
      .writeText(text)
      .then(
        () => 'Email copied',
        () => 'Couldn’t copy, please select the address instead',
      )
      .then((m) => {
        setDone(m)
        setTimeout(() => setDone(''), 1800)
      })
  return [done, copy] as const
}
