import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import { Button } from './ui/Button'

export function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <Button
        aria-label="Back to top"
        size="sm"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <FiArrowUp />
        Top
      </Button>
    </div>
  )
}
