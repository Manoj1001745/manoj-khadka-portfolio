import { useEffect, useState } from 'react'

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const v = max > 0 ? doc.scrollTop / max : 0
      setProgress(Math.max(0, Math.min(1, v)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed left-0 top-0 z-[70] h-[2px] w-full bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-primary via-accent to-primary"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}
