import { useEffect, useMemo, useState } from 'react'

export function useTypewriter(words, {
  typeMs = 42,
  deleteMs = 26,
  pauseMs = 900,
} = {}) {
  const list = useMemo(() => (Array.isArray(words) ? words.filter(Boolean) : []), [words])
  const [index, setIndex] = useState(0)
  const [sub, setSub] = useState(0)
  const [dir, setDir] = useState('type')

  const current = list.length ? list[index % list.length] : ''

  useEffect(() => {
    if (!current) return

    const atEnd = sub === current.length
    const atStart = sub === 0

    const delay =
      dir === 'pause'
        ? pauseMs
        : dir === 'delete'
          ? deleteMs
          : typeMs

    const id = window.setTimeout(() => {
      if (dir === 'type') {
        if (atEnd) setDir('pause')
        else setSub((v) => v + 1)
      } else if (dir === 'pause') {
        setDir('delete')
      } else {
        if (atStart) {
          setIndex((v) => (v + 1) % list.length)
          setDir('type')
        } else setSub((v) => v - 1)
      }
    }, delay)

    return () => window.clearTimeout(id)
  }, [current, sub, dir, typeMs, deleteMs, pauseMs, list.length])

  const text = current.slice(0, sub)
  const isDeleting = dir === 'delete'

  return { text, isDeleting }
}
